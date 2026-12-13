import type { Page } from '@/payload-types'

/**
 * Launch wording for the four fixed pages (History, Family, Area Guide,
 * Contact).
 *
 * Used in two places, so there is a single source of truth:
 *   1. `ensureEditableContent` (ensure-content.ts) creates the Pages entries
 *      from it on start-up, which is what makes the pages editable in the admin.
 *   2. The page templates fall back to it when an entry does not exist yet,
 *      so the site renders the same before and after the entries are created.
 */

type Section = { heading: string; paragraphs: string[] }

export type LexicalContent = NonNullable<Page['content']>

export type PageDefaults = {
  title: string
  slug: string
  hero: { eyebrow: string; heading: string; headingAccent?: string; intro: string }
  callout?: { eyebrow: string; text: string; buttonLabel: string; buttonUrl: string }
  meta: { title: string; description: string }
  content?: LexicalContent
}

// ── Lexical helpers ───────────────────────────────────────────────────────────

const textNode = (text: string) => ({
  type: 'text',
  text,
  format: 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})

const paragraphNode = (text: string) => ({
  type: 'paragraph',
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  textFormat: 0,
  textStyle: '',
  children: [textNode(text)],
})

const headingNode = (text: string) => ({
  type: 'heading',
  tag: 'h2',
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  children: [textNode(text)],
})

/** Build rich-text (Lexical) content from plain headed sections. */
function sectionsToLexical(sections: Section[]): LexicalContent {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: sections.flatMap((section) => [
        headingNode(section.heading),
        ...section.paragraphs.map(paragraphNode),
      ]),
    },
  }
}

// ── History ───────────────────────────────────────────────────────────────────

const HISTORY_SECTIONS: Section[] = [
  {
    heading: 'The Dutch Arrive at the Cape',
    paragraphs: [
      'Long before Simon’s Town had a name, the sheltered bay on the eastern shore of the Cape Peninsula offered the best natural anchorage between Europe and the East Indies. The Dutch East India Company (VOC) established their refreshment station at the Cape in 1652, and sailors quickly learned that the bay — protected from the fierce north-westerly gales that battered Table Bay in winter — was a far safer harbour for their fleets.',
      'The bay was named after Simon van der Stel, Governor of the Cape Colony from 1679 to 1699, who ordered the construction of a small outpost here. The sheltered waters became the VOC’s preferred winter anchorage, and a small settlement of taverns, repair facilities, and provisioning stores grew up along the shore.',
    ],
  },
  {
    heading: 'A British Naval Base',
    paragraphs: [
      'Britain seized the Cape Colony from the Batavian Republic in 1806, and Simon’s Town’s strategic importance immediately became clear to the Royal Navy. In 1814, the town became an official British naval base — a status it would hold for the better part of two centuries.',
      'The dockyard was progressively expanded throughout the 19th century. Dry docks were cut into the granite hillside. Stone magazines, barracks, and officers’ residences were built in the Georgian style that still lines the main road today. By the time of the Anglo-Boer War, Simon’s Town was the most significant naval installation in the southern hemisphere.',
    ],
  },
  {
    heading: 'The Dockyard and Two World Wars',
    paragraphs: [
      'During both World Wars, the Simon’s Town dockyard operated at full capacity. In the First World War, the South Atlantic naval campaign was partially coordinated from the base. In the Second, the harbour was a vital staging point for Allied convoys rounding the Cape — the Mediterranean route having been closed by Axis forces.',
      'German U-boats prowled the waters off the Cape, and the dockyard worked around the clock to repair and resupply Allied vessels. The community lived with the rhythms of war — servicemen from across the Commonwealth passing through, the harbour lights dimmed, and the constant presence of naval patrols.',
    ],
  },
  {
    heading: 'The Community Through Apartheid',
    paragraphs: [
      'Simon’s Town’s history carries a painful chapter that cannot be glossed over. For generations, the town had been home to a diverse community — Malay fishermen, Cape Coloured families who had lived here for centuries, traders and craftspeople of mixed heritage. The main road and its side streets were woven with this complexity.',
      'The Group Areas Act of 1950 designated Simon’s Town as a “white” area. Thousands of residents — many of them families who had lived in the town for four and five generations — were forcibly removed to the townships of Ocean View and Red Hill on the other side of the mountain. Homes were demolished. A community was fractured.',
      'The legacy of those removals is still felt. The Simon’s Town Museum preserves much of this history, and in recent decades former residents and their descendants have worked to have their stories told and their connections to the town acknowledged.',
    ],
  },
  {
    heading: 'Transfer to the South African Navy',
    paragraphs: [
      'In 1957, the Royal Navy finally handed Simon’s Town over to South Africa. The South African Navy (SAN) continues to operate the base today — it remains the country’s primary naval installation and the home port of the SAN’s surface fleet. The naval presence is still very much part of the town’s character: the distinctive white naval buildings visible from the harbour, the mast of a retired frigate pointing skyward near the museum, and uniformed sailors walking the main road.',
    ],
  },
  {
    heading: 'Simon’s Town Today',
    paragraphs: [
      'Contemporary Simon’s Town is a heritage town with a living identity. The Victorian and Georgian streetscape along St George’s Street is one of the best-preserved in South Africa. The waterfront is a mix of working fishing boats, naval vessels, pleasure craft, and the ferry to Cape Town.',
      'Boulders Beach — a fifteen-minute walk from the house — is home to one of the world’s only land-based African penguin colonies. False Bay is rich with marine life: great white sharks, southern right whales (June to November), Cape fur seals, and some of the finest shore angling in the country.',
      'The town’s restaurants, galleries, and museums reflect both its naval heritage and its natural setting. It is a place with a strong sense of its own story — which is, perhaps, why families like ours keep returning to it, generation after generation.',
    ],
  },
]

// ── Family ────────────────────────────────────────────────────────────────────

const FAMILY_SECTIONS: Section[] = [
  {
    heading: 'How It Started',
    paragraphs: [
      'The family connection to Simon’s Town didn’t begin with a property search or a lifestyle decision. It began, as these things often do, with people who simply couldn’t stay away. The draw of False Bay — the particular quality of light on the water in the early morning, the smell of fynbos after winter rain, the penguins waddling across the path to the beach — has a way of making itself felt in the bones.',
      'For the Hardiman family, Simon’s Town was always the place you came back to. As children, as young adults, and eventually as a family with children of our own — the town kept pulling us south down the M3, past Muizenberg, past Fish Hoek, until the naval dockyard appeared around the last bend in the road.',
    ],
  },
  {
    heading: '13 Thomas Street',
    paragraphs: [
      'The house on Thomas Street has its own history within ours. It sits on the slope above the main road, high enough for mountain views to one side and glimpses of the harbour to the other. The garden has seen children grow up, summers spent under its shade, and the particular kind of unhurried time that the peninsula seems to produce.',
      'We’ve cared for the house the way you care for something you love: slowly, thoughtfully, without rushing to modernise what doesn’t need it. The result is a home that feels lived-in in the best sense — comfortable, personal, with a character that no amount of staged interior design could replicate.',
    ],
  },
  {
    heading: 'Why We Share It',
    paragraphs: [
      'When we began thinking about making the house available to guests, the conversation was less about rental income and more about stewardship. A house like this wants to be used. It wants people sitting on the stoep in the late afternoon, walking down to Boulders Beach in the morning, cooking in the kitchen, arguing gently about which restaurant to try.',
      'We also know, from long experience, that not every visitor to Simon’s Town finds what we’ve found here. The hotels are fine, but they don’t give you a garden, or a proper kitchen, or the quiet of a residential street rather than the bustle of the waterfront. We wanted to offer something different — the experience of actually living in the town, even briefly, rather than just passing through it.',
    ],
  },
  {
    heading: 'What Guests Can Expect from Us',
    paragraphs: [
      'We are hands-on owners, not a management company. When you stay at Thomas Street House, you’re dealing with us directly — a real family who knows the property intimately, who can tell you which restaurants to book months ahead and which you can walk into on a Tuesday night, who knows the best time to visit Boulders to avoid the school groups, and where to park when the main road is jammed on a long weekend.',
      'Our recommendation is the same one we give friends and family: slow down. The Cape Peninsula rewards the unhurried visitor. Give yourself at least a week — ideally two. Wake up without an itinerary and see where the day takes you. The penguins will still be there tomorrow.',
    ],
  },
  {
    heading: 'A Note on the Name',
    paragraphs: [
      'You may have heard the phrase “the Deep South” used to describe the Simon’s Town area — the far end of the Cape Peninsula, below the mountains and the passes, where the road eventually runs out at Cape Point. It’s a half-joke about the distance from Cape Town (closer to an hour on a bad day than the 40 minutes the map suggests), but it’s also a genuine description of character. The Deep South has its own rhythm, its own community, its own eccentric pride. We wouldn’t have it any other way.',
    ],
  },
]

// ── Pages ─────────────────────────────────────────────────────────────────────

export const DEFAULT_PAGES = {
  history: {
    title: "History of Simon's Town",
    slug: 'history',
    hero: {
      eyebrow: 'Simon’s Town, Cape Peninsula',
      heading: 'A Town Shaped',
      headingAccent: 'by the Sea',
      intro:
        'Three centuries of sailors, settlers, admirals, and families. Simon’s Town is one of South Africa’s most historically layered places — a naval harbour that became a community, and a community that refused to be erased.',
    },
    callout: {
      eyebrow: 'About us',
      text: 'Curious about the family behind the rental?',
      buttonLabel: 'Meet the Hardimans',
      buttonUrl: '/family',
    },
    meta: {
      title: "History of Simon's Town — A Naval Town Shaped by the Sea",
      description:
        "Simon's Town has one of the richest histories in South Africa — Dutch traders, British admirals, apartheid, and a community that endured. Explore 300+ years of the Cape Peninsula's most storied harbour town.",
    },
    content: sectionsToLexical(HISTORY_SECTIONS),
  },
  family: {
    title: 'The Hardiman Family',
    slug: 'family',
    hero: {
      eyebrow: 'Our Story',
      heading: 'The Hardimans',
      headingAccent: '& the Deep South',
      intro:
        'Simon’s Town isn’t a destination we discovered — it’s a place we were brought to, grew up with, and kept coming back to. This is not a corporate rental. It’s our family home, and we share it with pride.',
    },
    callout: {
      eyebrow: 'The town',
      text: 'Want to know more about Simon’s Town itself?',
      buttonLabel: 'History of Simon’s Town',
      buttonUrl: '/history',
    },
    meta: {
      title: "The Hardiman Family — Our Connection to Simon's Town",
      description:
        "The Hardiman family's connection to Simon's Town stretches across generations. This is the story of how a place becomes part of a family, and why we open our home to guests.",
    },
    content: sectionsToLexical(FAMILY_SECTIONS),
  },
  'area-guide': {
    title: 'Area Guide',
    slug: 'area-guide',
    hero: {
      eyebrow: 'The South Peninsula',
      heading: 'Area Guide',
      intro:
        'Simon’s Town sits at the heart of one of the world’s great stretches of coastline. Here’s our family’s curated guide to the places, experiences, and hidden gems that make the Cape South Peninsula extraordinary.',
    },
    meta: {
      title: "Area Guide — Simon's Town & the South Peninsula",
      description:
        "Our family's guide to the best of Simon's Town and the Cape South Peninsula — from Boulders Beach penguins to Kalk Bay cafés, Cape Point hikes, and hidden local gems.",
    },
  },
  contact: {
    title: 'Contact & Booking',
    slug: 'contact',
    hero: {
      eyebrow: 'Get in touch',
      heading: 'Contact & Booking',
      intro:
        'We’d love to hear from you. Whether you have questions about the property, want to check availability, or are ready to book — drop us a message and we’ll get back to you personally, usually within 24 hours.',
    },
    meta: {
      title: 'Contact & Booking',
      description:
        "Enquire about availability and rates for our self-catering holiday rental in Simon's Town, Cape Peninsula. We typically respond within 24 hours.",
    },
  },
} satisfies Record<string, PageDefaults>

export type SystemPageSlug = keyof typeof DEFAULT_PAGES

/**
 * Launch wording for the Thomas Street House block on the home page, which
 * used to be written into the template. `ensureEditableContent` copies it into
 * the property's "Home page highlight" fields on its first run, if they are empty.
 */
export const THOMAS_STREET_HOUSE_HIGHLIGHT = {
  slug: 'thomas-street-house',
  heading: 'Space, comfort, and\nthat view',
  body:
    'A spacious, sun-filled family home with mountain and harbour views. Fully self-catering with everything you need for a week, a month, or a season on the peninsula.\n\n' +
    'Two bedrooms, two bathrooms, a private garden with braai, and secure parking. Walking distance to the historic waterfront, restaurants, and the famous Boulders Beach penguin colony.',
}
