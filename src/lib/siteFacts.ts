// Facts only the owner can supply. Keep this file free of imports -
// vite.config.ts loads it at build time.
// Facts only the owner can supply. Sections that depend on them stay hidden
// until the values are filled in, so nothing invented ever reaches the page.
export const founder = {
  // First name(s) as they should be signed, e.g. "Daniel and Lina".
  names: "Daniel and Lina",
  story:
    "We started tracking mostly for fun. Then we realized it helped us keep the momentum, it made us talk, and it took away the insecurity about the topic in our relationship. All in all, we have more fun and we have more sex.",
  photoUrl: "",
  profileUrl: "", // personal LinkedIn or X profile
};

// Real number of couples using the app; null hides the counter.
export const couplesCount: number | null = null;

export const company = {
  legalName: "Lindan AB",
  email: "fiftytwoormore@lindaninc.com",
  basedIn: "Gothenburg, Sweden", // the About page leaves it out while empty
  since: "2025", // the About page leaves it out while empty
  // Public company profiles (X, Instagram, LinkedIn...). Listed as "sameAs"
  // in the organization's structured data when filled in.
  profiles: ["https://www.instagram.com/fiftytwoormore/"] as string[],
};
