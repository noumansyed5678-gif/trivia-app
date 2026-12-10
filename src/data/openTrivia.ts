import { buildRound, RoundQuestion } from "./questions";

// Open Trivia DB: 50 medium, multiple-choice Sports questions (category 21).
// encode=url3986 returns every string URL-encoded, so decodeURIComponent gives
// clean text instead of HTML entities like &quot; and &#039;.
const API_URL = "https://opentdb.com/api.php?amount=50&category=21&difficulty=medium&type=multiple&encode=url3986";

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

function toRoundQuestion(q: ApiQuestion): RoundQuestion {
  const correct = decodeURIComponent(q.correct_answer);
  const options = shuffle([correct, ...q.incorrect_answers.map(decodeURIComponent)]);
  return {
    prompt: decodeURIComponent(q.question),
    options,
    answer: options.indexOf(correct),
    league: "wildcard",
  };
}

// Questions fetched but not yet played. One request fills it with 50, enough
// for ten rounds of 5, which also keeps us under the API's 1 request / 5 s limit.
let pool: RoundQuestion[] = [];

async function refill(): Promise<void> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`Open Trivia DB HTTP ${res.status}`);
  const data: ApiResponse = await res.json();
  if (data.response_code !== 0 || !data.results?.length) {
    throw new Error(`Open Trivia DB response_code ${data.response_code}`);
  }
  pool = shuffle(data.results.map(toRoundQuestion));
}

// Next round of questions from Open Trivia DB, falling back to the built-in
// bank if the network or the API is unavailable.
export async function fetchRound(size: number): Promise<RoundQuestion[]> {
  try {
    if (pool.length < size) await refill();
    return pool.splice(0, size);
  } catch (err) {
    console.warn("Using built-in questions:", err);
    return buildRound("mix", size);
  }
}
