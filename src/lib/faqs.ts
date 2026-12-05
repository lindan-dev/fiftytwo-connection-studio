// Single source for the FAQ: the on-page FAQ section and the FAQPage
// structured data injected into index.html (see vite.config.ts) both read
// this list, so the two can never drift apart. Keep this file free of
// imports - vite.config.ts loads it at build time.
export interface FaqItem {
  question: string;
  answer: string;
  // When set, the on-page answer ends with a link to the optional support page.
  supportLink?: boolean;
}

export const faqs: FaqItem[] = [
  {
    question: "Is this about sex?",
    answer:
      "It's about connection. But yes, that too. We believe intimacy is a crucial part of a healthy relationship, and that includes physical connection. The app helps you make time for it without being weird about it.",
  },
  {
    question: "Why 52?",
    answer:
      "Because there are 52 weeks in a year — and research suggests that connecting about once a week is enough to keep couples happy and close. More can be great, but it doesn't make you happier. fiftytwoormore is built around that simple rhythm: a gentle reminder to show up for each other once a week. If you manage that, you're already doing better than most.",
  },
  {
    question: "Who can see our data?",
    answer:
      "Only you and your partner. We don't track your data, sell it, or share it with anyone. Your streak is yours. Period.",
  },
  {
    question: "Do we need to use it every week?",
    answer:
      "Only if you want to keep your streak 😉 Life happens. The goal is consistency, not perfection. Use it as often as works for you.",
  },
  {
    question: "How much does it cost?",
    answer:
      "The beta is completely free. We'll figure out pricing later, but it'll always be reasonable. We're building this for couples, not investors.",
  },
  {
    question: "Can I support the project?",
    answer: "Thank you, that means a lot. Supporting us is entirely optional, and you can do it",
    supportLink: true,
  },
  {
    question: "What if my partner isn't into apps?",
    answer:
      "This one's built for existing couples, not for finding your other half. If that's still on your to-do list, we hear Tinder and Hinge are doing great business 😉 Come back once you've got your person - we'll be here.",
  },
  {
    question: "Can we customize our goals?",
    answer:
      "Eventually, yes! For the beta, we're starting with the 52-week challenge (once a week), but we're planning to add custom frequencies based on your feedback.",
  },
];
