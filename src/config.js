// ✏️  EDIT THIS FILE to change any words, names or photos.
// Everything personal lives here.

// Helper so photos/video work locally AND on GitHub Pages
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const config = {
  fromName: 'Smit',

  title: 'A Little World Called Aai',
  tagline: 'A digital gift. A collection of memories. A little piece of my love.',
  marathi: 'आई, वाढदिवसाच्या हार्दिक शुभेच्छा!',
  welcomeLine: 'This little corner of the internet belongs to you.',
  welcomePhoto: 'photos/f2.jpg',

  // 🔒 Optional surprise lock. Set enabled: true and the site shows a countdown
  // and only opens on her birthday. (Add ?preview to the link to peek early.)
  lock: {
    enabled: false,
    unlockAt: '2026-12-23T00:00:00+05:30',
    message: 'Something special is waiting for Aai…',
  },

  // 🌸 Memory Garden — one flower per memory.
  garden: {
    heading: 'The Memory Garden',
    hint: 'Tap a flower to see what bloomed',
    done: 'The garden is in full bloom — now come on an adventure ✨',
    memories: [
      { flower: '🌸', photo: 'photos/g1.jpg', title: 'The light of our home', text: 'Every diya, every festival, every ordinary evening glows a little brighter with you in it.' },
      { flower: '🌻', photo: 'photos/g2.jpg', title: 'Together, always', text: 'In front of the Taj Mahal, a monument to love, with the person who understands it best.' },
      { flower: '🌷', photo: 'photos/g3.jpg', title: 'The sweetest bite', text: 'Cake, giggles, and a son who will always save the first bite for you.' },
      { flower: '🌹', photo: 'photos/g4.jpg', title: 'Grace in every colour', text: 'Teal silk, gold jewellery and that gentle smile. You make elegance look effortless.' },
      { flower: '🪻', photo: 'photos/g5.jpg', title: 'Our little team', text: 'Three faces, one big heart. Wherever we go, you are what makes it feel like home.' },
      { flower: '🌼', photo: 'photos/g6.jpg', title: 'A treasured old photograph', text: 'Old paper, faded colours and faces that mean the world. Some pictures only grow more precious with time.' },
      { flower: '🪷', photo: 'photos/g7.jpg', title: 'Diwali, the Aai way', text: 'Rangoli, rows of tiny diyas and a soft blue saree. The festival truly begins when you sit down to light the first one.' },
      { flower: '💐', photo: 'photos/g8.jpg', title: 'All dressed up', text: 'Silks, smiles and a celebration. The two of you always steal the show.' },
    ],
  },

  // 🧭 Adventures carousel
  adventures: {
    heading: 'Aai’s Adventures',
    hint: 'Swipe through the places you made magical →',
    done: 'Now meet the people who make it all worth it 💛',
    photos: [
      { photo: 'photos/b1.jpg', caption: 'By the river, lost in the view' },
      { photo: 'photos/b2.jpg', caption: 'Chasing waterfalls together' },
      { photo: 'photos/b6.jpg', caption: 'Our trio by the waterfall' },
      { photo: 'photos/b5.jpg', caption: 'Standing together on the green hills' },
      { photo: 'photos/a5.jpg', caption: 'A forest trail and a bright smile' },
      { photo: 'photos/a8.jpg', caption: 'Standing tall among the pines' },
      { photo: 'photos/a11.jpg', caption: 'Walking hand in hand' },
      { photo: 'photos/b3.jpg', caption: 'Dancing in the rain, umbrella in hand' },
      { photo: 'photos/a9.jpg', caption: 'Monsoon magic' },
      { photo: 'photos/b7.jpg', caption: 'Pink skies and a pink umbrella' },
      { photo: 'photos/a1.jpg', caption: 'Up in the sky, flying high' },
      { photo: 'photos/a2.jpg', caption: 'Rafting with the whole gang' },
      { photo: 'photos/b8.jpg', caption: 'Rapids, helmets and the biggest smiles' },
      { photo: 'photos/a3.jpg', caption: 'Even the sea came to say hello' },
      { photo: 'photos/a4.jpg', caption: 'Snow, laughter and red jackets' },
      { photo: 'photos/a6.jpg', caption: 'Calm waters, calm heart' },
      { photo: 'photos/a7.jpg', caption: 'Behind the wheel, in charge' },
      { photo: 'photos/a10.jpg', caption: 'Monkeying around' },
      { photo: 'photos/b4.jpg', caption: 'Posing with the locals' },
      { photo: 'photos/a12.jpg', caption: 'A quiet moment in the woods' },
    ],
  },

  // 👨‍👩‍👦 Family Album
  family: {
    heading: 'The Family Album',
    hint: 'The people who make every day a celebration. Tap a photo',
    done: 'Now look up. The sky has a story about you ✨',
    photos: [
      { photo: 'photos/f3.jpg', title: 'Full house, full hearts', text: 'Everyone squeezed onto one sofa, and nobody wanted to be anywhere else.' },
      { photo: 'photos/f1.jpg', title: 'Festival preparations', text: 'Every celebration starts with your hands and your heart.' },
      { photo: 'photos/f5.jpg', title: 'Cake time with family', text: 'The cake is only an excuse. The real treat is everyone around the table.' },
      { photo: 'photos/f4.jpg', title: 'Selfie squad', text: 'Sunglasses on, arms around each other. The best kind of day.' },
      { photo: 'photos/f6.jpg', title: 'Diwali glow', text: 'Rangoli, diyas and the people who make the festival feel like home.' },
    ],
  },

  // 🌌 The Sky the night Aai was born (a REAL star map, calculated for that date and place)
  birthSky: {
    heading: 'The Sky the Night You Were Born',
    placeLine: 'Bhilar, Mahabaleshwar · 23 December 1977',
    lat: 17.924,
    lon: 73.774,
    elevation: 1250,
    date: { year: 1977, month: 12, day: 23 },
    tzMinutes: 330, // India Standard Time = UTC+5:30
    // If you know the birth time, put it here as hours in 24h format (e.g. 4.25 = 4:15 AM, 22.5 = 10:30 PM).
    // Leave as null to show a night view at 10:00 PM.
    birthHour: null,
    defaultHour: 22,
    showDays: true, // shows "17,xxx days ago" — set false if you'd rather not show it
    hint: 'Tap the glowing rings (or the names below). Drag the slider to travel through the night.',
    finished: 'Out of all those stars, I got to be your son. Happy Birthday, Aai.',
    // Messages. `hip` = star catalogue number. kind: moon | planet | star | cluster
    targets: [
      { id: 'moon', kind: 'moon', name: 'The Moon', local: 'चंद्र', text: 'The Moon was almost full that night, as if the sky wanted extra light to welcome you.' },
      { id: 'jupiter', kind: 'planet', body: 'Jupiter', name: 'Jupiter', local: 'गुरू', text: 'Jupiter, the biggest planet of all, blazed in the east. A fitting guest for the biggest heart I know.' },
      { id: 'sirius', kind: 'star', hip: 32349, name: 'Sirius', local: 'व्याध', text: 'Sirius is the brightest star in the whole sky, but nothing in our home shines brighter than your smile.' },
      { id: 'betelgeuse', kind: 'star', hip: 27989, name: 'Betelgeuse', local: 'आर्द्रा', text: 'A glowing red giant. Warm, steady and impossible to miss, just like your love.' },
      { id: 'procyon', kind: 'star', hip: 37279, name: 'Procyon', text: 'Procyon means “before the dog”: it rises ahead of Sirius. Just like you, always a step ahead of us, clearing the way.' },
      { id: 'aldebaran', kind: 'star', hip: 21421, name: 'Aldebaran', local: 'रोहिणी', text: 'Rohini has always been the Moon’s favourite star. You are ours.' },
      { id: 'capella', kind: 'star', hip: 24608, name: 'Capella', local: 'ब्रह्महृदय', text: 'Its Indian name means “the heart of Brahma”. A heart of creation, just like yours.' },
      { id: 'pleiades', kind: 'cluster', hip: 17702, name: 'The Pleiades', local: 'कृत्तिका', text: 'Seven sisters sparkling side by side. You make family feel like a constellation: close, bright and inseparable.' },
    ],
  },

  // 💌 The Letter
  letter: {
    heading: 'A letter for you',
    tapHint: 'Tap the envelope',
    greeting: 'प्रिय आई,',
    paragraphs: [
      'Happy Birthday! 🎂 The whole sky was celebrating on the night you were born, and I wanted to give you a little corner of the internet that belongs only to you.',
      'I went through our photos to build this, and I could not stop smiling. Diwali diyas, the Taj Mahal, rivers, forests, the sea, and you in the middle of every adventure. Somewhere in all those pictures I realised that you are the quiet hero of every single one.',
      'You never make a fuss about how much you do for us. The meals, the worries, the prayers, the early mornings. You make it all look easy, and I am only now learning how much love it takes.',
      'Thank you for believing in me when I was just a kid with big plans and no clue. Whatever I become, every degree and every job, a piece of it is yours.',
      'May this year bring you more trips, more sunsets, less worry, and every wish you whisper over the candles. Stay young, stay fearless, stay exactly as you are.',
    ],
    signoff: 'With all my love,',
    ps: 'आई, तुझ्यामुळेच आमचं घर “घर” आहे. वाढदिवसाच्या खूप खूप शुभेच्छा! 💛',
  },

  // 🎂 Final Surprise
  finale: {
    heading: 'One last surprise',
    hint: 'Close your eyes, make a wish, then tap each candle to blow it out.',
    candles: 5,
    doneTitle: 'वाढदिवसाच्या हार्दिक शुभेच्छा, आई! 🎉',
    doneText: 'Happy Birthday, Aai. May every wish come true.',
    video: 'video/message.mp4',
    videoPoster: 'video/poster.jpg',
  },

  // 🎵 Background music (starts when she taps Enter). To use your own song, replace
  // public/music/aai-lullaby.mp3 with an MP3 of the same name, or change src below.
  music: {
    src: 'music/aai-lullaby.mp3',
    volume: 0.45,
  },
}
