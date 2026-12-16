/* Everything you might want to change lives in this file:
   names, letter, timeline, envelopes, song, photos, puzzle questions and the lock date. */
/* Edit the words here. Everything on the page is built from this one block.
   img: a photo for each star (leave "" to show a placeholder frame). */
export const LOVE = {
  to: "Resty",
  from: "Paul",
  date: "",
  letter: [
    "My love,",
    "I don't think words will ever be enough to express how grateful I am to have you in my life. But if there's one thing I hope you never doubt, it's how deeply you are loved. You make even the simplest days feel worth remembering, and somehow, the world feels a little kinder with you in it.",
    "I don't need a perfect tomorrow, nor do I ask for a life without hardships. I just hope that, whatever life brings, I get to face it with you by my side. I will keep choosing you, in the ordinary days, in the difficult ones, and in every lifetime I am fortunate enough to find you.",
    "Yours, in every way that matters."
  ],
  reasons: [
    { text: "The way you make even ordinary days feel special." },
    { text: "How your presence brings me peace." },
    { text: "The little things you do without realizing." },
    { text: "The way you make me want to become better." },
    { text: "Simply because you're you, and I wouldn't trade that for anything." }
  ],
  counter: "days of choosing you",
  timeline: [
    { date: "August 6", title: "A hello that stayed", text: "Somewhere between scrolling and wondering, I found you on Litmatch. There was something weirdly wonderful about the way you carried yourself, and I was curious from the very first hello.", img: "" },
    { date: "November 14", title: "When you became real", text: "A little Airbnb near SM City Manila, and a day that felt like a dream I didn’t have to wake from. You sounded exactly like the you I knew online, the same warmth in a new sky. It’s rare, and a little amusing, like finding the same star twice.", img: "" },
    { date: "November 16", title: "A day I never want to forget", text: "I gathered all my bravery and crossed the road to Cabanatuan, three long hours I would never take for anyone else. But you were worth every mile, and every moment there glowed.", img: "" },
    { date: "Today", title: "Still going", text: "And if I could wander back through every star to the very start, I’d choose it all again.", img: "" }
  ],
  // Set each media.src to the matching public asset URL.
  envelopes: [
    { label: "Open when you miss me", note: "I love every second with you, Darling.", media: { type: "image", src: "/assets/images/pretty.jfif" } },
    { label: "Open when you need a laugh", note: "This is so cute and funny.", media: { type: "gif", src: "/assets/images/catdancing.gif" } },
    { label: "Open when you can’t sleep", note: "Listen to this to help you sleep.", media: { type: "audio", src: "/assets/audio/Sleeping%20At%20Last%20-%20Lullaby%20%28Lyrics%29.mp3" }, title: "Lullaby", artist: "Sleeping At Last" },
    { label: "Open when you need a little courage", note: "Here is a nice bicep pic for you to get going in life.", media: { type: "image", src: "/assets/images/bicep.jfif" } },
    { label: "DO NOT OPEN", note: "Told you not to open this.", media: { type: "video", src: "/assets/images/song.mp4" } }
  ],
  songs: [
    { title: "Blue", artist: "Yung Kai", why: "There's something so dreamy and serene about you, like a feeling I could never quite put into words. You make the world feel a little softer, and loving you feels like listening to a song I never want to end.", audio: "assets/audio/blue.mp3", link: "" },
    { title: "In Agreement", artist: "Lizzy McAlpine", why: "There's something about you that feels gentle, reassuring, and quietly beautiful. You remind me of the kind of love that makes someone believe in good things again, even after they've forgotten how.", audio: "/assets/audio/In%20Agreement%20-%20Lizzy%20McAlphine.mp3", link: "" }
  ],
  reel: [
    { img: "/assets/images/474e6e22-7dfe-4466-80ce-7c012c84802c.jfif", date: "" },
    { img: "/assets/images/4a62c45d-728e-4d28-ba2f-ae180a08879f.jfif", date: "" },
    { img: "/assets/images/4c4259f5-3e33-483c-bc27-f543dedde2f2.jfif", date: "" },
    { img: "/assets/images/70468723-65e2-4f5c-96b8-98c6bcb23264.jfif", date: "" },
    { img: "/assets/images/88b85cd8-8abe-4227-96cd-ce26e437fa51.jfif", date: "" },
    { img: "/assets/images/8a84b924-5658-4e6a-a828-60ccded7a68c.jfif", date: "" },
    { img: "/assets/images/9d10a6d3-b220-48d1-b94a-a97c93de6e44.jfif", date: "" },
    { img: "/assets/images/ba49e414-3c70-4048-9214-021ae7ebc974.jfif", date: "" },
    { img: "/assets/images/c6b1d92d-8e88-4860-bb64-3e7f8e2afab4.jfif", date: "" },
    { img: "/assets/images/cd3aeaa7-2ed7-431f-a1d2-2f1db72d99dc.jfif", date: "" },
    { img: "/assets/images/e2e2c013-ac31-4eeb-b49a-a8f1f77f0050.jfif", date: "" },
    { img: "/assets/images/fddbb309-65aa-4d02-a606-29819bd0000f.jfif", date: "" }
  ],
  finale: "I love you more than words can say, and I will keep choosing you, every day, for the rest of my life.",
  closing: "Still choosing you.",
  sign: "Love, Paul"
};

/* The puzzle shown before the page. Each question lists every answer you will accept.
   Spelling, capitals, spaces and accents are ignored. */
export const PUZZLE = {
  intro: { title: "I made you something.", text: "But first, three questions only you could answer.", button: "Begin" },
  questions: [
    { q: "What is my favorite bread?", answers: ["[cheese buns]"], hint: "I always mention this whenever I am hungry." },
    { q: "What’s my nickname when I was a kid?", answers: ["[ping]"], hint: "The same name with your cat" },
    { q: "What is the name of my orange cat?", answers: ["[diesel]"], hint: "" }
  ],
  done: "That’s all of them. Come in.",
  lock: {
    text: "One last thing hehe. Set the date we first met.",
    date: { y: 2026, m: 11, d: 14 }, /* the real date: year, month (1-12), day */
    yearFrom: 2022, yearTo: 2026,
    hint: ""
  }
};
