/*
  BARBAS CUTS — λίστα βίντεο
  ---------------------------------------------
  Για νέο βίντεο, πρόσθεσε μια γραμμή στην κατάλληλη κατηγορία:
    { id: "WISTIA_ID", title: "Τίτλος", w: 960, h: 540 },
  - id: το ID του Wistia (π.χ. από https://fast.wistia.net/embed/iframe/ID)
  - thumb: το ID της εικόνας (προαιρετικό — αν λείπει, παίρνει αυτόματα εικόνα από το Wistia)
  - w / h: διαστάσεις του βίντεο (για τη σωστή αναλογία)
  - link: (προαιρετικό) link που εμφανίζεται υπογραμμισμένο κάτω από το βίντεο, π.χ. το TikTok
  - youtube: (αντί για id) το ID ενός βίντεο YouTube, π.χ. από https://www.youtube.com/watch?v=ID
  - linkText: (προαιρετικό) το κείμενο του link — αν λείπει γράφει "TikTok link"
  Κατηγορία χωρίς βίντεο δεν εμφανίζεται στο site.
*/
window.CATEGORIES = [
  {
    slug: "social",
    short: "Social",
    title: "Social Media Edits",
    vertical: true,
    videos: [
      { id: "mwklhx9a7g", thumb: "1de0ce55ab1a5558e8d4e053f3132663", title: "Investing Is Simple", w: 720, h: 1280, duration: 24 },
      { id: "vjqwrp7sds", thumb: "e436f6178c07dc7e00e04edca91de953fdc39233", title: "TikTok Edit for a Radio Producer", link: "https://www.tiktok.com/@giannistsitouris/video/7718796121614634262", w: 720, h: 1280, duration: 40 },
      { id: "kom720aoa8", thumb: "8260c98ea928a2129cbb7971bdb3f654", title: "Why Most People Stay Broke", w: 720, h: 1280, duration: 27 },
    ],
  },
  {
    slug: "youtube",
    short: "YouTube",
    title: "YouTube Edits",
    videos: [
      { id: "l5psxqumg9", thumb: "4017d295dc9dc1fcd2365cc2e8462ae5493f07b4", title: "The Example That Will Expose the True Value of Money", w: 960, h: 540, duration: 55 },
    ],
  },
  {
    slug: "film",
    short: "Film",
    title: "Film Editing Projects",
    videos: [
      { id: "5ky4iq81db", thumb: "bda2d9e5bc98937d3aa62ae59e509e15", title: "Annabelle: Creation — Horror Trailer", w: 960, h: 400, duration: 62 },
      { id: "htupyr541g", thumb: "0b2c866fab3e7d4887e48399d0f88c93d738a4ac", title: "Determined — Action Teaser", w: 960, h: 540, duration: 32 },
      { id: "vwksmtbxpo", thumb: "910f25b520e740bef4bdb131b1ab3466636db75c", title: "Eye for an Eye — Action Teaser", w: 960, h: 540, duration: 29 },
    ],
  },
  {
    slug: "sound",
    short: "Sound",
    title: "Sound Design & Film Scoring Projects",
    videos: [
      { youtube: "JlLdsY_rcEk", title: "MasqeD", w: 16, h: 9, duration: 331 },
    ],
  },
  {
    slug: "scoring",
    short: "Scoring",
    title: "Film Scoring Projects",
    videos: [],
  },
];
