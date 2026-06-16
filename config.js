// ============================================================
//  config.js — Happy Birthday Kiddo 🎀
//  Edit this file to personalize ALL content on the site.
//  No coding needed — just change the text, photos, messages!
// ============================================================

// Target birthday date for countdown (June 19, 2026 12:00 AM local time)
const BIRTHDAY_DATE = "2026-06-19T00:00:00+05:30";

// ── PAGE 2: How We Met ─────────────────────────────────────
const MEMORIES = [
  {
    title: "The First Hello 👋",
    date: "The Beginning",
    story: "Nobody remembers exactly who spoke first. But somehow, from that first awkward hello, the universe decided these two needed to be in each other's lives.",
    emoji: "🌟"
  },
  {
    title: "The Great Food Debate 🍕",
    date: "Some Tuesday",
    story: "Oldy said pineapple on pizza was fine. Kiddo looked personally offended. A 45-minute argument began. The friendship was cemented.",
    emoji: "🍕"
  },
  {
    title: "That One Late Night 🌙",
    date: "Way Too Late O'Clock",
    story: "Both supposed to sleep. Both very much not sleeping. Hours went by. Neither noticed. This became a tradition.",
    emoji: "🌙"
  },
  {
    title: "The Comfort Call 📞",
    date: "A Hard Day",
    story: "One bad day. One phone call. No fixing required. Just presence. That's when we knew — this friendship was different.",
    emoji: "💙"
  },
  {
    title: "Adventure Mode 🗺️",
    date: "A Good Day",
    story: "Plans made. Plans changed completely. Ended up somewhere unexpected. Laughed the whole way. Best day ever.",
    emoji: "✨"
  },
  {
    title: "The Nicknames & Banter 🏷️",
    date: "Every Single Day",
    story: "Whether you're calling me a 'buddhist' or a 'terrorist', or we're just exchanging silly roasts, our banter is one of my favorite things ever. Nobody else gets our humor, but to us, it's just home.",
    emoji: "💬"
  }
];

// ── PAGE 3: Memory Ocean ────────────────────────────────────
const BOTTLES = [
  {
    label: "Bottle #1 📬 (Open Me First!)",
    title: "To My Best Friend Ever 💙",
    message: "Dear Kiddo,\n\nI want to say this from the bottom of my heart. I am so sorry about that misunderstanding we had about that guy. It was completely my mistake, and I hope you can forgive me for that.\n\nYou are the greatest person I have ever met, and we are the most perfect best friends ever. No silly mistake or misunderstanding will ever change how much our friendship means to me. Thank you for always being you.\n\n— Oldy 💙",
    highlight: true
  },
  {
    label: "Bottle #2",
    title: "The Laugh That Wouldn't Stop",
    message: "Dear Kiddo, remember when something made us laugh so hard we couldn't breathe? And then we'd remember it days later and start laughing again? I carry that laugh in my chest like a little sunshine. — Oldy 💙"
  },
  {
    label: "Bottle #3",
    title: "Things I Learned From You",
    message: "Dear Kiddo, you taught me that it's okay to feel everything deeply. That softness is strength. That caring isn't weakness. I'm better because of you. — Oldy 💙"
  },
  {
    label: "Bottle #4",
    title: "The Midnight Thought",
    message: "Dear Kiddo, sometimes at midnight I think: I'm really lucky this person exists. Not just in the world — but in my world. That's rare. You're rare. — Oldy 💙"
  },
  {
    label: "Bottle #5",
    title: "Our Unspoken Language",
    message: "Dear Kiddo, we have a whole language only we understand. A look. A word. A reference. Outsiders are confused. We're delighted. Long may it continue. — Oldy 💙"
  },
  {
    label: "Bottle #6",
    title: "On Your Worst Days",
    message: "Dear Kiddo, on your worst days — when everything feels heavy and nothing makes sense — please remember: Oldy is always, always in your corner. No exceptions. No conditions. Always. — Oldy 💙"
  },
  {
    label: "Bottle #7",
    title: "The Future We're Building",
    message: "Dear Kiddo, here's what I know about the future: it has you in it. And that means it's going to be more colorful, more fun, and more real than I could ever plan. Can't wait. — Oldy 💙"
  }
];

// ── PAGE 4: Photo Gallery ────────────────────────────────────
// Add real photo filenames to assests/ and update src below
const PHOTOS = [
  { src: "WhatsApp Image 2026-06-16 at 10.16.07 PM.jpeg", caption: "Looking absolutely adorable 🙃", color: "#e0f2fe" },
  { src: "WhatsApp Image 2026-06-16 at 10.16.09 PM.jpeg", caption: "Shining brighter than the stars ✨", color: "#bae6fd" },
  { src: "WhatsApp Image 2026-06-16 at 10.16.10 PM.jpeg", caption: "That smile that brightens up the room! 😂", color: "#e0f7fa" },
  { src: "WhatsApp Image 2026-06-16 at 10.16.12 PM (1).jpeg", caption: "Capturing a perfect, candid moment 📸", color: "#b2ebf2" },
  { src: "WhatsApp Image 2026-06-16 at 10.16.12 PM.jpeg", caption: "This photo belongs in a museum 🏆", color: "#c7d2fe" },
  { src: "WhatsApp Image 2026-06-16 at 10.57.23 PM.jpeg", caption: "Immaculate vibes and stunning style 💅", color: "#e0f2fe" },
  { src: "WhatsApp Image 2026-06-16 at 10.57.24 PM.jpeg", caption: "Pure joy captured on camera 🌟", color: "#bae6fd" },
  { src: "WhatsApp Image 2026-06-16 at 10.57.24 PM (1).jpeg", caption: "Simply radiant ✨", color: "#e0f7fa" },
  { src: "WhatsApp Image 2026-06-16 at 10.57.25 PM.jpeg", caption: "A beautiful memory to keep forever 💙", color: "#b2ebf2" }
];

// ── PAGE 5: Fun Zone ─────────────────────────────────────────
const FUN_MESSAGES = {
  win: [
    "Kiddo WINS again. Obviously. 🎉",
    "Unstoppable. Undefeated. Kiddo. 👑",
    "The legend continues! 🌟",
    "Oldy is shaking. Kiddo is thriving. ✨"
  ],
  lose: [
    "It's okay, try again! Even legends have off days 💙",
    "Kiddo! You got this, one more time! 🌊",
    "Almost! Sooo close! 🎯"
  ]
};

const MEMORY_MATCH_EMOJIS = ["🌊", "🐬", "💙", "🌟", "🍕", "🎮", "🌙", "🐚"];

// ── PAGE 6: AI Argument Hall ─────────────────────────────────
const AI_CONVERSATION = [
  { speaker: "kiddo", text: "Okay so I was RIGHT about the movie ending." },
  { speaker: "ai", text: "Technically, statistically, and narratively — you were not. 🤖" },
  { speaker: "kiddo", text: "Oldy agreed with me!!" },
  { speaker: "ai", text: "Oldy was being kind. I am incapable of kindness. Only data. 📊" },
  { speaker: "kiddo", text: "That's so rude. I'm telling Oldy." },
  { speaker: "ai", text: "Oldy already told me you'd say that. I have logs. 🗂️" },
  { speaker: "kiddo", text: "...what logs??" },
  { speaker: "ai", text: "The 'Kiddo is always right but actually isn't' logs. Very thick file. 📁" },
  { speaker: "kiddo", text: "I cannot believe this betrayal." },
  { speaker: "ai", text: "For what it's worth — the file also says you're irreplaceable. 💙" },
  { speaker: "kiddo", text: "...okay that's sweet. But I'm still right about the movie." },
  { speaker: "ai", text: "The logs have been updated. You are right. Happy Birthday, Kiddo. 🎀" }
];

// ── PAGE 7: Disappearing Kiddo ───────────────────────────────
const KIDDO_CLUES = [
  { clue: "Clue #1 🔍", text: "Last seen heading towards the snack cabinet. Suspicious trail of crumbs found." },
  { clue: "Clue #2 🎮", text: "A game controller was left running. She must have been pulled away mid-play." },
  { clue: "Clue #3 🌙", text: "A note: 'Gone to find better vibes. Back soon. — Kiddo'" }
];

const KIDDO_RETURN_MESSAGE = "She was just getting snacks. Of course she was. Welcome back, Kiddo ✨";

// ── PAGE 8: Detective Room ───────────────────────────────────
const DETECTIVE_CLUES = [
  { title: "The Birthday Note 📝", text: "Found near the front door: 'The cake is NOT where you think it is. — A well-wisher'" },
  { title: "The Kitchen Evidence 🍰", text: "Flour on the counter. Sprinkles on the floor. Someone baked something. Recently." },
  { title: "The Mysterious Laugh 😂", text: "Witnesses report hearing suspicious giggling from behind the curtains. Classic Kiddo behavior." },
  { title: "The Final Clue ✨", text: "A trail of star stickers leads to... the place where all good things are kept. The heart." }
];

const DETECTIVE_CONCLUSION = "Case Closed: The birthday was hidden in plain sight — in every laugh, every late night, every small moment. The real treasure was the friendship all along. 🌟";

// ── PAGE 9: Memory Vault ─────────────────────────────────────
const VAULT_ITEMS = [
  {
    icon: "👑",
    name: "The Crown",
    memory: "Because Kiddo has always been royalty. Even when she doesn't feel like it."
  },
  {
    icon: "⭐",
    name: "The Star",
    memory: "For every moment she shone — even when she thought nobody was watching. We saw."
  },
  {
    icon: "🌸",
    name: "The Flower",
    memory: "She blooms in every season. Even the hard ones. Especially the hard ones."
  },
  {
    icon: "🎮",
    name: "The Controller",
    memory: "For all the games, all the banter, all the late nights where nothing mattered except this."
  }
];

const VAULT_LETTER = `Dear Kiddo,

You know what's funny? I started writing this thinking I'd write something poetic and perfect.

Then I realized — you'd probably laugh at me for trying too hard.

So here's the truth, simple and real:

You are one of the best things that happened. Not to any particular year. Just — in general. To the whole timeline.

The laughs were real. The late nights were worth it. The arguments (even the dumb ones) were worth it. Every second of knowing you has been worth it.

I don't know what the next year holds. I don't know what we'll argue about or laugh about or stay up too late talking about.

But I know you'll be in it.

And that's enough.

Happy Birthday, Kiddo.

With all the love and zero of the poetry,
Oldy 💙`;

// ── PAGE 10: Easter Egg ──────────────────────────────────────
const EASTER_JOKES = [
  {
    setup: "Why did Kiddo cross the road?",
    punchline: "To find better snacks. Obviously. 🍕"
  },
  {
    setup: "What's Kiddo's superpower?",
    punchline: "Making Oldy laugh at completely inappropriate moments. Every time. 😂"
  },
  {
    setup: "How many Kiddos does it take to change a lightbulb?",
    punchline: "One. But she'll debate the best method for 20 minutes first. 💡"
  },
  {
    setup: "What did Oldy say on Kiddo's birthday?",
    punchline: "The same thing every day: 'I'm glad you exist.' 💙"
  },
  {
    setup: "Why is Kiddo the best?",
    punchline: "Scientists are still studying this. Early results: overwhelming evidence. ✨"
  }
];

const EASTER_SECRETS = [
  "Secret #1: You were the funniest person in every room. Even the ones with funnier people.",
  "Secret #2: Oldy saved all the best memes for you. All of them.",
  "Secret #3: You are someone's favorite person. That's not nothing. That's everything.",
  "Secret #4: The universe specifically arranged things so you'd end up here, reading this. Wild, right?",
  "Secret #5: Happy Birthday. For real. From the bottom of everything. 🎀"
];

// ── PAGE 11: Final Page ──────────────────────────────────────
const FINAL_TEXT_LINES = [
  "Some friendships are loud.",
  "Ours is too.",
  "Some friendships are quiet.",
  "Ours is that too.",
  "But above all else —",
  "ours is permanent.",
  "Across time zones.",
  "Across moods.",
  "Across every version of us",
  "we haven't met yet.",
  "Happy Birthday, Kiddo.",
  "Connection Permanent 🌊"
];
