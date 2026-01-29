const verses = [
  {
    text: "For God so loved the world that he gave his one and only Son.",
    ref: "John 3:16"
  },
  {
    text: "The Lord is my shepherd; I shall not want.",
    ref: "Psalm 23:1"
  },
  {
    text: "I can do all things through Christ who strengthens me.",
    ref: "Philippians 4:13"
  },
  {
    text: "Trust in the Lord with all your heart.",
    ref: "Proverbs 3:5"
  },
  {
    text: "The Lord is near to all who call on him.",
    ref: "Psalm 145:18"
  }
];

// Pick verse based on day (changes daily)
const today = new Date().getDate();
const verse = verses[today % verses.length];

document.getElementById("verse-text").textContent = verse.text;
document.getElementById("verse-ref").textContent = verse.ref;
