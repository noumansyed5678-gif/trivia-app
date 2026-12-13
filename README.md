# Overtime: Sports Trivia

A five-question sports trivia game for phones, built with Expo (React Native). It has a floodlit stadium, an LED scoreboard and broadcast-style answer graphics.

## How it plays

- Each round draws 5 random questions from football, basketball, tennis, the Olympics and other sports.
- Every question has 4 answer buttons. After a tap, the right answer turns green and a wrong pick turns red, followed by a banner such as **GOAL!** or **FUMBLE**.
- The scoreboard stays on screen the whole time. You get +1 for each right answer and nothing for a wrong one.
- At full time you see your final score, a rank (Rookie → Hall of Fame) and a **Play again** button that starts over from zero.

## AI questions

Tap **✨ AI Questions**, type any topic (for example "NBA in the 90s" or "Formula 1"), and press **Go**. An AI model (Claude Haiku 5.5 through OpenRouter) writes a fresh 5-question round about it. Leave the topic empty for general sports questions.

The questions come from `api/ai-questions.ts`, a server function that keeps your OpenRouter API key off the phone.

- **On Vercel:** in the project's settings, add the environment variable `OPENROUTER_API_KEY`, then redeploy. To use a different model, also set `OPENROUTER_MODEL` (for example `anthropic/claude-sonnet-5.5` for harder questions). The web app calls `/api/ai-questions` on the same site.
- **Locally:** put `OPENROUTER_API_KEY=...` in a `.env` file in this folder (it is git-ignored), run `npm run ai-server` (port 8787), and in a second terminal run `npx expo start --web`.
- **On a phone:** set `EXPO_PUBLIC_AI_API_URL` to your deployed URL, such as `https://your-app.vercel.app/api/ai-questions`.

## Run it on your phone (Expo Go)

1. Install **Expo Go** from the App Store or Google Play.
2. In this folder:

   ```
   npm install
   npx expo start
   ```

3. Scan the QR code: on Android use the Expo Go app, and on iPhone use the Camera app. Your phone and computer need to be on the same Wi-Fi. If they aren't, run `npx expo start --tunnel`.

To play in a browser instead, run `npx expo start --web`.

## Project layout

```
App.tsx                         The game screen and its state (round, answers, score)
src/components/
  StadiumBackground.tsx         Floodlights, crowd and pitch backdrop
  Jumbotron.tsx                 Metal-framed LED panel used by the scoreboard and result
  ScoreBoard.tsx                Always-visible question, score and progress display
  QuestionCard.tsx              Sport label, question text and its four answers
  AnswerButton.tsx              One answer, with idle / correct / wrong / dim states
  FeedbackBanner.tsx            Right/wrong banner with the Next button
  ResultCard.tsx                Final score, rank and Play again
src/data/questions.ts           Question bank and round builder
src/theme.ts                    Shared colours and fonts
```

To add questions, append to a sport's `questions` list in `src/data/questions.ts`. Each question has `q` (the question), `a` (the right answer) and `w` (three wrong answers).
