import { RoundQuestion } from "./questions";

// Open Trivia DB: medium, multiple-choice Sports questions (category 21).
// encode=url3986 returns every string URL-encoded, so decodeURIComponent gives
// clean text instead of HTML entities like &quot; and &#039;.
const API_URL = "https://opentdb.com/api.php?category=21&difficulty=medium&type=multiple&encode=url3986";

interface ApiQuestion {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

interface ApiResponse {
  response_code: number; // 0 = success
  results: ApiQuestion[];
}

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface PlainQuestion {
  prompt: string;
  correct: string;
  wrong: string[];
}

// Shuffles the answers so the right one lands in a random slot that is never
// the slot it was in on the previous question (prevAnswer).
function toRoundQuestion(q: PlainQuestion, prevAnswer: number): RoundQuestion {
  const options = shuffle(q.wrong);
  const slots = [...Array(options.length + 1).keys()].filter((i) => i !== prevAnswer);
  const answer = slots[Math.floor(Math.random() * slots.length)];
  options.splice(answer, 0, q.correct);
  return { prompt: q.prompt, options, answer, league: "wildcard" };
}

// Turns plain questions into a playable round (shared with the AI source).
export function arrangeRound(questions: PlainQuestion[]): RoundQuestion[] {
  const round: RoundQuestion[] = [];
  for (const q of questions) round.push(toRoundQuestion(q, round.at(-1)?.answer ?? -1));
  return round;
}

function toRound(results: ApiQuestion[]): RoundQuestion[] {
  return arrangeRound(
    results.map((q) => ({
      prompt: decodeURIComponent(q.question),
      correct: decodeURIComponent(q.correct_answer),
      wrong: q.incorrect_answers.map(decodeURIComponent),
    })),
  );
}

export type RoundResult =
  | { status: "ok"; questions: RoundQuestion[] }
  | { status: "empty" } // the API had no questions to give
  | { status: "error"; message?: string }; // network down, server error or bad reply

// Open Trivia DB response codes: 0 success, 1 no results, 5 rate limited.
const NO_RESULTS = 1;
const RATE_LIMITED = 5;

// The API allows one request per IP every 5 seconds.
const RETRY_DELAY_MS = 5000;
const MAX_RETRIES = 3;

const TOO_MANY_REQUESTS = Symbol("too many requests");

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

async function requestOnce(size: number, signal?: AbortSignal): Promise<RoundResult | typeof TOO_MANY_REQUESTS> {
  const res = await fetch(`${API_URL}&amount=${size}`, { signal });
  if (res.status === 429) return TOO_MANY_REQUESTS;
  if (!res.ok) throw new Error(`Open Trivia DB HTTP ${res.status}`);
  const data: ApiResponse = await res.json();
  if (data.response_code === RATE_LIMITED) return TOO_MANY_REQUESTS;
  if (data.response_code === NO_RESULTS) return { status: "empty" };
  if (data.response_code !== 0) throw new Error(`Open Trivia DB response_code ${data.response_code}`);
  if (!data.results?.length) return { status: "empty" };
  return { status: "ok", questions: toRound(data.results) };
}

// A fresh set of questions from Open Trivia DB for every game. When the
// server says "too many requests" it waits a few seconds and tries again by
// itself (calling onRetry so the screen can say so). Abort the signal to stop.
export async function fetchRound(
  size: number,
  opts: { signal?: AbortSignal; onRetry?: (attempt: number) => void } = {},
): Promise<RoundResult> {
  try {
    for (let attempt = 0; ; attempt++) {
      const result = await requestOnce(size, opts.signal);
      if (result !== TOO_MANY_REQUESTS) return result;
      if (attempt >= MAX_RETRIES) throw new Error("Open Trivia DB still rate limited after retries");
      opts.onRetry?.(attempt + 1);
      await sleep(RETRY_DELAY_MS, opts.signal);
    }
  } catch (err) {
    if (opts.signal?.aborted) throw err;
    console.warn("Could not load questions:", err);
    return { status: "error" };
  }
}
