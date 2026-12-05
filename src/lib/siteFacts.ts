// Facts only the owner can supply. Sections that depend on them stay hidden
// until the values are filled in, so nothing invented ever reaches the page.
export const founder = {
  firstName: "",
  story: "",
  photoUrl: "",
  profileUrl: "", // personal LinkedIn or X profile
};

// Real number of couples using the app; null hides the counter.
export const couplesCount: number | null = null;
