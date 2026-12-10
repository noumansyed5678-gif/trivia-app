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

// Shuffles the answers so the right one lands in a random slot that is never
// the slot it was in on the previous question (prevAnswer).
function toRoundQuestion(q: ApiQuestion, prevAnswer: number): RoundQuestion {
  const correct = decodeURIComponent(q.correct_answer);
  const options = shuffle(q.incorrect_answers.map(decodeURIComponent));
  const slots = [...Array(options.length + 1).keys()].filter((i) => i !== prevAnswer);
  const answer = slots[Math.floor(Math.random() * slots.length)];
  options.splice(answer, 0, correct);
  return {
    prompt: decodeURIComponent(q.question),
    options,
    answer,
    league: "wildcard",
  };
}

function toRound(results: ApiQuestion[]): RoundQuestion[] {
  const round: RoundQuestion[] = [];
  for (const q of results) round.push(toRoundQuestion(q, round.at(-1)?.answer ?? -1));
  return round;
}

export type RoundResult =
  | { status: "ok"; questions: RoundQuestion[] }
  | { status: "empty" } // the API had no questions to give
  | { status: "error" }; // network down, server error or bad reply

// Open Trivia DB response codes: 0 success, 1 no results.
const NO_RESULTS = 1;

// A fresh set of questions from Open Trivia DB for every game.
export async function fetchRound(size: number): Promise<RoundResult> {
  try {
    const res = await fetch(`${API_URL}&amount=${size}`);
    if (!res.ok) throw new Error(`Open Trivia DB HTTP ${res.status}`);
    const data: ApiResponse = await res.json();
    if (data.response_code === NO_RESULTS) return { status: "empty" };
    if (data.response_code !== 0) throw new Error(`Open Trivia DB response_code ${data.response_code}`);
    if (!data.results?.length) return { status: "empty" };
    return { status: "ok", questions: toRound(data.results) };
  } catch (err) {
    console.warn("Could not load questions:", err);
    return { status: "error" };
  }
}
