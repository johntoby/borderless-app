(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.BorderlessQuotes = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const verses = Object.freeze([
    { text: "The Lord is my shepherd; I shall not want.", reference: "Psalm 23:1 · KJV", category: "Peace" },
    { text: "Be still, and know that I am God.", reference: "Psalm 46:10 · KJV", category: "Peace" },
    { text: "I can do all things through Christ which strengtheneth me.", reference: "Philippians 4:13 · KJV", category: "Courage" },
    { text: "Be strong and of a good courage; be not afraid, neither be thou dismayed.", reference: "Joshua 1:9 · KJV", category: "Courage" },
    { text: "For I know the thoughts that I think toward you, saith the Lord, thoughts of peace, and not of evil, to give you an expected end.", reference: "Jeremiah 29:11 · KJV", category: "Hope" },
    { text: "Weeping may endure for a night, but joy cometh in the morning.", reference: "Psalm 30:5 · KJV", category: "Hope" },
    { text: "O give thanks unto the Lord; for he is good: for his mercy endureth for ever.", reference: "Psalm 107:1 · KJV", category: "Gratitude" },
    { text: "This is the day which the Lord hath made; we will rejoice and be glad in it.", reference: "Psalm 118:24 · KJV", category: "Gratitude" },
    { text: "And now abideth faith, hope, charity, these three; but the greatest of these is charity.", reference: "1 Corinthians 13:13 · KJV", category: "Love" },
    { text: "We love him, because he first loved us.", reference: "1 John 4:19 · KJV", category: "Love" },
    { text: "Cast thy burden upon the Lord, and he shall sustain thee.", reference: "Psalm 55:22 · KJV", category: "Peace" },
    { text: "The Lord is my light and my salvation; whom shall I fear?", reference: "Psalm 27:1 · KJV", category: "Courage" },
    { text: "Now the God of hope fill you with all joy and peace in believing.", reference: "Romans 15:13 · KJV", category: "Hope" },
    { text: "Every good gift and every perfect gift is from above.", reference: "James 1:17 · KJV", category: "Gratitude" },
    { text: "Let all your things be done with charity.", reference: "1 Corinthians 16:14 · KJV", category: "Love" }
  ].map((verse) => Object.freeze(verse)));

  function filterByCategory(collection, category) {
    return collection.filter((verse) => verse.category === category);
  }

  function chooseRandomIndex(length, currentIndex, random = Math.random) {
    if (!Number.isInteger(length) || length < 1) {
      throw new RangeError("length must be a positive integer");
    }
    if (!Number.isInteger(currentIndex) || currentIndex < 0 || currentIndex >= length) {
      throw new RangeError("currentIndex must point to an item in the collection");
    }
    if (length === 1) return 0;

    const sample = random();
    if (typeof sample !== "number" || sample < 0 || sample >= 1) {
      throw new RangeError("random must return a number in the range [0, 1)");
    }
    const candidate = Math.floor(sample * (length - 1));
    return candidate >= currentIndex ? candidate + 1 : candidate;
  }

  return Object.freeze({ verses, filterByCategory, chooseRandomIndex });
});
