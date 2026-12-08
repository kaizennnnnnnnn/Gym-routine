export type Mascot = 'kitten' | 'bunny';

export const mascots = {
  kitten: {
    title: 'Dookies Gym',
    animal: 'An orange pixel kitten',
    banner: '/images/kitten-gym.webp',
    caption: 'Kitten illustration',
  },
  bunny: {
    title: 'Tooters Gym',
    animal: 'A cream pixel bunny',
    banner: '/images/bunny-gym.webp',
    caption: 'Bunny illustration',
  },
} satisfies Record<Mascot, { title: string; animal: string; banner: string; caption: string }>;

const firstKittenDay = Date.UTC(2026, 11, 7);
const millisecondsPerDay = 86_400_000;

export function mascotForDate(date: Date): Mascot {
  // Use the local calendar date with UTC arithmetic so daylight-saving changes do not affect alternation.
  const calendarDay = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const daysSinceFirstKittenDay = (calendarDay - firstKittenDay) / millisecondsPerDay;
  return daysSinceFirstKittenDay % 2 === 0 ? 'kitten' : 'bunny';
}
