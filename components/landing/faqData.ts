import { LANGUAGE_VERSIONS, professions, tech } from "@/constants";
import { GUEST_FREE_CHALLENGE_COUNT, GUEST_FREE_QUESTION_COUNT } from "@/lib/access/freeTier";

const LANGUAGE_LABELS: Record<string, string> = {
  javascript: "JavaScript",
  typescript: "TypeScript",
  python: "Python",
  java: "Java",
  csharp: "C#",
  php: "PHP",
};

function list(items: string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

const topics = list(tech.map((t) => t.title));
const runLanguages = list(Object.keys(LANGUAGE_VERSIONS).map((k) => LANGUAGE_LABELS[k] ?? k));
const liveRoles = list(professions.filter((p) => p.launched).map((p) => p.title));
const upcomingRoles = list(
  professions
    .filter((p) => !p.launched)
    .slice(0, 3)
    .map((p) => p.title)
);

/**
 * Answers reflect current app behavior (lib/access/freeTier.ts):
 * - guests: up to GUEST_FREE_QUESTION_COUNT answers per topic, taken from the
 *   beginner-first order (so easy / junior questions), plus the first
 *   GUEST_FREE_CHALLENGE_COUNT coding challenges
 * - role availability: the static `launched` flags in constants/roleCategories.ts
 * - free account: full question library + all challenges + 5 AI credits
 * - AI interview / job prep: 5 credits per session
 */
export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "Is DevVlt free to use?",
    a: "Yes. The interview question library and all coding challenges are free with a free account. AI-powered features — mock interviews and the job prep planner — run on credits, and paid plans or credit packs are available if you need more.",
  },
  {
    q: "Can I practice interview questions without signing up?",
    a: `Yes. Without an account you can read up to ${GUEST_FREE_QUESTION_COUNT} answers in each topic, starting with the beginner-level questions, and open the first ${GUEST_FREE_CHALLENGE_COUNT} coding challenges. Creating a free account unlocks every answer and challenge.`,
  },
  {
    q: "Which programming languages and technologies are supported?",
    a: `Interview questions currently cover ${topics}. In the coding challenge editor you can write and run solutions in ${runLanguages}.`,
  },
  {
    q: "Can I prepare for frontend and backend interviews?",
    a: `Yes. Role-based question sets are available today for ${liveRoles}. More roles, including ${upcomingRoles}, are coming soon. You can also practice by technology, such as JavaScript and React for frontend or Node.js and Java for backend.`,
  },
  {
    q: "How does the AI mock interview work?",
    a: "Choose a technical or behavioral interview (with an optional pressure mode). The AI asks questions, follows up based on your answers, evaluates each response, and finishes with a performance report highlighting strengths and areas to improve. It requires a free account.",
  },
  {
    q: "What is included in the free plan?",
    a: "A free account gives you full access to the interview question library and all coding challenges, plus 5 AI credits — enough for one AI mock interview or one AI job prep plan. See the pricing page for current plan details.",
  },
  {
    q: "Do AI features require credits?",
    a: "Yes. Each AI mock interview session and each AI job prep plan uses 5 credits. You can get more credits with a paid plan or a one-time credit pack on the pricing page.",
  },
];
