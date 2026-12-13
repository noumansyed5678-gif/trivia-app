/// <reference types="node" />
// Runs api/ai-questions.ts locally (Vercel runs it in production).
// Start with `npm run ai-server`; the web app in dev mode calls
// http://localhost:8787/api/ai-questions.
import { createServer } from "node:http";
import { OPTIONS, POST } from "../api/ai-questions.ts";

const PORT = Number(process.env.PORT) || 8787;

createServer(async (req, res) => {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const request = new Request(`http://localhost:${PORT}${req.url}`, {
    method: req.method,
    headers: req.headers as Record<string, string>,
    body: req.method === "POST" ? Buffer.concat(chunks) : undefined,
  });
  const response =
    req.url?.startsWith("/api/ai-questions") && req.method === "POST"
      ? await POST(request)
      : req.method === "OPTIONS"
        ? OPTIONS()
        : new Response("Not found", { status: 404 });
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
}).listen(PORT, () => console.log(`AI question server on http://localhost:${PORT}/api/ai-questions`));
