/*
  story.js
  ---------
  This is the ONLY file you need to edit to change words or swap photos.
  Every chapter of the website is defined here.

  - `lines`  : short emotional lines that fade in one at a time.
  - `photos` : photo objects. `src` points to a file inside assets/photos.
               `caption` shows in the lightbox. `style` controls the layout
               ("full", "left", "right", "tilt-left", "tilt-right", "polaroid").
  To change a photo, just change its filename below.
*/

window.STORY = {
  // ---- Loading screen ----
  loading: {
    title: "Initializing Memories",
    steps: ["2017", "College", "Trips", "Laughter", "Dreams", "Forever…"],
  },

  // ---- Landing / hero ----
  landing: {
    image: "assets/photos/08-elegant.jpeg",
    lines: [
      "Hi Simran ❤️",
      "Today is your birthday.",
      "But this isn't just a birthday website.",
      "It's our story.",
    ],
  },

  // ---- Chapters (in emotional order) ----
  chapters: [
    {
      id: "beginning",
      kicker: "2017",
      title: "Our Beginning",
      lines: [
        "It started with a hello",
        "somewhere between lectures",
        "and everything after.",
      ],
      photos: [
        { src: "assets/photos/01-beginning.jpeg", caption: "Where it all began", style: "full" },
      ],
    },
    {
      id: "college",
      kicker: "The College Years",
      title: "Where We Grew Up",
      lines: [
        "We were still figuring life out.",
        "But somehow,",
        "we always figured out each other.",
      ],
      photos: [
        { src: "assets/photos/06-cafe.jpeg", caption: "Long talks, longer evenings", style: "left" },
      ],
    },
    {
      id: "love",
      kicker: "Falling In Love",
      title: "And Then, You",
      lines: [
        "I didn't fall for you all at once.",
        "I fell for you",
        "in a thousand small moments.",
      ],
      photos: [
        { src: "assets/photos/02-love.jpeg", caption: "The laughing kind of love", style: "tilt-right" },
        { src: "assets/photos/03-playful.jpeg", caption: "You never let me be too serious", style: "tilt-left" },
      ],
    },
    {
      id: "trips",
      kicker: "The Places We Went",
      title: "We Never Counted the Kilometres",
      lines: [
        "We never counted",
        "the kilometres.",
        "We counted",
        "the memories.",
      ],
      photos: [
        { src: "assets/photos/04-heritage.jpeg", caption: "Getting lost, on purpose", style: "right" },
        { src: "assets/photos/05-roadtrip.jpeg", caption: "Windows down, no plan", style: "polaroid" },
      ],
    },
    {
      id: "moments",
      kicker: "The Little Things",
      title: "It Was Never the Big Days",
      lines: [
        "It was never the big days.",
        "It was the ordinary ones",
        "that I'd relive forever.",
      ],
      photos: [
        { src: "assets/photos/07-mirror.jpeg", caption: "An ordinary, perfect day", style: "polaroid" },
      ],
    },
    {
      id: "growing",
      kicker: "Growing Together",
      title: "Nine Years",
      lines: [
        "We built careers.",
        "We survived hard days.",
        "We celebrated every win",
        "as if it were our own.",
      ],
      photos: [
        { src: "assets/photos/08-elegant.jpeg", caption: "Look how far we've come", style: "full" },
      ],
    },
    {
      id: "dreams",
      kicker: "The Dreams Ahead",
      title: "Everything We're Still Going To Be",
      lines: [
        "A home.",
        "A life.",
        "A forever",
        "that we design together.",
      ],
      photos: [],
    },
  ],

  // ---- Timeline ----
  timeline: ["2017", "College", "Trips", "Dreams", "Success", "Forever"],

  // ---- Birthday letter (black, centered, one line at a time) ----
  letter: [
    "Happy Birthday, Simran ❤️",
    "Nine years ago…",
    "I met a girl",
    "who changed my life.",
    "Today…",
    "I don't just see",
    "my girlfriend.",
    "I see",
    "my best friend.",
    "My biggest supporter.",
    "My peace.",
    "My future.",
    "Thank you",
    "for believing in me.",
    "for choosing me.",
    "for loving me.",
    "I cannot wait",
    "to marry you.",
    "Forever starts with us.",
    "Love,",
    "Vishal ❤️",
  ],

  // ---- Hidden surprise ----
  surprise: {
    button: "One last thing…",
    lines: [
      "If I had to live these last nine years again…",
      "I'd still choose you.",
      "Every single time.",
    ],
  },

  // ---- Ending ----
  ending: {
    lines: ["I can't wait to marry you."],
  },
};
