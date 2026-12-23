/** Works out a daily streak from the public contribution calendar on a GitHub profile. */
export type StreakDay = { date: string; active: boolean };
export type Streak = { current: number; longest: number; week: StreakDay[] };

const dayMs = 86_400_000;

/** Each day in GitHub's calendar is a <td> with a date and a level, where level 0 means no contributions. */
export function parseCalendar(html: string): StreakDay[] {
  const days: StreakDay[] = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*>/g)) {
    const date = cell.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const level = cell.match(/\bdata-level="(\d)"/)?.[1];
    if (date && level) days.push({ date, active: level !== "0" });
  }
  // GitHub lists the days by weekday, not in date order.
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

/** Expects days in date order, ending today. */
export function countStreak(days: StreakDay[]): Streak {
  let run = 0;
  let longest = 0;
  let beforeToday = 0;
  days.forEach((day, index) => {
    if (index === days.length - 1) beforeToday = run;
    const followsPrevious = index > 0 && Date.parse(day.date) - Date.parse(days[index - 1].date) === dayMs;
    run = day.active ? (followsPrevious ? run + 1 : 1) : 0;
    longest = Math.max(longest, run);
  });
  // Today is not over, so an empty today does not break the streak yet.
  return { current: run || beforeToday, longest, week: days.slice(-7) };
}
