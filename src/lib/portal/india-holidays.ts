/**
 * Indian national / central-government gazetted holidays, shown to employees as a reference list and used by the
 * admin "add Indian holidays" shortcut.
 *
 * 2027: Annexure-I of DoPT O.M. F.No. 12/2/2023-JCA dated 16.07.2026 (Central Government offices, Delhi/New Delhi),
 * transcribed from a mirror of that order. Festival dates that follow the moon can move by a day: check the official order.
 * Other years: only the fixed-date national holidays are known here, so add festival dates by hand until a list is added.
 */
export interface IndiaHoliday { date: string; name: string; national: boolean }

const GAZETTED: Record<string, [string, string][]> = {
  "2027": [
    ["01-26", "Republic Day"], ["03-10", "Id-ul-Fitr"], ["03-23", "Holi"], ["03-26", "Good Friday"], ["04-15", "Ram Navami"],
    ["04-19", "Mahavir Jayanti"], ["05-17", "Id-ul-Zuha (Bakrid)"], ["05-20", "Budha Purnima"], ["06-16", "Muharram"],
    ["08-15", "Independence Day / Milad-un-Nabi"], ["08-25", "Janmashtami (Vaishnav)"], ["10-02", "Mahatma Gandhi’s Birthday"],
    ["10-09", "Dussehra (Vijaya Dashmi)"], ["10-29", "Diwali (Deepavali)"], ["11-14", "Guru Nanak’s Birthday"], ["12-25", "Christmas Day"],
  ],
};
const NATIONAL = new Set(["01-26", "08-15", "10-02"]);
const FIXED: [string, string][] = [["01-26", "Republic Day"], ["08-15", "Independence Day"], ["10-02", "Mahatma Gandhi’s Birthday"], ["12-25", "Christmas Day"]];

export function indiaHolidays(year: string): { list: IndiaHoliday[]; complete: boolean } {
  const known = GAZETTED[year];
  return {
    complete: Boolean(known),
    list: (known ?? FIXED).map(([md, name]) => ({ date: `${year}-${md}`, name, national: NATIONAL.has(md) })),
  };
}
