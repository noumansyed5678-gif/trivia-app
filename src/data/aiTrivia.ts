import { arrangeRound, RoundResult } from "./openTrivia";

// Where the AI question function lives. On the deployed web app it is the
// same site (/api/ai-questions). In development the web app talks to
// `npm run ai-server`; a phone needs EXPO_PUBLIC_AI_API_URL set to a URL it can reach.
const AI_API_URL =
  process.env.EXPO_PUBLIC_AI_API_URL ?? (__DEV__ ? "http://localhost:8787/api/ai-questions" : "/api/ai-questions");

interface AiReply {
  questions?: { question: string; correct_answer: string; wrong_answers: string[] }[];
  error?: string;
}

// Asks Claude (through our server) for a fresh round about `topic`.
export async function fetchAiRound(size: number, topic: string, opts: { signal?: AbortSignal } = {}): Promise<RoundResult> {
  try {
    const res = await fetch(AI_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, count: size }),
      signal: opts.signal,
    });
    const data: AiReply = await res.json().catch(() => ({}));
    if (!res.ok) return { status: "error", message: data.error };
    if (!data.questions?.length) return { status: "empty" };
    return {
      status: "ok",
      questions: arrangeRound(
        data.questions.map((q) => ({ prompt: q.question, correct: q.correct_answer, wrong: q.wrong_answers })),
      ),
    };
  } catch (err) {
    if (opts.signal?.aborted) throw err;
    console.warn("Could not load AI questions:", err);
    return { status: "error" };
  }
}
