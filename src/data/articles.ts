import sledDeckArchBridge from '../assets/photos/sled-deck-arch-bridge.webp';
import anglerBrightCatch from '../assets/photos/angler-bright-catch.webp';

// The two articles on the previous site (both published Jul 10, 2026); descriptions are that site's own meta text.
export const ARTICLES = [
  {
    slug: 'things-to-do-in-oregon',
    title: 'Things To Do In Oregon',
    description: 'Discover top things to do in Oregon, including parks, dining, and family activities. Plan your trip and explore the best Oregon attractions today.',
    published: '2026-07-10',
    icon: 'mountain',
    cover: sledDeckArchBridge,
    coverAlt: 'Angler seated on the open deck of a sled boat passing under a steel arch bridge',
  },
  {
    slug: 'get-your-valid-oregon-fishing-license',
    title: 'Get Your Valid Oregon Fishing License',
    description: 'Learn how to get an Oregon fishing license, costs, rules, and requirements for anglers. Plan your trip with confidence before fishing Oregon waters.',
    published: '2026-07-10',
    icon: 'license',
    cover: anglerBrightCatch,
    coverAlt: 'Angler in a blue shirt and life vest holding a bright silver fish under a clear sky',
  },
] as const;

export const shortDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export const longDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
