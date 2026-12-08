export type LeagueId = "football" | "basketball" | "tennis" | "olympics" | "wildcard";

export interface Question {
  q: string; // prompt
  a: string; // correct answer
  w: [string, string, string]; // wrong answers
}

export interface League {
  name: string;
  tag: string;
  icon: string;
  color: string;
  cheer: string; // shown on a correct answer
  miss: string; // shown on a wrong answer
  questions: Question[];
}

export interface RoundQuestion {
  prompt: string;
  options: string[];
  answer: number;
  league: LeagueId;
}

export const LEAGUES: Record<LeagueId, League> = {
  football: {
    name: "Football",
    tag: "The beautiful game",
    icon: "⚽",
    color: "#3dffa2",
    cheer: "GOAL!",
    miss: "OFFSIDE",
    questions: [
      { q: "Which country won the 2022 FIFA World Cup in Qatar?", a: "Argentina", w: ["France", "Croatia", "Brazil"] },
      { q: "How many players does each team have on the pitch at kick-off?", a: "11", w: ["10", "9", "12"] },
      { q: "Which club has won the most UEFA Champions League / European Cup titles?", a: "Real Madrid", w: ["AC Milan", "Bayern Munich", "Liverpool"] },
      { q: "Who has won the most Ballon d'Or awards?", a: "Lionel Messi", w: ["Cristiano Ronaldo", "Michel Platini", "Johan Cruyff"] },
      { q: "Which country hosted the very first FIFA World Cup in 1930?", a: "Uruguay", w: ["Italy", "Brazil", "England"] },
      { q: "How long is a standard professional match, excluding stoppage time?", a: "90 minutes", w: ["80 minutes", "100 minutes", "120 minutes"] },
      { q: "Which nation has won the most men's FIFA World Cups?", a: "Brazil", w: ["Germany", "Italy", "Argentina"] },
      { q: "The 2026 World Cup is co-hosted by the USA, Canada and which other country?", a: "Mexico", w: ["Costa Rica", "Jamaica", "Panama"] },
      { q: "What is it called when one player scores three goals in a single match?", a: "Hat-trick", w: ["Treble", "Triple play", "Clean sweep"] },
      { q: "In which country are the clubs Bayern Munich and Borussia Dortmund based?", a: "Germany", w: ["Austria", "Netherlands", "Switzerland"] },
      { q: "What colour card does a referee show to send a player off?", a: "Red", w: ["Yellow", "Blue", "Black"] },
    ],
  },
  basketball: {
    name: "Basketball",
    tag: "Nothing but net",
    icon: "🏀",
    color: "#ff8a3d",
    cheer: "SWISH!",
    miss: "AIRBALL",
    questions: [
      { q: "How many points is a made shot from beyond the arc worth?", a: "3", w: ["2", "4", "1"] },
      { q: "Michael Jordan won all six of his NBA titles with which team?", a: "Chicago Bulls", w: ["Washington Wizards", "Detroit Pistons", "Boston Celtics"] },
      { q: "How many players does each team have on the court at once?", a: "5", w: ["6", "7", "4"] },
      { q: "Who is the NBA's all-time leading scorer?", a: "LeBron James", w: ["Kareem Abdul-Jabbar", "Michael Jordan", "Karl Malone"] },
      { q: "How high is a regulation basketball rim off the floor?", a: "10 feet", w: ["9 feet", "11 feet", "12 feet"] },
      { q: "How long is the NBA shot clock?", a: "24 seconds", w: ["30 seconds", "20 seconds", "35 seconds"] },
      { q: "Who invented basketball in 1891?", a: "James Naismith", w: ["Walter Camp", "Abner Doubleday", "William Morgan"] },
      { q: "Kobe Bryant played his entire NBA career with which team?", a: "Los Angeles Lakers", w: ["Charlotte Hornets", "LA Clippers", "Phoenix Suns"] },
      { q: "Which franchise has won the most NBA championships?", a: "Boston Celtics", w: ["Los Angeles Lakers", "Golden State Warriors", "Chicago Bulls"] },
      { q: "Which country won men's basketball gold at the Paris 2024 Olympics?", a: "USA", w: ["France", "Serbia", "Spain"] },
      { q: "What is it called when a player takes too many steps without dribbling?", a: "Travelling", w: ["Double dribble", "Goaltending", "Charging"] },
    ],
  },
  tennis: {
    name: "Tennis",
    tag: "Game, set, match",
    icon: "🎾",
    color: "#e6ff3d",
    cheer: "ACE!",
    miss: "DOUBLE FAULT",
    questions: [
      { q: "Which Grand Slam tournament is played on clay courts?", a: "French Open", w: ["Wimbledon", "US Open", "Australian Open"] },
      { q: "What is a score of zero called in tennis?", a: "Love", w: ["Nil", "Duck", "Blank"] },
      { q: "Which man holds the record for the most Grand Slam singles titles?", a: "Novak Djokovic", w: ["Rafael Nadal", "Roger Federer", "Pete Sampras"] },
      { q: "In which city is Wimbledon played?", a: "London", w: ["Manchester", "Edinburgh", "Birmingham"] },
      { q: "Which man has won the most Wimbledon singles titles?", a: "Roger Federer", w: ["Pete Sampras", "Novak Djokovic", "Björn Borg"] },
      { q: "How many Grand Slam singles titles did Serena Williams win?", a: "23", w: ["20", "24", "18"] },
      { q: "After deuce, the player who wins the next point has the…?", a: "Advantage", w: ["Break point", "Set point", "Lead"] },
      { q: "What surface is Wimbledon played on?", a: "Grass", w: ["Clay", "Hard court", "Carpet"] },
      { q: "How many French Open singles titles did Rafael Nadal win?", a: "14", w: ["12", "10", "16"] },
      { q: "In which city is the US Open held?", a: "New York", w: ["Miami", "Los Angeles", "Chicago"] },
      { q: "What is a serve that the receiver fails to touch called?", a: "Ace", w: ["Let", "Volley", "Smash"] },
    ],
  },
  olympics: {
    name: "Olympics",
    tag: "Faster, higher, stronger",
    icon: "🏅",
    color: "#3dd6ff",
    cheer: "GOLD!",
    miss: "FALSE START",
    questions: [
      { q: "How many rings are on the Olympic flag?", a: "5", w: ["4", "6", "7"] },
      { q: "Who is the most decorated Olympian of all time?", a: "Michael Phelps", w: ["Usain Bolt", "Larisa Latynina", "Carl Lewis"] },
      { q: "Which city hosted the 2024 Summer Olympics?", a: "Paris", w: ["Tokyo", "Los Angeles", "Rome"] },
      { q: "Which city will host the 2028 Summer Olympics?", a: "Los Angeles", w: ["Brisbane", "Madrid", "Chicago"] },
      { q: "Sprint legend Usain Bolt represented which country?", a: "Jamaica", w: ["Trinidad and Tobago", "Bahamas", "Barbados"] },
      { q: "What is the official distance of the marathon?", a: "42.195 km", w: ["40 km", "42 km", "45.5 km"] },
      { q: "In which country did the ancient Olympic Games originate?", a: "Greece", w: ["Italy", "Egypt", "Turkey"] },
      { q: "The 'Fosbury Flop' is a technique used in which event?", a: "High jump", w: ["Pole vault", "Diving", "Long jump"] },
      { q: "In what year were the first modern Olympic Games held?", a: "1896", w: ["1900", "1886", "1912"] },
      { q: "How many events make up the decathlon?", a: "10", w: ["7", "8", "12"] },
      { q: "Which sport combines cross-country skiing and rifle shooting?", a: "Biathlon", w: ["Pentathlon", "Nordic combined", "Skeleton"] },
    ],
  },
  wildcard: {
    name: "Wild Card",
    tag: "Every other sport",
    icon: "🏈",
    color: "#ff3d8a",
    cheer: "TOUCHDOWN!",
    miss: "FUMBLE",
    questions: [
      { q: "How many points is a touchdown worth in American football, before the extra point?", a: "6", w: ["7", "3", "5"] },
      { q: "How many balls are bowled in a standard over in cricket?", a: "6", w: ["5", "8", "4"] },
      { q: "Which driver shares the record of seven Formula 1 world titles with Michael Schumacher?", a: "Lewis Hamilton", w: ["Sebastian Vettel", "Ayrton Senna", "Max Verstappen"] },
      { q: "In golf, what is a score of one under par on a hole called?", a: "Birdie", w: ["Eagle", "Bogey", "Albatross"] },
      { q: "How many holes are in a standard round of golf?", a: "18", w: ["9", "12", "21"] },
      { q: "What was boxer Muhammad Ali's birth name?", a: "Cassius Clay", w: ["Joe Frazier", "Sonny Liston", "George Foreman"] },
      { q: "The Stanley Cup is awarded in which sport?", a: "Ice hockey", w: ["Baseball", "Lacrosse", "Rugby"] },
      { q: "The Tour de France is a famous race in which sport?", a: "Cycling", w: ["Running", "Motor racing", "Sailing"] },
      { q: "How many players are on a rugby union team on the field?", a: "15", w: ["13", "11", "12"] },
      { q: "Which country has won the most men's Cricket World Cups?", a: "Australia", w: ["India", "West Indies", "England"] },
      { q: "How many players does a baseball team have in the field on defence?", a: "9", w: ["10", "8", "11"] },
      { q: "The Super Bowl is the championship game of which league?", a: "NFL", w: ["MLB", "NHL", "MLS"] },
    ],
  },
};

export const LEAGUE_IDS = Object.keys(LEAGUES) as LeagueId[];

export const MIX = {
  name: "All-Star Mix",
  tag: "Every league, one round",
  icon: "🏆",
  color: "#ffb627",
};

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildRound(id: LeagueId | "mix", size: number): RoundQuestion[] {
  const ids = id === "mix" ? LEAGUE_IDS : [id];
  const pool = ids.flatMap((l) => LEAGUES[l].questions.map((q) => ({ ...q, league: l })));
  return shuffle(pool)
    .slice(0, size)
    .map((q) => {
      const options = shuffle([q.a, ...q.w]);
      return { prompt: q.q, options, answer: options.indexOf(q.a), league: q.league };
    });
}
