export type PathId =
  | "encore"
  | "make"
  | "care"
  | "voice"
  | "civic"
  | "mastery"
  | "conversation"
  | "steadiness";

export type NeedState = "fed" | "quiet" | "hungry";
export type AnswerValue = string | string[] | Record<string, NeedState>;
export type Answers = Record<string, AnswerValue>;

export type Question =
  | {
      id: string;
      kind: "short";
      prompt: string;
      label?: string;
      placeholder?: string;
      optional?: boolean;
      input?: "text" | "email";
    }
  | {
      id: string;
      kind: "open";
      prompt: string;
      label?: string;
      aside?: string;
      placeholder?: string;
    }
  | {
      id: string;
      kind: "choice" | "multi";
      prompt: string;
      label?: string;
      aside?: string;
      options: { id: string; label: string; note?: string }[];
    }
  | {
      id: string;
      kind: "scale";
      prompt: string;
      label?: string;
      aside?: string;
      low: string;
      high: string;
    }
  | { id: string; kind: "needs"; prompt: string; label?: string; aside?: string };

export interface InquiryPage {
  title?: string;
  epigraph?: string;
  questions: string[];
}

export interface Chapter {
  id: string;
  numeral: string;
  title: string;
  badge: string;
  earned: string;
  withheld: string;
  pages: InquiryPage[];
}

export const NEEDS: { id: string; name: string; line: string }[] = [
  { id: "certainty", name: "Certainty", line: "A steady ground under the month" },
  { id: "variety", name: "Variety", line: "Enough surprise to keep the week alive" },
  { id: "significance", name: "Significance", line: "To matter in a way you can point to" },
  { id: "connection", name: "Connection", line: "To be known, and not only useful" },
  { id: "growth", name: "Growth", line: "To feel yourself still becoming" },
  { id: "contribution", name: "Contribution", line: "To leave someone better than you found them" },
];

const MOTIVES: { id: string; label: string; note: string }[] = [
  { id: "making", label: "Making or restoring something", note: "A thing you can point to when you're done" },
  { id: "teaching", label: "Teaching what I know", note: "Someone leaves more capable because you were there" },
  { id: "solving", label: "Solving a hard problem", note: "The puzzle itself is the pleasure" },
  { id: "gathering", label: "Bringing people together", note: "A room that would not have happened without you" },
  { id: "caring", label: "Caring for someone", note: "Showing up, simply and steadily" },
  { id: "exploring", label: "Exploring a place or a subject", note: "Going further than is strictly practical" },
  { id: "leading", label: "Leading when it matters", note: "People look over, and you can hold it" },
  { id: "performing", label: "Speaking, writing, or telling", note: "You want the true thing said out loud" },
  { id: "learning", label: "Learning from scratch", note: "Being a beginner still appeals to you" },
  { id: "alone", label: "Working alone until it's right", note: "A quiet door helps you finish" },
];

export const QUESTIONS: Record<string, Question> = {
  name: {
    id: "name",
    kind: "short",
    prompt: "What should we call you?",
    placeholder: "Your first name is plenty",
  },
  season: {
    id: "season",
    kind: "choice",
    label: "Your season",
    prompt: "Where are you in life right now?",
    options: [
      { id: "44", label: "44–54", note: "The role still fits, and it's starting to feel a little tight" },
      { id: "55", label: "55–64", note: "A season for handing things on" },
      { id: "65", label: "65–74", note: "A wider kind of time" },
      { id: "75", label: "75 and beyond", note: "The long view, which can still have plans" },
    ],
  },
  years: {
    id: "years",
    kind: "choice",
    label: "The years",
    prompt: "How long did your main work have you?",
    options: [
      { id: "10", label: "Under ten years" },
      { id: "20", label: "Ten to twenty" },
      { id: "21", label: "Twenty-one to thirty" },
      { id: "30", label: "More than thirty" },
    ],
  },
  stillin: {
    id: "stillin",
    kind: "choice",
    label: "These days",
    prompt: "Are you still doing that work most weeks?",
    options: [
      { id: "yes", label: "Yes. I'm still in it." },
      { id: "no", label: "I've stepped away." },
    ],
  },
  best: {
    id: "best",
    kind: "choice",
    label: "The fit",
    prompt: "Did that work get the best of you?",
    options: [
      { id: "yes", label: "Yes, mostly", note: "It used what I'm genuinely good at" },
      { id: "pieces", label: "In pieces", note: "Some rooms brought me fully alive" },
      { id: "no", label: "I was good at it, and somewhere else", note: "Competent, and not quite home in it" },
      { id: "unsure", label: "I'm not sure anymore", note: "The years have blurred it, and that's all right" },
    ],
  },
  work: {
    id: "work",
    kind: "open",
    prompt: "What was the work, really?",
    aside: "Skip the job title if you can. A few plain sentences about an ordinary day are perfect. Every honest life belongs here.",
    placeholder: "Most days I was the person who…",
  },
  motives: {
    id: "motives",
    kind: "multi",
    prompt: "Which of these still light you up?",
    aside: "Choose every one that gives you a real yes. It's fine to skip the ones that only sound impressive.",
    options: MOTIVES,
  },
  pull: {
    id: "pull",
    kind: "choice",
    prompt: "In the past year, has something tugged at you that you haven't really given a chance?",
    options: [
      { id: "yes", label: "Yes. There's something." },
      { id: "no", label: "No. Nothing like that." },
    ],
  },
  flow: {
    id: "flow",
    kind: "open",
    prompt: "When did you last lose track of time?",
    aside: "Think of a recent hour that flew by. What were you doing, and who was it for? An ordinary hour counts. Joy often hides there.",
    placeholder: "Not long ago, I sat down to…",
  },
  subject: {
    id: "subject",
    kind: "open",
    prompt: "What can you talk about long after everyone else has moved on?",
    aside: "Name it if you can. If you can't quite, describe how you feel when you're near it. Curiosity is a kind compass.",
    placeholder: "I can go on about…",
  },
  buried: {
    id: "buried",
    kind: "open",
    prompt: "What did you used to want, that you stopped talking about?",
    aside: "It can be small. It can feel a little tender. You're safe to say it here, and it still counts if you've outgrown it.",
    placeholder: "I used to tell people I would…",
  },
  covered: {
    id: "covered",
    kind: "multi",
    prompt: "What got in the way?",
    aside: "Choose every reason that's true. Looking after people can be an act of love. You're welcome to say so.",
    options: [
      { id: "duty", label: "People who needed me" },
      { id: "money", label: "Money, and the bills that kept coming" },
      { id: "failure", label: "A stumble I didn't want to repeat" },
      { id: "opinion", label: "Someone else's opinion that stayed with me" },
      { id: "time", label: "Time. The days simply filled up." },
      { id: "changed", label: "The wish itself changed, and that was honest" },
      { id: "open", label: "Nothing got in the way. I set it down." },
    ],
  },
  know: {
    id: "know",
    kind: "choice",
    label: "A quieter season",
    prompt: "If nobody needed anything from you for a few months, would you know what to do with the time?",
    options: [
      { id: "yes", label: "Yes. I'd know." },
      { id: "month", label: "I'd need a little while to hear myself." },
      { id: "no", label: "I'm not sure. That stirs me a bit." },
    ],
  },
  seasonwrite: {
    id: "seasonwrite",
    kind: "open",
    label: "A little more",
    prompt: "What would you do with that time? If you wouldn't know, what does that feel like?",
    aside: "Either answer is a good one. Wondering is welcome here.",
    placeholder: "I think I would… or what I notice is…",
  },
  horizon: {
    id: "horizon",
    kind: "choice",
    prompt: "Looking ahead about ten years, which of these feels most like you?",
    aside: "There's no prize for the noblest answer. Pick the one that sits closest. Wanting more than one thing is completely human.",
    options: [
      { id: "hand", label: "I want to pass something on", note: "A skill, a standard, someone made more capable" },
      { id: "name", label: "I want to make the thing with my name on it" },
      { id: "days", label: "I want my days back", note: "Health, people I love, unhurried time" },
      { id: "problem", label: "I want a new problem worthy of me" },
      { id: "income", label: "I want steady income and dignity", note: "It doesn't have to be a calling, and that's honorable" },
      { id: "parked", label: "I feel stuck, and I'd like to feel otherwise" },
    ],
  },
  who: {
    id: "who",
    kind: "open",
    prompt: "Who is better off when you're at your best?",
    aside: "A name is wonderful. A specific kind of person is just as good — the new nurse, your grandson, the Thursday crew.",
    placeholder: "When I'm at my best, it helps…",
  },
  maintenance: {
    id: "maintenance",
    kind: "choice",
    prompt: "How do most of your days feel lately?",
    options: [
      { id: "yes", label: "Mostly upkeep. I keep a good life running." },
      { id: "partly", label: "A mix of upkeep and real making." },
      { id: "no", label: "There's still making in the week. I can feel it." },
    ],
  },
  efficacy: {
    id: "efficacy",
    kind: "scale",
    prompt: "If you decided to learn something brand new, how much would you trust yourself to get good at it?",
    aside: "This is about one new skill, not your worth. Being excellent at the old work doesn't have to carry over. A low mark is useful, and it can change with a small win.",
    low: "I'd doubt I could",
    high: "I've learned hard new things, and I'd do it again",
  },
  mastery: {
    id: "mastery",
    kind: "open",
    prompt: "What are you genuinely good at, that capable people still find hard?",
    aside: "Go ahead and claim it. You've earned a plain sentence. Modesty can rest for a minute.",
    placeholder: "People still come to me when…",
  },
  mind: {
    id: "mind",
    kind: "open",
    prompt: "When your mind is free — driving, waking, the middle of the night — where does it go?",
    aside: "It doesn't have to sound important. The ordinary place your attention returns to is already a clue, and it's worth trusting.",
    placeholder: "I keep coming back to…",
  },
  needs: {
    id: "needs",
    kind: "needs",
    prompt: "How are these six needs doing in your life right now?",
    aside: "Mark each one fed, quiet, or hungry. Hungry is not a flaw. It's a direction, and it's kind information.",
  },
  energy: {
    id: "energy",
    kind: "choice",
    label: "Your energy",
    prompt: "Where does your energy actually last?",
    options: [
      { id: "people", label: "With people, for hours. Company brings me alive." },
      { id: "mixed", label: "With people for a while, then I need quiet." },
      { id: "alone", label: "Mostly alone. I come out when the work is ready." },
      { id: "depends", label: "It depends on the work, more than on who's there." },
    ],
  },
  money: {
    id: "money",
    kind: "choice",
    label: "Money",
    prompt: "What's honestly true about money right now?",
    aside: "This stays with your report. It keeps us from suggesting something your household can't hold.",
    options: [
      { id: "urgent", label: "I need reliable income in the next few months." },
      { id: "slow", label: "I want good income, and I can take a slow start." },
      { id: "handled", label: "Income is handled. Meaning is the real question." },
      { id: "both", label: "Both money and meaning feel tight." },
    ],
  },
  time: {
    id: "time",
    kind: "choice",
    label: "Time",
    prompt: "How much time could a next chapter honestly have?",
    options: [
      { id: "few", label: "A few careful hours a week" },
      { id: "day", label: "About a day a week" },
      { id: "half", label: "About half my working time" },
      { id: "main", label: "It could become the main thing I do" },
    ],
  },
  variable: {
    id: "variable",
    kind: "choice",
    label: "An uneven month",
    prompt: "How would you feel about income that rises and falls?",
    options: [
      { id: "swing", label: "I can live with a swinging month, if the work is honest." },
      { id: "floor", label: "I could, as long as there's a safe floor under it." },
      { id: "sleep", label: "It would cost me sleep. I want that floor." },
      { id: "unknown", label: "I don't know yet. I've never tried." },
    ],
  },
  rebuild: {
    id: "rebuild",
    kind: "choice",
    label: "After a hard chapter",
    prompt: "Have you come through a setback other people could see, and built a life after it?",
    aside: "This is about strength you may already own. If you're in the middle of one, that is an honest and respectable place to be.",
    options: [
      { id: "yes", label: "Yes. I rebuilt." },
      { id: "no", label: "Not in a way other people saw." },
      { id: "middle", label: "I'm in the middle of it now." },
    ],
  },
  guidance: {
    id: "guidance",
    kind: "choice",
    label: "How people turn to you",
    prompt: "Do people come to you for your judgment, and not only for a favor?",
    options: [
      { id: "often", label: "Yes, often" },
      { id: "sometimes", label: "Sometimes" },
      { id: "rarely", label: "Rarely" },
    ],
  },
  anti: {
    id: "anti",
    kind: "multi",
    prompt: "A next chapter would be wrong for you if it asked you to…",
    aside: "Choose every one that would make you say no, even to a flattering offer. A clear no protects a healthy yes.",
    options: [
      { id: "pretend", label: "Pretend to be warmer, louder, or younger than I am" },
      { id: "promise", label: "Sell a promise I wouldn't make to my own family" },
      { id: "hierarchy", label: "Start over at the bottom of someone else's ladder" },
      { id: "road", label: "Be on the road, away from home" },
      { id: "quota", label: "Live by a screen and a quota" },
      { id: "health", label: "Ignore my health" },
      { id: "alone", label: "Work alone forever" },
      { id: "carry", label: "Carry people who haven't chosen to be carried" },
    ],
  },
  unspoken: {
    id: "unspoken",
    kind: "open",
    prompt: "What haven't you said out loud yet, about what comes next?",
    aside: "An unfinished sentence is welcome. You don't have to have it solved to write it down.",
    placeholder: "What I haven't said is…",
  },
  movedby: {
    id: "movedby",
    kind: "open",
    label: "What moves you",
    prompt: "Finish this however it's true: at this point in my life, I am most moved by…",
    aside: "One honest line is a gift. It will sit at the front of your report.",
    placeholder: "I am most moved by…",
  },
  willing: {
    id: "willing",
    kind: "choice",
    label: "An optional hour",
    prompt: "Would you like an invitation to sit with your report for an hour, with the host of this inquiry?",
    aside: "It's a conversation about what you wrote. You can take the report and skip the hour. Both choices are completely fine.",
    options: [
      { id: "yes", label: "Yes. An hour would be welcome." },
      { id: "no", label: "Not right now. The report is enough." },
    ],
  },
  email: {
    id: "email",
    kind: "short",
    input: "email",
    optional: true,
    label: "A copy for you",
    prompt: "Where should we send your report? Leaving this blank is perfectly fine.",
    placeholder: "Your email, if you'd like a copy",
  },
};

export const CHAPTERS: Chapter[] = [
  {
    id: "record",
    numeral: "01",
    title: "The Record",
    badge: "The Record",
    earned: "You described the work in your own words. That honesty will make the report kinder and more useful.",
    withheld: "Add a little more about what you actually did, day to day, and this seal is yours. A job title is a start. The day itself is the gift.",
    pages: [
      {
        epigraph: "You've already built a life. Let's begin by honoring it.",
        questions: ["name"],
      },
      {
        title: "A little about where you are",
        questions: ["season", "years", "stillin", "best"],
      },
      { questions: ["work"] },
    ],
  },
  {
    id: "current",
    numeral: "02",
    title: "The Current",
    badge: "The Current",
    earned: "You named more than one thing that still lights you up, and an hour you can still picture.",
    withheld: "Choose at least two things that genuinely light you up, and describe one hour you remember. Then this seal is yours.",
    pages: [
      {
        epigraph: "Before any plan, let's notice what still brings you alive.",
        questions: ["motives"],
      },
      { questions: ["pull"] },
      { questions: ["flow"] },
      { questions: ["subject"] },
    ],
  },
  {
    id: "unburied",
    numeral: "03",
    title: "The Unburied",
    badge: "The Unburied",
    earned: "You said something you had stopped saying. That is a brave and useful thing to do.",
    withheld: "Tell a little more about the want you stopped mentioning. A few true sentences will earn this, and there is no rush.",
    pages: [
      {
        epigraph: "Some good wants get quiet. They don't always leave.",
        questions: ["buried"],
      },
      { questions: ["covered"] },
      {
        title: "If life got a little quieter",
        questions: ["know", "seasonwrite"],
      },
    ],
  },
  {
    id: "handing",
    numeral: "04",
    title: "The Handing On",
    badge: "The Handing On",
    earned: "You named someone who is better when you are. That is the heart of this part.",
    withheld: "A name, or a specific kind of person, is all this seal is asking for. You can come back to it.",
    pages: [
      {
        epigraph: "The years ahead can be about what you give, and also what returns to you.",
        questions: ["horizon"],
      },
      { questions: ["who"] },
      { questions: ["maintenance"] },
    ],
  },
  {
    id: "capable",
    numeral: "05",
    title: "The Capable Mind",
    badge: "The Capable Mind",
    earned: "You claimed something you're good at, in plain language. You have every right to.",
    withheld: "Say the skill in a sentence or two, and place yourself on the scale. Any honest mark is a good mark.",
    pages: [
      {
        epigraph: "You are more capable than a hard season may have let you feel.",
        questions: ["efficacy"],
      },
      { questions: ["mastery"] },
      { questions: ["mind"] },
      { questions: ["needs"] },
    ],
  },
  {
    id: "shape",
    numeral: "06",
    title: "The Terms",
    badge: "The Terms",
    earned: "You told the truth about time, money, and energy. That is a wise way to care for your life.",
    withheld: "",
    pages: [
      {
        epigraph: "A good next chapter fits the life you actually have.",
        title: "What real life can hold",
        questions: ["energy", "money", "time", "variable"],
      },
      {
        title: "What you've already come through",
        questions: ["rebuild", "guidance"],
      },
    ],
  },
  {
    id: "clear",
    numeral: "07",
    title: "A Clear No",
    badge: "The Clear No",
    earned: "You drew a kind boundary, and you said the sentence. Both will take care of you.",
    withheld: "Choose at least one boundary, and give that unspoken sentence a little more room. Then this seal is yours.",
    pages: [
      {
        epigraph: "Knowing what you won't do makes a healthy yes possible.",
        title: "What you'd rather not be asked",
        questions: ["anti"],
      },
      { questions: ["unspoken"] },
      {
        title: "Your line, and an open door",
        questions: ["movedby", "willing", "email"],
      },
    ],
  },
];

export const DEPTH_BADGES = ["record", "current", "unburied", "handing", "capable", "clear"] as const;

const SHRUG = /^(i don't know|i do not know|idk|n\/a|na|none|nothing|not sure|unsure|yes|no|\.+|-+)$/i;

export function str(answers: Answers, id: string) {
  const value = answers[id];
  return typeof value === "string" ? value.trim() : "";
}

export function arr(answers: Answers, id: string) {
  const value = answers[id];
  return Array.isArray(value) ? value : [];
}

export function needsOf(answers: Answers): Record<string, NeedState | undefined> {
  const value = answers.needs;
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return value;
}

export function rich(text: string, minimum: number) {
  const trimmed = text.trim();
  if (!trimmed || SHRUG.test(trimmed)) return false;
  return trimmed.length >= minimum;
}

export function words(text: string) {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function clip(text: string, max: number) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > 40 ? cut.slice(0, space) : cut).trim()}…`;
}

export function pageError(ids: string[], answers: Answers) {
  for (const id of ids) {
    const question = QUESTIONS[id];
    if (!question) return "Something on this page is unfinished.";
    if (question.kind === "short") {
      const value = str(answers, id);
      if (question.optional && !value) continue;
      if (!value) return id === "name" ? "We'd love something to call you." : "This one needs an answer, whenever you're ready.";
      if (question.input === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Leave the address blank, or give one that can receive a note.";
      }
    }
    if (question.kind === "open" && str(answers, id).length < 2) {
      return "A few true words are plenty. You can always come back and say more.";
    }
    if (question.kind === "choice" && !str(answers, id)) return "Choose the one that feels closest. Close is good enough.";
    if (question.kind === "multi" && arr(answers, id).length < 1) return "Choose at least one. There's no need to pick them all.";
    if (question.kind === "scale" && !str(answers, id)) return "Place yourself anywhere on the line. Every mark helps.";
    if (question.kind === "needs") {
      const needs = needsOf(answers);
      if (NEEDS.some((need) => !needs[need.id])) return "A quick mark on each one — fed, quiet, or hungry — and we can keep going.";
    }
  }
  return null;
}

export function evaluateBadge(chapterId: string, answers: Answers) {
  if (chapterId === "record") return rich(str(answers, "work"), 80);
  if (chapterId === "current") return arr(answers, "motives").length >= 2 && rich(str(answers, "flow"), 80);
  if (chapterId === "unburied") return rich(str(answers, "buried"), 80);
  if (chapterId === "handing") return rich(str(answers, "who"), 50);
  if (chapterId === "capable") return rich(str(answers, "mastery"), 50) && Boolean(str(answers, "efficacy"));
  if (chapterId === "shape") return pageError(["energy", "money", "time", "variable", "rebuild", "guidance"], answers) === null;
  if (chapterId === "clear") return arr(answers, "anti").length >= 1 && rich(str(answers, "unspoken"), 60);
  return false;
}

export function witnessEarned(answers: Answers) {
  return DEPTH_BADGES.every((id) => evaluateBadge(id, answers));
}

type Scores = Record<PathId, number>;

function emptyScores(): Scores {
  return {
    encore: 0,
    make: 0,
    care: 0,
    voice: 0,
    civic: 0,
    mastery: 0,
    conversation: 0,
    steadiness: 0,
  };
}

export function scorePaths(answers: Answers): Scores {
  const scores = emptyScores();
  const bump = (id: PathId, amount: number) => {
    scores[id] += amount;
  };
  const years = str(answers, "years");
  if (years === "21" || years === "30") {
    bump("encore", 1);
    bump("steadiness", 1);
  }
  if (years === "30") bump("encore", 1);
  const best = str(answers, "best");
  if (best === "yes") bump("encore", 2);
  if (best === "pieces") {
    bump("encore", 1);
    bump("voice", 1);
    bump("mastery", 1);
  }
  if (best === "no") {
    bump("voice", 2);
    bump("mastery", 2);
    bump("make", 1);
  }
  if (best === "unsure") bump("steadiness", 1);
  if (str(answers, "stillin") === "yes") bump("steadiness", 1);
  if (str(answers, "stillin") === "no") bump("mastery", 1);

  for (const motive of arr(answers, "motives")) {
    if (motive === "making") bump("make", 3);
    if (motive === "teaching") {
      bump("encore", 2);
      bump("civic", 2);
      bump("conversation", 2);
      bump("voice", 1);
    }
    if (motive === "solving") {
      bump("encore", 2);
      bump("mastery", 1);
    }
    if (motive === "gathering") {
      bump("conversation", 2);
      bump("civic", 1);
    }
    if (motive === "caring") {
      bump("care", 3);
      bump("civic", 1);
    }
    if (motive === "exploring") {
      bump("mastery", 2);
      bump("voice", 1);
    }
    if (motive === "leading") {
      bump("encore", 2);
      bump("conversation", 1);
      bump("civic", 1);
    }
    if (motive === "performing") bump("voice", 3);
    if (motive === "learning") bump("mastery", 3);
    if (motive === "alone") {
      bump("make", 2);
      bump("voice", 1);
      bump("conversation", -2);
    }
  }

  if (str(answers, "pull") === "yes") {
    bump("voice", 1);
    bump("mastery", 1);
  }
  if (rich(str(answers, "flow"), 80)) bump("voice", 1);
  if (rich(str(answers, "subject"), 60)) bump("voice", 2);
  if (rich(str(answers, "buried"), 80)) {
    bump("voice", 1);
    bump("make", 1);
  }
  for (const cover of arr(answers, "covered")) {
    if (cover === "duty") {
      bump("care", 1);
      bump("civic", 1);
    }
    if (cover === "money") bump("steadiness", 2);
    if (cover === "failure") bump("mastery", 1);
    if (cover === "opinion") bump("voice", 1);
    if (cover === "time") bump("steadiness", 1);
    if (cover === "changed") bump("care", 1);
  }
  const horizon = str(answers, "horizon");
  if (horizon === "hand") {
    bump("civic", 3);
    bump("encore", 1);
    bump("conversation", 1);
  }
  if (horizon === "name") {
    bump("voice", 3);
    bump("make", 1);
  }
  if (horizon === "days") {
    bump("care", 3);
    bump("steadiness", 1);
  }
  if (horizon === "problem") {
    bump("mastery", 3);
    bump("encore", 1);
  }
  if (horizon === "income") bump("steadiness", 3);
  if (horizon === "parked") {
    bump("steadiness", 2);
    bump("care", 1);
  }
  if (rich(str(answers, "who"), 40)) {
    bump("civic", 2);
    bump("care", 1);
  }
  const maintenance = str(answers, "maintenance");
  if (maintenance === "yes") {
    bump("steadiness", 2);
    bump("care", 1);
  }
  if (maintenance === "partly") bump("steadiness", 1);
  if (maintenance === "no") {
    bump("encore", 1);
    bump("mastery", 1);
  }
  const efficacy = Number(str(answers, "efficacy"));
  if (efficacy >= 4) {
    bump("mastery", 2);
    bump("encore", 1);
    bump("conversation", 1);
  }
  if (efficacy > 0 && efficacy <= 2) bump("steadiness", 1);
  if (rich(str(answers, "mastery"), 40)) bump("encore", 2);
  if (rich(str(answers, "mind"), 40)) bump("voice", 1);

  const needs = needsOf(answers);
  if (needs.certainty === "hungry") bump("steadiness", 2);
  if (needs.variety === "hungry") {
    bump("mastery", 1);
    bump("voice", 1);
  }
  if (needs.significance === "hungry") {
    bump("voice", 1);
    bump("encore", 1);
    bump("conversation", 1);
  }
  if (needs.connection === "hungry") {
    bump("care", 2);
    bump("conversation", 1);
  }
  if (needs.growth === "hungry") bump("mastery", 2);
  if (needs.contribution === "hungry") {
    bump("civic", 2);
    bump("conversation", 1);
    bump("care", 1);
  }

  const energy = str(answers, "energy");
  if (energy === "people") {
    bump("conversation", 3);
    bump("civic", 1);
    bump("care", 1);
  }
  if (energy === "mixed") {
    bump("conversation", 2);
    bump("encore", 1);
    bump("civic", 1);
  }
  if (energy === "alone") {
    bump("make", 2);
    bump("voice", 2);
    bump("conversation", -3);
  }
  if (energy === "depends") bump("encore", 1);

  const money = str(answers, "money");
  if (money === "urgent") {
    bump("steadiness", 3);
    bump("conversation", -3);
  }
  if (money === "slow") {
    bump("conversation", 2);
    bump("encore", 1);
    bump("voice", 1);
    bump("make", 1);
  }
  if (money === "handled") {
    bump("care", 1);
    bump("civic", 1);
    bump("voice", 1);
    bump("make", 1);
  }
  if (money === "both") {
    bump("steadiness", 2);
    bump("conversation", -1);
  }

  const time = str(answers, "time");
  if (time === "few") {
    bump("civic", 1);
    bump("voice", 1);
    bump("conversation", -1);
  }
  if (time === "day") {
    bump("conversation", 1);
    bump("make", 1);
    bump("voice", 1);
  }
  if (time === "half" || time === "main") {
    bump("encore", 1);
    bump("conversation", 1);
    bump("mastery", 1);
  }
  if (str(answers, "rebuild") === "yes") {
    bump("conversation", 2);
    bump("encore", 1);
  }
  if (str(answers, "guidance") === "often") {
    bump("conversation", 2);
    bump("civic", 2);
    bump("encore", 1);
  }
  if (str(answers, "guidance") === "sometimes") {
    bump("conversation", 1);
    bump("civic", 1);
  }
  if (str(answers, "guidance") === "rarely") bump("conversation", -1);
  const variable = str(answers, "variable");
  if (variable === "swing") bump("conversation", 3);
  if (variable === "floor") {
    bump("conversation", 1);
    bump("steadiness", 1);
  }
  if (variable === "sleep") {
    bump("conversation", -3);
    bump("steadiness", 2);
  }
  const anti = arr(answers, "anti");
  if (anti.includes("health")) bump("care", 2);
  if (anti.includes("alone")) {
    bump("conversation", 1);
    bump("care", 1);
  }
  if (anti.includes("promise")) bump("conversation", -2);
  if (anti.includes("hierarchy")) {
    bump("make", 1);
    bump("conversation", 1);
    bump("encore", -1);
  }
  return scores;
}

export interface Hold {
  held: boolean;
  reasons: string[];
}

export function conversationHold(answers: Answers): Hold {
  const reasons: string[] = [];
  if (str(answers, "money") === "urgent") {
    reasons.push("You said reliable income has to arrive soon. Work that depends on trust and conversation usually starts quieter than a salary.");
  }
  if (arr(answers, "anti").includes("promise")) {
    reasons.push("You will not sell a promise you would not make to your own family. Keep that test. Many flattering offers fail it, especially ones that pay people to recruit as much as to serve.");
  }
  if (str(answers, "energy") === "alone") {
    reasons.push("Your energy lasts alone. A practice built on constant contact would spend you.");
  }
  if (str(answers, "variable") === "sleep") {
    reasons.push("A swinging month would cost you sleep. Believe that sentence more than any story about upside.");
  }
  return { held: reasons.length > 0 && scorePaths(answers).conversation >= 5, reasons };
}

const PATH_COPY: Record<
  PathId,
  { title: string; dek: string; record: string; scrutiny: string[]; experiment: string }
> = {
  encore: {
    title: "Use the mastery in a new room",
    dek: "Take a competence you have already proved and aim it at a problem someone else is paying to make smaller.",
    record:
      "The Bureau of Labor Statistics projects management analysts — people hired for judgment about how work runs — to grow 8.8% from 2024 to 2034, about 94,500 jobs, with a May 2024 mean wage near $114,710. Medical and health services managers are projected at 23.2%. General and operations managers, a slower percentage, still add about 164,000 jobs. These are not assignments. They are evidence that organizations still pay for experienced judgment when the problem is expensive.",
    scrutiny: [
      "Name the three problems you have already solved that a stranger would pay to make go away.",
      "A card that says consultant, with no buyer in mind, is a hobby with stationery.",
      "Ask whether the room wants your judgment, or your willingness to be cheaper than an employee.",
    ],
    experiment:
      "In the next twenty-one days, write those three problems in a sentence each. Ask two people who saw you work which one they would hire. Do not build a website until one of them answers without coaching.",
  },
  make: {
    title: "Make or restore something real",
    dek: "A next in the hands: a craft, a trade, a studio, a thing the week can point to.",
    record:
      "Skilled work remains employable. Electricians, one trade inside the same 2024–34 projections, are set to grow 9.5%, about 77,400 jobs. The wider fact matters more than that example: among employed Americans 65 and older, 23.4% were self-employed in the May 2024–April 2025 average, against 9.4% of workers 16 to 64. Older workers already organize labor independently at a much higher rate. A studio or a trade can be a next. Many of them will not replace a peak salary. Both sentences belong in the decision.",
    scrutiny: [
      "Will you love the Tuesday of this craft, or only the idea of being a person who does it?",
      "What does one finished piece sell for, and how many Tuesdays is that?",
      "If the money is modest, is the household honest about that before you buy tools?",
    ],
    experiment:
      "Spend four hours on the thing itself, not on research about the thing. Show one trusted person. Ask what they would keep. Count only hours you spent making.",
  },
  care: {
    title: "Care, presence, and a human-scale next",
    dek: "The next may be a person, a place, or paid care done with your eyes open.",
    record:
      "Healthcare support occupations are projected to grow 12.4% from 2024 to 2034, and healthcare practitioners 7.2%, because the country is aging (Bureau of Labor Statistics, August 28, 2025). That is the paid version. The unpaid version is more common than reinvention culture admits. Labor-force participation at ages 65 to 74 is projected near 27% for 2025 — on the order of three in four people that age are not working or looking for work. A next made of presence is demographically ordinary. If you need the income, ask someone who does the paid work what Tuesday costs the body.",
    scrutiny: [
      "Is this presence, paid care, or a story you are telling to avoid a harder want?",
      "Who benefits, by name, and have they asked?",
      "If health is one of your boundaries, does this next honor it on a bad week, not a good one?",
    ],
    experiment:
      "Put the unhurried time on the calendar as if it were a meeting, for three weeks. If paid care is the question, have one conversation with a person who does it about the actual day. Believe the day.",
  },
  voice: {
    title: "Say the thing you know",
    dek: "Writing, teaching, speaking, or simply putting a lived standard where other people can use it.",
    record:
      "There is no Bureau of Labor Statistics line for “saying the true thing.” Adjacent growth exists in counseling, postsecondary teaching, and health education, and it mostly rewards credentials plus repetition. An audience is not an occupation until strangers ask you to continue. Population research has linked a sense of purpose with lower mortality risk across adulthood (Hill and Turiano, 2014, using the MIDUS study). Purpose here is the reason you finish the piece on a dull Wednesday.",
    scrutiny: [
      "Have you made the work, or only described the person who will make it?",
      "Any offer that charges you tuition for a personal brand, before you have published anything, is selling you your own voice.",
      "Can you say the piece at your own table without a costume?",
    ],
    experiment:
      "Send or publish eight true pieces in twenty-one days, however small. A letter counts. A post counts. A lecture to nobody does not. Count only what left your hands.",
  },
  civic: {
    title: "Hand a standard on",
    dek: "Generativity in public: mentoring, boards, a class, a team, an institution that needs judgment more than it needs charisma.",
    record:
      "This is a developmental task before it is a job code. Pay is uneven, and often poor. If money is urgent, treat this as a companion to income. The San Francisco Fed estimated a shortfall on the order of two million workers ages 55 and older relative to the pre-pandemic trend, concentrated among people without a college degree. Experienced judgment is sitting outside institutions that claim to be desperate for it. If you have a free day and a standard, you are rarer than you feel. You are also allowed to ask what the institution will change because you showed up.",
    scrutiny: [
      "Will they use your judgment, or your name on a letterhead?",
      "What hour, exactly, are you offering — and to whom?",
      "If this is unpaid, what paid thing is carrying the household while you do it?",
    ],
    experiment:
      "Offer one specific hour of judgment to one specific place. Replace “let me know if I can help” with a sentence that names the hour and the problem.",
  },
  mastery: {
    title: "Learn a new competence on purpose",
    dek: "A deliberate beginnerhood, with a standard and a teacher, before any new identity.",
    record:
      "Self-efficacy is domain-specific. Bandura’s point, replicated for decades, is that people approach tasks they believe they can handle and avoid the ones they have quietly condemned. The labor market still pays for genuine retraining: nurse practitioners, a long path and not a suggestion, were among the fastest projected at about 40% growth from 2024 to 2034. The useful fact is the scale of demand behind real skill, and the time skill takes. A mood is not a mastery experience. Twenty honest hours are.",
    scrutiny: [
      "What standard will tell you, on day twenty-one, that you can do something you could not do on day one?",
      "Who teaches it, and have you hired them or only collected tabs?",
      "Are you leaving the old work before the new evidence exists? That order is how households get hurt.",
    ],
    experiment:
      "Twenty focused hours. One teacher or one public standard. A note, in your own words, of the new competence. Do not resign inside the twenty-one days.",
  },
  conversation: {
    title: "A practice built on conversation",
    dek: "Independent work where trust, explanation, and relationships are the method — and where the income can move around.",
    record:
      "Self-employment is already how a large share of older workers organize a life: 23.4% of employed people 65 and older, against 9.4% of workers 16 to 64. That fact is not an argument for any company. It says the form is normal. The form includes retainers, teaching a method, a small partnership, commission on real products, and models that pay both for customers and for bringing in other sellers. The last kind needs the hardest look on this page. Older adults are often invited into them with a story about freedom. Freedom with no floor is a mood.",
    scrutiny: [
      "What does the customer receive if nobody is ever recruited? If the answer is thin, you are looking at a recruitment system.",
      "What does an ordinary participant earn in a dull quarter — not the person on the stage?",
      "What does it cost to enter, and to stay? How many quiet months can the household absorb?",
      "Would you explain the money at your own table, to someone you love, without a speech?",
    ],
    experiment:
      "Have five conversations in which you explain something you believe helps, and ask nothing back. Separately, write the income the household would need in month six. If you cannot write the number, you are not ready to judge any offer in this category.",
  },
  steadiness: {
    title: "Dignified work with a floor under it",
    dek: "The same craft, or a close cousin, with the terms repaired: hours, benefits, respect, a paycheck that does not swing.",
    record:
      "People 55 to 64 are still largely in the labor force — a projected 66.6% in 2025, rising toward 69.5% by 2035. Ages 65 to 74 are a different country, near 27%, drifting toward 29%. The broad rate for everyone 55 and older sits near 38%, because it includes deep retirement. Returning to work after retiring is rarer than the proverb: the Center for Retirement Research, reading the Current Population Survey, put the unretirement rate near 3% before the pandemic and about 1.9% more recently. A next can be a better-shaped job. Reinvention culture has a bias against that sentence. Your household may not.",
    scrutiny: [
      "What must not move: benefits, geography, a person, your health?",
      "Are you bored, or are you depleted? They ask for different remedies.",
      "If a variable-income offer arrives while you are frightened, delay it. Fear is a bad contracting partner.",
    ],
    experiment:
      "Write the constraints that are real. Then talk to one person who changed the shape of a similar job — fewer nights, a different employer, a protected benefit — without calling it a reinvention. Copy their sequence, not their slogan.",
  },
};

function motivePhrase(answers: Answers) {
  const labels = MOTIVES.filter((motive) => arr(answers, "motives").includes(motive.id)).map((motive) => {
    const label = motive.label;
    return label.charAt(0).toLowerCase() + label.slice(1);
  });
  if (labels.length === 0) return "";
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")}, and ${labels[labels.length - 1]}`;
}

function optionLabel(id: string, optionId: string) {
  const question = QUESTIONS[id];
  if (question.kind !== "choice" && question.kind !== "multi") return optionId;
  return question.options.find((option) => option.id === optionId)?.label ?? optionId;
}

function whyFor(id: PathId, answers: Answers) {
  const mastery = clip(str(answers, "mastery"), 200);
  const flow = clip(str(answers, "flow"), 200);
  const buried = clip(str(answers, "buried"), 200);
  const who = clip(str(answers, "who"), 180);
  const motives = motivePhrase(answers);
  if (id === "encore" && mastery) {
    return `This rose because the working life left you a competence, and your answers point toward using it in a new room. You named it without a title: “${mastery}”`;
  }
  if (id === "make" && (motives.includes("making") || buried)) {
    return `Making showed up as a lean of the body${buried ? `, and beside it the thing you stopped saying: “${buried}”` : "."}`;
  }
  if (id === "care") {
    return who
      ? `Care rose from the season you chose and from a person you were willing to name: “${who}”`
      : "Care rose because your answers keep returning to presence, health, and days that are for someone.";
  }
  if (id === "voice") {
    return flow
      ? `Voice rose because attention already knows where to go. The hour you lost: “${flow}”`
      : "Voice rose because a subject, a buried want, or the sentence you have not been saying is doing more work than your job title.";
  }
  if (id === "civic" && who) {
    return `Generativity has a name in your answers. “${who}”`;
  }
  if (id === "mastery") {
    const efficacy = str(answers, "efficacy");
    return `A new competence rose because growth, learning, or a harder problem is hungry in you. On Bandura’s scale you placed yourself at ${efficacy || "an unmarked spot"} of 5. ${Number(efficacy) <= 2 ? "That low mark is a reason to start smaller, not a reason to invent a persona." : "That is enough belief to begin a bounded experiment, which is how efficacy actually grows."}`;
  }
  if (id === "conversation") {
    return `This rose because people, teaching, judgment, and a tolerance for uneven months sat down in the same pattern${motives ? ` — especially ${motives}` : ""}. It is a pattern. It is not an assignment.`;
  }
  return "This rose because money, maintenance, or the need for a floor spoke louder than a fantasy of starting over. That is a serious result.";
}

export interface ReportPath {
  id: PathId;
  title: string;
  dek: string;
  weight: "Primary" | "Present";
  why: string;
  record: string;
  scrutiny: string[];
  experiment: string;
}

export interface LensNote {
  name: string;
  text: string;
}

export interface TemperNote {
  trait: string;
  reading: string;
}

export interface SealState {
  id: string;
  name: string;
  earned: boolean;
  line: string;
}

export interface ReportModel {
  name: string;
  dateLabel: string;
  firmness: "Firm" | "Usable" | "Provisional";
  firmnessNote: string;
  paragraphs: string[];
  movedBy: string;
  paths: ReportPath[];
  portfolio: boolean;
  heldReasons: string[];
  held: ReportPath | null;
  temperament: TemperNote[];
  lenses: LensNote[];
  also: string[];
  strategies: LensNote[];
  strategyAlso: string[];
  seals: SealState[];
  witness: boolean;
  efficacy: number;
  outcome: Outcome;
}

export interface OutcomePoint {
  heading: string;
  text: string;
}

export interface Outcome {
  likelihood: number;
  band: string;
  summary: string;
  thought: string[];
  strengths: OutcomePoint[];
  weaknesses: OutcomePoint[];
  opportunities: OutcomePoint[];
  threats: OutcomePoint[];
}

const OPEN_FIELDS = ["work", "flow", "subject", "buried", "seasonwrite", "who", "mastery", "mind", "unspoken", "movedby"];

function firmness(answers: Answers): Pick<ReportModel, "firmness" | "firmnessNote"> {
  const lengths = OPEN_FIELDS.map((id) => str(answers, id).length);
  const average = lengths.reduce((sum, length) => sum + length, 0) / lengths.length;
  const heavy = lengths.filter((length) => length >= 80).length;
  if (average >= 110 && heavy >= 5) {
    return {
      firmness: "Firm",
      firmnessNote: "Your sentences were specific, and this reading has something solid to hold. It is still a mirror of what you wrote, and you are free to disagree with it.",
    };
  }
  if (average >= 45 && heavy >= 2) {
    return {
      firmness: "Usable",
      firmnessNote: "There is enough here to see a real pattern, and a few places you stayed general. Trust the choices you made more than any thin sentence.",
    };
  }
  return {
    firmness: "Provisional",
    firmnessNote:
      "Most of what you gave were selections, and that is a fine place to start. The categories are a first sketch. The writing seals are still waiting if you go back and say a little more. A sketch can be useful. It should stay a companion, not a command.",
  };
}

function narrative(answers: Answers) {
  const name = str(answers, "name") || "Friend";
  const paragraphs: string[] = [];
  const yearProse: Record<string, string> = {
    "10": "less than ten years",
    "20": "ten to twenty years",
    "21": "twenty-one to thirty years",
    "30": "more than thirty years",
  };
  const years = yearProse[str(answers, "years")] || "a long stretch of years";
  const still = str(answers, "stillin") === "yes" ? "You are still inside it." : str(answers, "stillin") === "no" ? "You have stepped out." : "";
  const bestMap: Record<string, string> = {
    yes: "You said it mostly got the best of you.",
    pieces: "You said it got the best of you in pieces.",
    no: "You said you were good at it, and somewhere else the whole time.",
    unsure: "You said the years have blurred whether it got the best of you.",
  };
  const work = clip(str(answers, "work"), 360);
  paragraphs.push(
    `${name}. The main occupation held you for ${years}. ${still} ${bestMap[str(answers, "best")] || ""} ${work ? `In your own words, the work was this: “${work}”` : ""}`.replace(/\s+/g, " ").trim(),
  );
  const motives = motivePhrase(answers);
  const flow = clip(str(answers, "flow"), 320);
  if (motives || flow) {
    paragraphs.push(
      `${motives ? `What still lights you up: ${motives}.` : ""} ${flow ? `The hour you lost track of time: “${flow}”` : ""}`.trim(),
    );
  }
  const buried = clip(str(answers, "buried"), 320);
  const covers = arr(answers, "covered").map((id) => optionLabel("covered", id).toLowerCase());
  if (buried || covers.length) {
    paragraphs.push(
      `${buried ? `What you stopped mentioning: “${buried}”` : "You left that older want unwritten, and that is allowed."} ${covers.length ? `You said it was covered by ${covers.join("; ")}.` : ""}`.trim(),
    );
  }
  const horizon = optionLabel("horizon", str(answers, "horizon"));
  const who = clip(str(answers, "who"), 240);
  if (horizon || who) {
    paragraphs.push(
      `${horizon ? `Looking ten years out, the closest sentence was: ${horizon}.` : ""} ${who ? `The person already better when you are at your best: “${who}”` : ""}`.trim(),
    );
  }
  const mind = clip(str(answers, "mind"), 280);
  const unspoken = clip(str(answers, "unspoken"), 280);
  if (mind || unspoken) {
    paragraphs.push(
      `${mind ? `When nothing is demanding your attention, it goes here: “${mind}”` : ""} ${unspoken ? `The sentence you had not said out loud: “${unspoken}”` : ""}`.trim(),
    );
  }
  return paragraphs.filter(Boolean);
}

function lensesFor(answers: Answers, paths: ReportPath[]): { lenses: LensNote[]; also: string[] } {
  const ids = new Set(paths.map((path) => path.id));
  const lenses: LensNote[] = [
    {
      name: "Carl Jung",
      text: "Jung wrote that people step into the afternoon of life carrying the morning’s program — achievement, role, proof — into hours that will not obey it. Your report reads the answers as an afternoon question: not how to win the first assignment again, but what the next hours are for.",
    },
    {
      name: "Erik Erikson",
      text: `With Joan Erikson, he named the task of these years generativity versus stagnation: to guide, create, and be of use to what outlasts you, or to keep a life running that has stopped transmitting. ${str(answers, "horizon") === "parked" || str(answers, "maintenance") === "yes" ? "You described days that mostly maintain, or a feeling of being parked. That is the hazard the theory was written to notice. It is a stage, not a character verdict." : "Your horizon sentence is the generativity answer, in ordinary language. The report treats it as a task, not as a personality type."}`,
    },
    {
      name: "Albert Bandura",
      text: `Self-efficacy is the belief that you can organize and execute the actions a new domain requires. It grows from mastery experiences, from watching someone like you, from credible encouragement, and from the way your body feels when you try. You marked ${str(answers, "efficacy") || "—"} on a five-point line. ${Number(str(answers, "efficacy")) <= 2 ? "A low mark means the next experiment must be small enough to finish. Efficacy is rebuilt by evidence, not by affirmation." : "Use that belief on a bounded experiment. Do not spend it on a leap that would wreck the floor under your month."}`,
    },
  ];
  const used = new Set(["Carl Jung", "Erik Erikson", "Albert Bandura"]);
  const extra: LensNote[] = [];
  if (ids.has("voice") || rich(str(answers, "buried"), 40) || rich(str(answers, "mind"), 40)) {
    extra.push({
      name: "Earl Nightingale",
      text: "The Strangest Secret, a spoken essay from 1956, turned on one line: you become what you think about. In this report it is an attention practice. Where your mind goes in the unoccupied hour is already a rehearsal. Read it beside what you stopped saying. If they match, you have a direction. If they fight, you have a conflict worth resolving before you buy anyone’s opportunity.",
    });
    extra.push({
      name: "Sigmund Freud",
      text: "Freud is a poor guide to job titles and a serious guide to one fact: a respectable life can be arranged around a wish a person no longer admits. His idea of sublimation — turning private desire toward a valued aim — is the piece that still earns a place here. This inquiry does not interpret your childhood and does not diagnose you. If the buried want came back with heat, the heat is information.",
    });
  }
  if (rich(str(answers, "flow"), 40)) {
    extra.push({
      name: "Mihaly Csikszentmihalyi",
      text: "Flow is the state in which challenge and skill meet and the clock disappears. The hour you described is worth more than a list of strengths, because it was observed, not admired. A next that never produces another hour like it will exhaust you even if it flatters you.",
    });
  }
  if (ids.has("conversation") || ids.has("civic") || needsOf(answers).contribution === "hungry") {
    extra.push({
      name: "Richard Branson",
      text: "Branson’s useful standard is simple enough to carry into any meeting: a venture has to leave someone better off, and a first step does not require a complete map. Use the first half as a test you can apply to any offer, including one brought by a person you like. Use the second half as permission for a small experiment, never as permission to bet the household.",
    });
    extra.push({
      name: "Tony Robbins",
      text: "The six needs you marked — certainty, variety, significance, connection, growth, contribution — are a coaching map, not a peer-reviewed test. Read the hungry ones as clues. The sturdier science underneath is Self-Determination Theory: Edward Deci and Richard Ryan showed, across decades, that motivation holds when people have autonomy, competence, and relationship. Any next that feeds a slogan and starves those three will not last.",
    });
  }
  if (ids.has("care") || str(answers, "horizon") === "parked" || str(answers, "movedby")) {
    extra.push({
      name: "Viktor Frankl",
      text: "Frankl’s clinical argument, after the camps and then in ordinary practice, was that meaning holds a person when circumstance will not. Later work, including Hill and Turiano’s 2014 paper in Psychological Science, associated a sense of purpose with lower mortality risk across adult life. Purpose in this report is not a brand word. It is the reason a hard week is still worth entering. It can live inside duty. It does not have to replace your life to be real.",
    });
  }
  if (ids.has("civic") || ids.has("care")) {
    extra.push({
      name: "Abraham Maslow",
      text: "The famous pyramid was never the end of his thinking. Later, Maslow wrote about self-transcendence: a life organized beyond the project of the self. That late idea sits close to Erikson’s generativity. If your answers pointed toward handing something on, you are in that neighborhood. You do not need to climb a graphic to justify it.",
    });
  }
  for (const lens of extra) {
    if (lenses.length >= 8) break;
    if (!used.has(lens.name)) {
      lenses.push(lens);
      used.add(lens.name);
    }
  }
  const catalog = [
    ["Earl Nightingale", "attention rehearses a life"],
    ["Sigmund Freud", "retired wishes can still run"],
    ["Mihaly Csikszentmihalyi", "the hour you lose is data"],
    ["Richard Branson", "a venture has to leave someone better"],
    ["Tony Robbins", "a coaching map of six needs, marked as such"],
    ["Viktor Frankl", "meaning is a condition, not a luxury"],
    ["Abraham Maslow", "beyond achievement, transcendence"],
    ["Deci and Ryan", "autonomy, competence, relationship"],
  ];
  const also = catalog.filter(([name]) => !used.has(name)).map(([name, line]) => `${name} — ${line}`);
  return { lenses, also };
}

function strategiesFor(answers: Answers, paths: ReportPath[]): { strategies: LensNote[]; strategyAlso: string[] } {
  const strategies: LensNote[] = [
    {
      name: "Peter Drucker",
      text: "In “Managing Oneself” he offered five questions that still sort a capable life. What are your strengths? How do you actually perform? What do you value? Where do you belong? What should you contribute? This report is those questions, answered in your words, at this age, with this household.",
    },
  ];
  const used = new Set(["Peter Drucker"]);
  const efficacy = Number(str(answers, "efficacy"));
  const second =
    str(answers, "maintenance") === "yes" || str(answers, "horizon") === "parked" || (efficacy > 0 && efficacy <= 2)
      ? {
          name: "William Bridges",
          text: "Bridges separated the outer change from the inner crossing. There is an ending, a middle where the old role has loosened and the new one is not real yet, and then a beginning. If the days feel like upkeep, or the next thing is foggy, you are allowed to be in that middle. Its work is gentle: tell the truth about what is over, and try one small beginning.",
        }
      : str(answers, "pull") === "yes" || rich(str(answers, "buried"), 40)
        ? {
            name: "Herminia Ibarra",
            text: "Ibarra studied how people really change working lives. They rarely invent a new identity and then leap. They test possible selves in small experiments, keep what feels alive, and let the name catch up. The tug you feel, and the want you stopped mentioning, deserve a try. They do not require you to resign from your life.",
          }
        : {
            name: "Arthur Brooks",
            text: "Brooks writes for people who have already done well and can feel the old formula getting thin. Early strength is speed and invention. Later strength is wisdom, teaching, and connection. A next chapter that uses what you now know will fit you better than one more lap of the first race.",
          };
  strategies.push(second);
  used.add(second.name);
  const portfolio = paths.filter((path) => path.weight === "Primary").length > 1;
  const third = portfolio
    ? {
        name: "Charles Handy",
        text: "Handy called it the second curve: begin the next chapter while the first one still has life in it. He also made room for a portfolio life, more than one kind of work at once. Two centers showed up in your answers. That is a healthy design, and it is how many good later lives are actually lived.",
      }
    : str(answers, "best") === "yes" || str(answers, "years") === "30"
      ? {
          name: "Marshall Goldsmith",
          text: "Goldsmith’s kindness to successful people is specific. What got you here may not be what gets you there. The strengths that built this chapter are real. A few habits that were rewarded then can quietly crowd the next one. Keep the gift. Let the extra habit rest.",
        }
      : {
          name: "James Clear",
          text: "Clear’s strategy is identity in ordinary repeats. A next chapter becomes true when a few actions, on ordinary days, start to look like the person you are becoming. You do not need a new personality. You need a Tuesday that matches the sentence you wrote.",
        };
  strategies.push(third);
  used.add(third.name);
  const handingOn =
    str(answers, "horizon") === "hand" || str(answers, "guidance") === "often" || paths.some((path) => path.id === "civic");
  const laterSeason = str(answers, "season") === "55" || str(answers, "season") === "65" || str(answers, "season") === "75";
  const fourth =
    handingOn && laterSeason
      ? {
          name: "Chip Conley",
          text: "Conley calls this season becoming a modern elder: keep a beginner’s curiosity, and offer the wisdom without pretending to be earlier in life. The years are part of the gift. People can borrow your judgment and still be the authors of their own next step.",
        }
      : handingOn
        ? {
            name: "John Maxwell",
            text: "Maxwell’s work turns on influence used to grow other people. If others already seek your judgment, the next chapter can multiply that. Developing someone else is a form of leadership that becomes more valuable with time.",
          }
        : str(answers, "horizon") === "days" || paths.some((path) => path.id === "care")
          ? {
              name: "Richard Leider",
              text: "Leider invites people in the second half to unpack the life they are carrying and choose again what is worth keeping. Purpose, place, and the people you love are a complete strategy. A calling is allowed to get closer, quieter, and more human.",
            }
          : paths.some((path) => path.id === "mastery") || arr(answers, "motives").includes("learning")
            ? {
                name: "Bill Burnett and Dave Evans",
                text: "Their life-design practice favors a small prototype over a grand plan. Talk with someone already living a version of the thing. Try it for a few weeks. Let the evidence be encouraging. Curiosity is a kinder guide than forcing a five-year answer.",
              }
            : {
                name: "Marc Freedman",
                text: "Freedman named the encore: a later chapter that puts experience to use, often with more freedom about time than the middle years allowed. It is a real way of life, already being lived with health and dignity by people your age.",
              };
  strategies.push(fourth);
  used.add(fourth.name);
  const catalog: [string, string][] = [
    ["Arthur Brooks", "later strength is wisdom, teaching, and connection"],
    ["William Bridges", "the middle of a change is a real place, with a job to do"],
    ["Herminia Ibarra", "try a possible self before you rename your life"],
    ["Charles Handy", "start the next curve while the first one still has life"],
    ["Marshall Goldsmith", "keep the gift, and retire the habit that now crowds it"],
    ["James Clear", "a new life is a Tuesday, repeated"],
    ["John Maxwell", "influence grows when it grows other people"],
    ["Richard Leider", "unpack the life, and pack again with purpose"],
    ["Chip Conley", "wisdom and a beginner’s curiosity, together"],
    ["Marc Freedman", "an encore that puts experience to use"],
    ["Bill Burnett and Dave Evans", "prototype the life before you bet the household"],
    ["Stephen Covey", "begin with the end in mind, and renew the person who will live it"],
    ["Jim Rohn", "work at least as hard on yourself as you do on the job"],
    ["Tony Robbins", "state, focus, and the needs that are hungry"],
  ];
  return {
    strategies,
    strategyAlso: catalog.filter(([name]) => !used.has(name)).map(([name, line]) => `${name} — ${line}`),
  };
}

function temperament(answers: Answers): TemperNote[] {
  const motives = arr(answers, "motives");
  const needs = needsOf(answers);
  const open = motives.includes("learning") || motives.includes("exploring") || needs.variety === "hungry" || str(answers, "horizon") === "problem";
  const people = str(answers, "energy") === "people" || str(answers, "energy") === "mixed";
  const floor = str(answers, "variable") === "sleep" || str(answers, "money") === "urgent" || needs.certainty === "hungry";
  return [
    {
      trait: "Openness",
      reading: open
        ? "Your answers lean toward new problems, learning, or variety. In the Five-Factor language researchers actually use, that is the neighborhood of Openness. It is a leaning, not a percentile."
        : "You are not asking for novelty for its own sake. Depth, duty, or a floor showed up more often than exploration. That is a legitimate shape for a second act.",
    },
    {
      trait: "Conscientiousness",
      reading:
        str(answers, "years") === "30" || str(answers, "maintenance") === "yes"
          ? "A long occupation, and days that keep a system running, suggest a high capacity for follow-through. The risk at this age is using that gift only to maintain. The gift itself is an asset in every category above."
          : "You have enough discipline in the record to finish a twenty-one-day experiment. The report trusts that more than it trusts enthusiasm.",
    },
    {
      trait: "Extraversion",
      reading: people
        ? "Energy lasts with people, at least for a real stretch of time. Roles that require constant solitude will look peaceful and feel wrong."
        : "Solitude is where the work gets finished. Treat invitations that require you to be “on” every day as a cost, not a bonus.",
    },
    {
      trait: "Agreeableness",
      reading: motives.includes("caring") || needs.contribution === "hungry"
        ? "Care and contribution are awake. Pair that with your boundaries: warmth that cannot refuse a bad promise becomes a tool other people use."
        : "Your answers are discerning about what you will not carry. That protects you. It also means a next should not depend on unlimited availability.",
    },
    {
      trait: "Steadiness",
      reading: floor
        ? "The nervous system in these answers wants a floor. Call this circumstance as much as temperament. Any offer that mocks the need for a floor is not brave. It is careless with you."
        : str(answers, "rebuild") === "yes"
          ? "You have already rebuilt after a disappointment other people could see. That is evidence of recovery, and it is not a reason to seek another fall."
          : "Nothing in the answers says you need chaos to feel alive. You can choose a next that is alive and still insured.",
    },
  ];
}

function outcomeFor(answers: Answers, paths: ReportPath[], held: ReportPath | null, firmnessName: ReportModel["firmness"]): Outcome {
  let likelihood = 46;
  const thought: string[] = [
    "This is not a prediction and not a grade. It is a reading of the conditions you described, starting at 46 because a long working life is already evidence, and then moving only when an answer gave a reason.",
  ];
  const shift = (amount: number, because: string) => {
    likelihood += amount;
    const sign = amount > 0 ? `+${amount}` : `${amount}`;
    thought.push(`${because} (${sign}).`);
  };

  const mastery = str(answers, "mastery");
  if (rich(mastery, 50)) shift(8, "You named a mastery in enough detail that another person could recognize it");
  else shift(-4, "The mastery is still thin, so a next that depends on it is harder to trust");

  const efficacy = Number(str(answers, "efficacy")) || 0;
  if (efficacy >= 5) shift(8, "You trust yourself to learn something hard and new");
  else if (efficacy >= 4) shift(6, "You have learned hard new things before, and you marked that belief clearly");
  else if (efficacy === 3) shift(3, "You are unsure, but not closed, about learning something new");
  else if (efficacy > 0) shift(-6, "You doubt you could get good at something brand new, so a leap before a small proof would be unkind");

  const guidance = str(answers, "guidance");
  if (guidance === "often") shift(5, "People already come to you for judgment");
  else if (guidance === "sometimes") shift(2, "People sometimes come to you for judgment");
  else if (guidance === "rarely") shift(-3, "Other people do not yet treat your judgment as something they seek");

  if (str(answers, "rebuild") === "yes") shift(5, "You have already rebuilt after a setback other people could see");
  else if (str(answers, "rebuild") === "middle") shift(-4, "You are still inside a disappointment, so the timing for a bet is poor");

  const motiveCount = arr(answers, "motives").length;
  if (motiveCount >= 3) shift(4, "More than one thing still lights you up, which gives a next somewhere real to stand");
  else if (motiveCount >= 1) shift(2, "At least one live motive is still awake");
  else shift(-4, "Nothing on the motive list got a real yes");

  if (rich(str(answers, "flow"), 80)) shift(3, "You can still picture an hour you lost track of time");
  if (rich(str(answers, "who"), 50)) shift(3, "You named someone who is better when you are at your best");
  if (str(answers, "pull") === "yes") shift(2, "Something has already tugged at you in the past year");

  if (firmnessName === "Firm") shift(6, "The writing was specific enough to hold a firm reading");
  else if (firmnessName === "Usable") shift(3, "There is enough writing to see a pattern, with a few thin places");
  else shift(-6, "Most answers were selections, so the reading stays a sketch");

  if (witnessEarned(answers)) shift(4, "You earned the full set of writing seals, which means the reading had particulars to use");

  const best = str(answers, "best");
  if (best === "yes") shift(3, "The long work mostly got the best of you, so the gift is available to reuse");
  else if (best === "no") shift(-2, "You were good at the work and somewhere else the whole time, so copying that life forward would miss you");

  const money = str(answers, "money");
  if (money === "urgent") shift(-12, "Reliable income has to arrive soon, which removes any slow or swinging start");
  else if (money === "handled" || money === "both") shift(3, "Money is not the emergency, so you can choose for fit rather than panic");

  const variable = str(answers, "variable");
  if (variable === "swing") shift(2, "You can live with income that rises and falls if the work is honest");
  else if (variable === "sleep") shift(-8, "A swinging month would cost you sleep, and that limit is respected here");

  if (str(answers, "time") === "few") shift(-3, "A next chapter would have only a few hours, so the ambition has to shrink to fit");
  if (str(answers, "maintenance") === "yes") shift(-3, "Most days feel like upkeep, which is a real drag on a new beginning");
  if (str(answers, "energy") === "people" || str(answers, "energy") === "mixed") {
    shift(2, "Your energy lasts with people for a real stretch of time");
  }

  const top = paths[0];
  if (top) shift(3, `A direction already has weight: ${top.title}`);
  if (held) shift(-2, "A conversation-based practice appeared and is being held, because the conditions say it should wait");

  likelihood = Math.max(22, Math.min(88, likelihood));
  const band =
    likelihood >= 75 ? "Strong conditions" : likelihood >= 60 ? "Promising, if the threats are honored" : likelihood >= 45 ? "Possible, and not yet proven" : "Too early to bet the household";
  thought.push(`The reading settles at ${likelihood} out of 100: ${band}. A higher number would require evidence you do not owe this page yet — a buyer, a published piece, or twenty-one honest days.`);

  const strengths: OutcomePoint[] = [];
  if (rich(mastery, 40)) strengths.push({ heading: "A named craft", text: `You can say what you are good at without a job title: “${clip(mastery, 220)}”` });
  if (motiveCount > 0) strengths.push({ heading: "What still lights you up", text: `The live motives are ${motivePhrase(answers) || "still quiet"}. A next that ignores them will feel competent and wrong.` });
  if (guidance === "often" || guidance === "sometimes") {
    strengths.push({ heading: "Judgment people already borrow", text: guidance === "often" ? "People come to you for your judgment, not only for a favor. That is a strength time increases." : "People sometimes seek your judgment. That is enough to offer one specific hour, not a new identity." });
  }
  if (str(answers, "rebuild") === "yes") strengths.push({ heading: "You have come through something", text: "You rebuilt after a setback other people could see. Recovery is evidence. It is not a reason to seek another fall." });
  if (rich(str(answers, "who"), 40)) strengths.push({ heading: "Someone already benefits", text: `You named who is better when you are at your best: “${clip(str(answers, "who"), 180)}”` });
  if (strengths.length < 3) strengths.push({ heading: "A life already built", text: "The years themselves are a strength. You are not starting from empty. You are choosing what the next years are for." });

  const weaknesses: OutcomePoint[] = [];
  if (str(answers, "maintenance") === "yes" || str(answers, "maintenance") === "partly") {
    weaknesses.push({ heading: "Days that mostly maintain", text: str(answers, "maintenance") === "yes" ? "Most days feel like upkeep. A plan made only of upkeep will not become a next chapter." : "Some of the days are upkeep. The next needs one hour that is not maintenance, or it will stay a wish." });
  }
  if (best === "no" || best === "unsure" || best === "pieces") {
    weaknesses.push({
      heading: "The old work was not the whole of you",
      text: best === "pieces" ? "It got the best of you only in pieces. The next should enlarge those pieces, not repeat the rooms where you were somewhere else." : "The long occupation and the person are not the same thing. Copying the title forward would miss the point.",
    });
  }
  if (efficacy > 0 && efficacy <= 2) weaknesses.push({ heading: "Belief is the narrow gate", text: "You doubt you could get good at something new. Start smaller than the doubt. Twenty hours with a teacher will tell you more than a mood will." });
  if (money === "urgent") weaknesses.push({ heading: "The household cannot wait", text: "Reliable income has to arrive soon. Any category that starts quiet is a companion to a paycheck, not a replacement for one." });
  if (firmnessName === "Provisional") weaknesses.push({ heading: "The writing is still a sketch", text: "Selections can point. They cannot carry a decision. A few more specific sentences would make this reading kinder and more useful." });
  if (weaknesses.length < 3) weaknesses.push({ heading: "The want is clearer than the proof", text: "Nothing here is a finished offer, a buyer, or a published piece. The weakness is not character. It is that the next has not been tried on a Tuesday yet." });

  const opportunities: OutcomePoint[] = paths.slice(0, 3).map((path) => ({
    heading: path.title,
    text: `${path.dek} ${path.experiment}`,
  }));
  if (str(answers, "pull") === "yes") {
    opportunities.push({ heading: "A tug you have not given a chance", text: "Something in the past year already pulled at you. It deserves a small try. It does not require you to resign from your life." });
  }

  const threats: OutcomePoint[] = [];
  if (held) {
    threats.push({ heading: "A flattering offer that should wait", text: "A practice built on conversation showed up, and the conditions say it should wait. Keep the tests: what the customer receives if nobody is recruited, what an ordinary person earns in a dull quarter, and whether you would explain the money at your own table." });
  }
  if (variable === "sleep") threats.push({ heading: "Uneven income", text: "A month that rises and falls would cost you sleep. Treat any offer that mocks that need as careless with you." });
  if (money === "urgent") threats.push({ heading: "Urgency makes a bad contract", text: "Fear is a poor contracting partner. Delay any variable-income story while the household is frightened." });
  if (arr(answers, "anti").includes("promise")) threats.push({ heading: "A promise you would not make at home", text: "You will not sell a promise you would not make to your own family. Many flattering offers fail that test. Let them fail it." });
  if (arr(answers, "anti").includes("health")) threats.push({ heading: "A next that spends your health", text: "Health is one of your boundaries. Judge the bad week, not the good one." });
  if (str(answers, "energy") === "alone") threats.push({ heading: "A life of constant contact", text: "Your energy lasts alone. A role that requires you to be on every day will look exciting and feel wrong." });
  if (threats.length < 3) threats.push({ heading: "Betting the household before the evidence", text: "The threat is leaving the old work, or paying to enter a new one, before a stranger has asked you to continue. Twenty-one days of proof comes before a resignation." });

  return {
    likelihood,
    band,
    summary: `${band}. ${likelihood} is a reading of fit and conditions, not a promise that a particular offer will pay, and not a verdict on you.`,
    thought,
    strengths: strengths.slice(0, 4),
    weaknesses: weaknesses.slice(0, 4),
    opportunities: opportunities.slice(0, 4),
    threats: threats.slice(0, 4),
  };
}

export function buildReport(answers: Answers, date = new Date()): ReportModel {
  const scores = scorePaths(answers);
  const hold = conversationHold(answers);
  const ranked = (Object.keys(scores) as PathId[])
    .map((id) => ({ id, score: scores[id] }))
    .sort((a, b) => b.score - a.score);
  const visibleRanked = ranked.filter((item) => item.id !== "conversation" || !hold.held);
  let chosen = visibleRanked.filter((item) => item.score >= 4).slice(0, 4);
  if (chosen.length < 2) chosen = visibleRanked.slice(0, 2);
  const top = chosen[0]?.score ?? 0;
  const paths: ReportPath[] = chosen.map((item) => {
    const copy = PATH_COPY[item.id];
    const primary = item.score >= top - 1 && item.score > 0;
    return {
      id: item.id,
      title: copy.title,
      dek: copy.dek,
      weight: primary ? "Primary" : "Present",
      why: whyFor(item.id, answers),
      record: copy.record,
      scrutiny: copy.scrutiny,
      experiment: copy.experiment,
    };
  });
  const heldScore = scores.conversation;
  const held =
    hold.held && heldScore >= 5
      ? {
          id: "conversation" as const,
          title: PATH_COPY.conversation.title,
          dek: PATH_COPY.conversation.dek,
          weight: "Present" as const,
          why: whyFor("conversation", answers),
          record: PATH_COPY.conversation.record,
          scrutiny: PATH_COPY.conversation.scrutiny,
          experiment: PATH_COPY.conversation.experiment,
        }
      : null;
  const reading = firmness(answers);
  const lensPack = lensesFor(answers, paths);
  const strategyPack = strategiesFor(answers, paths);
  const seals: SealState[] = CHAPTERS.map((chapter) => ({
    id: chapter.id,
    name: chapter.badge,
    earned: evaluateBadge(chapter.id, answers),
    line: evaluateBadge(chapter.id, answers) ? chapter.earned : chapter.withheld,
  }));
  return {
    name: str(answers, "name") || "Friend",
    dateLabel: date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    firmness: reading.firmness,
    firmnessNote: reading.firmnessNote,
    paragraphs: narrative(answers),
    movedBy: str(answers, "movedby"),
    paths,
    portfolio: paths.filter((path) => path.weight === "Primary").length > 1,
    heldReasons: held ? hold.reasons : [],
    held,
    temperament: temperament(answers),
    lenses: lensPack.lenses,
    also: lensPack.also,
    strategies: strategyPack.strategies,
    strategyAlso: strategyPack.strategyAlso,
    seals,
    witness: witnessEarned(answers),
    efficacy: Number(str(answers, "efficacy")) || 0,
    outcome: outcomeFor(answers, paths, held, reading.firmness),
  };
}

export type Fit = "strong" | "possible" | "hold" | "none";

export interface HostBrief {
  fit: Fit;
  fitLabel: string;
  posture: string;
  reasons: string[];
  cautions: string[];
  opener: string;
  scores: { id: PathId; title: string; score: number }[];
}

export function buildBrief(answers: Answers): HostBrief {
  const scores = scorePaths(answers);
  const reasons: string[] = [];
  const cautions: string[] = [];
  const energy = str(answers, "energy");
  const money = str(answers, "money");
  const variable = str(answers, "variable");
  const guidance = str(answers, "guidance");
  const rebuild = str(answers, "rebuild");
  const willing = str(answers, "willing");
  const anti = arr(answers, "anti");
  const motives = arr(answers, "motives");
  const needs = needsOf(answers);

  if (energy === "people" || energy === "mixed") reasons.push("Energy lasts with people.");
  if (energy === "alone") cautions.push("Energy is solitary. A people-centered practice is a mismatch.");
  if (guidance === "often") reasons.push("Other people already seek their judgment.");
  if (guidance === "sometimes") reasons.push("People sometimes seek their judgment.");
  if (guidance === "rarely") cautions.push("They are not someone others already consult.");
  if (rebuild === "yes") reasons.push("They have rebuilt after a disappointment others could see.");
  if (rebuild === "middle") cautions.push("They are still inside a disappointment. Timing is poor.");
  if (variable === "swing") reasons.push("They can tolerate a swinging month if the work is honest.");
  if (variable === "floor") reasons.push("They could tolerate a swing only if a floor exists. Do not describe the upside first.");
  if (variable === "sleep") cautions.push("Variable income would cost them sleep.");
  if (motives.includes("teaching") || motives.includes("gathering")) {
    reasons.push("Teaching or gathering people is already a yes in the body.");
  }
  if (needs.contribution === "hungry") reasons.push("Contribution is hungry. Generativity is awake.");
  if (needs.growth === "hungry") reasons.push("Growth is hungry.");
  if (anti.includes("promise")) {
    cautions.push("They refuse to sell a promise they would not make to their family. Do not bring them anything that requires that.");
  }
  if (anti.includes("pretend")) cautions.push("They will not pretend to be warmer, louder, or younger.");
  if (anti.includes("carry")) cautions.push("They will not carry people who have not chosen to be carried.");
  if (money === "urgent") cautions.push("They need reliable income soon. A slow or variable start would misuse their trust.");
  if (willing === "yes") reasons.push("They agreed you may invite them to look at the report together.");
  if (willing !== "yes") cautions.push("They did not ask for a conversation.");

  const blocked = money === "urgent" || anti.includes("promise") || energy === "alone" || variable === "sleep";
  const signalCount = reasons.filter((reason) => !reason.startsWith("They agreed")).length;
  const peopleFit = energy === "people" || energy === "mixed";
  const incomeFit = variable === "swing" || variable === "floor";
  let fit: Fit = "none";
  if (blocked && (scores.conversation >= 6 || signalCount >= 3)) fit = "hold";
  else if (!blocked && signalCount >= 4 && guidance !== "rarely" && peopleFit && incomeFit && money !== "urgent") {
    fit = willing === "yes" ? "strong" : "possible";
  } else if (!blocked && scores.conversation >= 8 && signalCount >= 3) fit = "possible";
  if (fit === "hold" && signalCount < 2 && scores.conversation < 6) fit = "none";

  const name = str(answers, "name") || "Friend";
  const clipLine = clip(str(answers, "movedby") || str(answers, "flow") || str(answers, "unspoken"), 140);
  const labels: Record<Fit, string> = {
    strong: "Worth an invitation",
    possible: "Read their words first",
    hold: "Do not approach",
    none: "No outreach of this kind",
  };
  const postures: Record<Fit, string> = {
    strong:
      "The pattern fits independent work that runs on trust, teaching, and conversation, with a real tolerance for uneven income. Offer an hour on the report. Do not open with an opportunity.",
    possible:
      "Some of the pattern is here. Read what they actually wrote. If you write at all, write about their words. One note, no sequence of follow-ups.",
    hold:
      "They may look outgoing and capable. The conditions say a variable, people-driven offer would be a poor use of their trust. Do not invite them into one.",
    none: "Serve the report they already have. Their next is in the categories, not in a private meeting about your work.",
  };
  let opener = "No outreach about independent, people-centered work.";
  if (willing !== "yes") {
    opener = `${name} did not ask for a conversation. If you already know them, thanks for the seriousness of the answers is the limit. No meeting. No next step.`;
  } else if (fit === "hold") {
    opener = `${name} — thank you for walking the inquiry. I read it. This is not the moment for a meeting about independent work; your own answers say the household needs a floor first. If you want a second mind later, you can ask. I will not bring it up.`;
  } else if (fit === "strong" || fit === "possible") {
    opener = `${name} — I read what you wrote. The line that stayed with me was “${clipLine || "the care you took with the answers"}.” I do not have a plan for you. I do have an hour, if you want a second mind on the report, including the parts about work that depends on trust and conversation. If that is not useful, keep the document. It was written for you.`;
  }
  return {
    fit,
    fitLabel: labels[fit],
    posture: postures[fit],
    reasons,
    cautions,
    opener,
    scores: (Object.keys(scores) as PathId[])
      .map((id) => ({ id, title: PATH_COPY[id].title, score: scores[id] }))
      .sort((a, b) => b.score - a.score),
  };
}

export const SOURCES = [
  "U.S. Bureau of Labor Statistics, Employment Projections news release, August 28, 2025, covering 2024–34. Healthcare support occupations +12.4%; healthcare practitioners and technical occupations +7.2%; demand tied to an aging population.",
  "U.S. Bureau of Labor Statistics, Employment Projections 2024–34, selected occupations, with May 2024 mean wages: general and operations managers +164,000 (+4.4%), $133,120; medical and health services managers +142,900 (+23.2%), $137,730; management analysts +94,500 (+8.8%), $114,710; nurse practitioners +128,400 (+40.1%), $132,000; electricians +77,400 (+9.5%), $69,630.",
  "U.S. Bureau of Labor Statistics, Employment Projections, civilian labor force participation: ages 55–64 projected 66.6% (2025) and 69.5% (2035); ages 65–74 projected 26.7% (2025) and 29.1% (2035); ages 55 and older projected 38.1% (2025).",
  "U.S. Bureau of Labor Statistics, Current Population Survey, labor force participation rate, 55 years and over. The broad rate moved around 38% through 2024 and 2025.",
  "SHRM, “Older People in the U.S. Labor Force,” analysis of the BLS Current Population Survey, May 2024–April 2025 averages: 23.4% of employed workers ages 65 and older were self-employed, compared with 9.4% of employed workers ages 16 to 64.",
  "Center for Retirement Research at Boston College, unretirement estimates from the Current Population Survey: near 3% before the pandemic, about 1.9% in the more recent reading.",
  "Federal Reserve Bank of San Francisco, Economic Letter, March 2024: a participation shortfall on the order of two million workers ages 55 and older, concentrated among people without a college degree.",
  "Erikson, E. H. (1950). Childhood and Society. Later synthesis in The Life Cycle Completed (1982), with Joan Erikson’s hand in the later editions.",
  "Bandura, A. (1977). Self-efficacy: Toward a unifying theory of behavioral change. Psychological Review, 84(2). Bandura, A. (1997). Self-Efficacy: The Exercise of Control.",
  "Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. American Psychologist, 55(1).",
  "Costa, P. T., & McCrae, R. R. The Five-Factor Model. This inquiry borrows the vocabulary only. It does not administer a normed personality inventory.",
  "Csikszentmihalyi, M. (1990). Flow: The Psychology of Optimal Experience.",
  "Hill, P. L., & Turiano, N. A. (2014). Purpose in life as a predictor of mortality across adulthood. Psychological Science.",
  "Frankl, V. E. Man’s Search for Meaning. Jung, C. G. “The Stages of Life.” Nightingale, E. (1956). The Strangest Secret. Freud on sublimation, including Civilization and Its Discontents. Maslow’s later writing on self-transcendence. Robbins’ six needs as a coaching map. Branson’s practitioner standard that a venture should leave someone better off.",
  "Strategy of a next chapter: Drucker, “Managing Oneself.” Handy, The Second Curve. Brooks, From Strength to Strength (2022). Ibarra, Working Identity (2003). Bridges, Transitions. Leider, The Power of Purpose. Goldsmith, What Got You Here Won’t Get You There (2007). Clear, Atomic Habits (2018). Maxwell on influence. Covey, The 7 Habits of Highly Effective People (1989). Rohn on working as hard on yourself as on the job. Conley, Wisdom at Work (2018). Freedman on encore careers. Burnett and Evans, Designing Your Life (2016).",
];

export const GENERAL_SCRUTINY = [
  "What does a customer actually receive?",
  "Who gets paid, when, and for which action? Write it in one sentence a tired person could follow.",
  "What do ordinary participants earn in a dull quarter? If nobody will say, that is the answer.",
  "What must be true of your week — hours, travel, reputation, health — for this to work?",
  "What is the floor if it fails, and can the household bear that floor without panic?",
  "Would you hand this to someone you love without first giving a speech?",
  "Does it use the mastery you named, or only your network and your hope?",
];

const baseNeeds = {
  certainty: "fed",
  variety: "quiet",
  significance: "hungry",
  connection: "quiet",
  growth: "hungry",
  contribution: "hungry",
} as Record<string, NeedState>;

export const sampleReader: Answers = {
  name: "A sample reader",
  season: "55",
  years: "21",
  stillin: "no",
  best: "pieces",
  work: "I ran the back of a regional hospital. Schedules, tempers, the accreditation visit, the night something went wrong and everyone looked at me. The title was operations. The work was keeping frightened people useful to each other.",
  motives: ["teaching", "solving", "gathering"],
  pull: "yes",
  flow: "Last month I stayed late rewriting a training sheet for new charge nurses, the way I wished someone had done for me in 1998. I looked up and the cleaning crew was already in the hall. Nobody had asked me to do it.",
  subject: "How a team behaves when it is tired and still has to be kind. I can talk about that past the point of politeness, and I have to stop myself at dinner parties.",
  buried: "I wanted to teach the craft of running a hard room — not as a consultant with a rented framework, as a person who had actually held the pager. I stopped mentioning it the year my mother got sick and the mentioning felt like a luxury.",
  covered: ["duty", "time"],
  know: "month",
  seasonwrite: "I would sit with two supervisors a week and make them braver and more precise. I would also learn to cook one meal properly and stop apologizing for wanting both.",
  horizon: "hand",
  who: "The night-shift charge nurses at the last hospital, especially Denise, who still calls me when a schedule is about to hurt someone.",
  maintenance: "partly",
  efficacy: "4",
  mastery: "I can walk into a unit that is behind, angry, and short-staffed, and have a true plan in twenty minutes without humiliating anyone. Competent people still find that harder than the textbooks imply.",
  mind: "It goes to rooms I left behind, and to a class I have not designed. Sometimes it goes to the coast in October, which is not a career, and I am finished apologizing for that appearing on the list.",
  needs: { ...baseNeeds },
  energy: "mixed",
  money: "slow",
  time: "day",
  rebuild: "yes",
  guidance: "often",
  variable: "floor",
  anti: ["pretend", "promise", "health"],
  unspoken: "I am not finished being useful, and I do not want the next useful thing to cost me the people I stayed for.",
  movedby: "the moment a younger person realizes they can handle the room.",
  willing: "no",
  email: "",
};

export const sampleInvite: Answers = {
  ...sampleReader,
  name: "Practice entry",
  energy: "people",
  money: "slow",
  variable: "swing",
  anti: ["health"],
  willing: "yes",
  email: "practice@example.com",
  unspoken: "I want work that uses my judgment and my pleasure in explaining things, and I can live with a quiet first season if the work is honest.",
};

export function assertSamples() {
  for (const id of DEPTH_BADGES) {
    if (!evaluateBadge(id, sampleReader)) throw new Error(`Sample missed the ${id} seal`);
  }
  if (!witnessEarned(sampleReader)) throw new Error("Sample missed Witness");
  const report = buildReport(sampleReader);
  if (!report.held) throw new Error("Sample should hold the conversation path");
  if (!report.paths.some((path) => path.id === "encore" || path.id === "civic")) {
    throw new Error("Sample should surface encore or civic");
  }
  if (report.outcome.likelihood < 22 || report.outcome.likelihood > 88) throw new Error("Likelihood out of range");
  if (report.outcome.strengths.length < 3 || report.outcome.weaknesses.length < 3) throw new Error("SWOT is thin");
  if (report.outcome.opportunities.length < 1 || report.outcome.threats.length < 1) throw new Error("SWOT missing a side");
  if (report.outcome.thought.length < 4) throw new Error("Thought process is thin");
  const invite = buildBrief(sampleInvite);
  if (invite.fit !== "strong") throw new Error(`Practice entry fit was ${invite.fit}`);
  const held = buildBrief(sampleReader);
  if (held.fit !== "hold") throw new Error(`Sample reader fit was ${held.fit}`);
}
