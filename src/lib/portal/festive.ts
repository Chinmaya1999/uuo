/** Animated announcement themes. Keys are stored with the announcement; "" means a plain notice. */
export interface FestiveTheme { key: string; label: string; hint: string; greeting: string; bg: string; padBottom?: boolean }

export const FESTIVE_THEMES: FestiveTheme[] = [
  { key: "new-year", label: "New Year", hint: "Fireworks over a midnight sky", greeting: "Happy New Year!", bg: "linear-gradient(135deg,#0b1030,#2a1157 55%,#5b1a6e)" },
  { key: "christmas", label: "Christmas", hint: "Snowfall, twinkling lights and a tree", greeting: "Merry Christmas!", bg: "linear-gradient(135deg,#06222b,#0d4a3a 55%,#7a1420)" },
  { key: "diwali", label: "Diwali", hint: "Glowing diyas, sparks and fireworks", greeting: "Happy Diwali!", bg: "linear-gradient(135deg,#1a0820,#5a1212 55%,#c25a0a)", padBottom: true },
  { key: "holi", label: "Holi", hint: "Bursts of coloured gulal", greeting: "Happy Holi!", bg: "linear-gradient(135deg,#1b1038,#3b1050 60%,#0f3b52)" },
  { key: "eid", label: "Eid", hint: "Crescent moon, stars and swaying lanterns", greeting: "Eid Mubarak!", bg: "linear-gradient(135deg,#041a2e,#0a3a4a 55%,#0f5a4a)" },
  { key: "tricolour", label: "Republic / Independence Day", hint: "Tricolour ribbons and a turning Ashoka Chakra", greeting: "Jai Hind!", bg: "linear-gradient(135deg,#0a1a4a,#10286e 60%,#0c3a2a)", padBottom: true },
  { key: "festival", label: "Indian festival", hint: "Marigold petals and a turning rangoli (Pongal, Onam, Navratri, Ganesh Chaturthi, Raksha Bandhan, Dussehra…)", greeting: "Festival greetings!", bg: "linear-gradient(135deg,#3a0d0d,#8a2a05 55%,#d9791a)" },
  { key: "celebration", label: "Celebration", hint: "Confetti cannons and balloons (birthdays, awards, milestones)", greeting: "Congratulations!", bg: "linear-gradient(135deg,#2a1060,#6b1d87 55%,#c2306b)", padBottom: false },
];

export const themeByKey = (k?: string) => FESTIVE_THEMES.find((t) => t.key === k);
