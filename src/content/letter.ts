export type SceneId =
  | 'arrival'
  | 'messenger'
  | 'opening'
  | 'letter'
  | 'meadow';

export const LETTER_PASSWORD = 'Bhumi';

export const PROJECT_META = {
  title: 'Where the Light Finds You',
  subtitle: 'A little letter for Bhumii',
  recipient: 'Bhumii',
  author: 'Vaish',
  date: 'January 1st, 2027',
} as const;

export const SCENE_COPY = {
  arrival: {
    line1: 'Before another chapter begins...',
    line2: 'A little something for you.',
    skipLabel: 'Skip',
  },
  messenger: {
    catGreeting: 'Psst... something special arrived for you!',
    catLoopMessages: [
      'Psst... something special arrived for you!',
      'Husharuu! ✨',
      'tc, okay?',
      'Stay safe always',
      "Don't forget to smile today!",
    ],
    catTapMessages: [
      'Husharuu! So glad you’re here.',
      'tc & stay safe always!',
      'Hey! Don’t forget to smile today!',
    ],
    forLine: 'For Bhumii',
    dateLine: 'January 1st, 2027',
    epigraph: 'Some words deserve more than a message.',
    tapHint: 'Tap to open',
    passwordTitle: 'A quiet little key',
    passwordPrompt: 'This letter is waiting just for you. Enter your name to break the seal.',
    passwordPlaceholder: 'Enter password...',
    passwordButton: 'Open the letter',
    passwordError: 'Not quite — try typing Bhumi gently.',
    passwordHint: 'Hint: Your name (5 letters)',
  },
  letter: {
    continueInvite: 'One last little thing...',
    sunflowerHint: 'Tip: You can tap or gently move the two sunflowers outside the letter.',
  },
  notes: {
    title: 'Little Notes Between Us',
    subtitle: 'Leave a thought, a smile, or a quick reply right here.',
    placeholderBhumii: 'Write a little note back to Vaish...',
    placeholderVaish: 'Write a warm note to Bhumii...',
    starterMessage:
      'Whenever you feel like saying anything—even just a word or an emoji—leave it right here. 🤍',
    sendLabel: 'Leave note',
  },
  meadow: {
    line1: "Whatever this year brings, don't forget to bloom.",
    line2: 'Keep smiling, Bhumii.',
    line3: 'Happy New Year 2027.',
    catFarewell: 'Take care of yourself, okay?',
    actions: {
      readAgain: 'Read the letter again',
      keepLetter: 'Keep this letter',
      replay: 'Replay the experience',
    },
  },
} as const;

export const SUNFLOWER_MESSAGES: readonly [string, string] = [
  'Never lose your spark.',
  'Bloom at your own pace.',
];

export const LETTER_CONTENT = {
  date: 'January 1st, 2027',
  salutation: 'Dear Bhumii,',
  paragraphs: [
    'As another year begins, I wanted to leave you with a few words—not about what has passed or what the future holds, but simply about you.',
    "The past year wasn't particularly kind to you. You've fought battles that not everyone knows about, carried things you rarely spoke of, and stood on your own through moments that weren't easy. Yet, here you are, a little wiser, a little stronger, and still carrying that beautiful heart of yours.",
    "But being strong doesn't mean you must always endure. Life is meant to be lived, not merely survived. Allow yourself to rest, to laugh without worries, and to enjoy the little things without wondering how long they will last.",
    "No matter what life puts you through, never lose that little spark within you. Don't let the bitterness of a few experiences change the kindness of your heart. Don't let difficult days make you forget the beautiful person you are.",
    "Dream bigger. Take chances. Fly as high as your wings can carry you. Don't hold yourself back because you're afraid of falling. And if someday you do fall, remember that you don't have to find your feet all alone. I'll always be there to support you whenever you need me.",
    "You don't have to prove your worth to anyone. You don't have to have everything figured out. Take life at your own pace. Grow quietly, celebrate your little victories, and be proud of how far you've come, even when nobody else notices.",
    'Some days will be beautiful, some will be ordinary, and some may test your patience again. Whatever comes, never allow a difficult moment to convince you that life itself is difficult.',
    "I don't have a long list of wishes for you this year. I simply wish for your happiness, a peaceful heart, good health, and a smile that comes naturally.",
    "You've spent enough time being strong. May this year give you more reasons to smile than reasons to be strong.",
    'And just like a sunflower, wherever life takes you, never forget to turn towards the light. Even after the longest night, the sun finds its way back.',
    'Keep that spark alive. Keep dreaming, keep growing, keep laughing, and most importantly, keep being Bhumii.',
    'Happy New Year, Bhumiiiii! 🤍',
    'May 2027 be gentle with you.',
  ],
  closing: 'With warmth,',
  signature: 'Vaish',
  postscript:
    'P.S. The two sunflowers are a little reminder: no matter how many cloudy days life brings, never forget which direction the light is in. 🌻',
} as const;
