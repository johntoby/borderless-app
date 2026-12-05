const verses = [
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
];

const state = {
  index: Math.floor(Math.random() * verses.length),
  view: "today",
  topic: null,
  saved: loadSaved(),
  visibleVerses: verses
};

const elements = {
  date: document.querySelector("#today-date"),
  day: document.querySelector("#day-number"),
  title: document.querySelector("#page-title"),
  intro: document.querySelector("#page-intro"),
  text: document.querySelector("#verse-text"),
  reference: document.querySelector("#verse-reference"),
  category: document.querySelector("#verse-category"),
  bookmark: document.querySelector("#bookmark-button"),
  count: document.querySelector("#verse-count"),
  savedCount: document.querySelector("#saved-count"),
  toast: document.querySelector("#toast"),
  card: document.querySelector(".verse-card"),
  reflection: document.querySelector(".reflection-row"),
  bottomNote: document.querySelector(".bottom-note")
};

function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem("borderless-saved-verses") || "[]");
    return Array.isArray(saved) ? saved.filter((index) => Number.isInteger(index) && index >= 0 && index < verses.length) : [];
  } catch (error) {
    console.warn("Saved verses could not be loaded from local storage.", error);
    return [];
  }
}

function saveSaved() {
  try {
    localStorage.setItem("borderless-saved-verses", JSON.stringify(state.saved));
  } catch (error) {
    console.warn("Saved verses could not be stored in local storage.", error);
    showToast("Your browser couldn't save this verse.");
  }
}

function getCurrentVerse() {
  return state.visibleVerses[state.index];
}

function updateSavedCount() {
  elements.savedCount.textContent = String(state.saved.length);
  elements.savedCount.classList.toggle("has-saved", state.saved.length > 0);
}

function renderVerse() {
  const verse = getCurrentVerse();
  if (!verse) return;

  elements.text.textContent = verse.text;
  elements.reference.textContent = verse.reference;
  elements.category.textContent = verse.category;
  elements.count.textContent = `${String(state.index + 1).padStart(2, "0")} / ${String(state.visibleVerses.length).padStart(2, "0")}`;
  const saved = state.saved.includes(verses.indexOf(verse));
  elements.bookmark.setAttribute("aria-pressed", String(saved));
  elements.bookmark.setAttribute("aria-label", saved ? "Remove saved verse" : "Save this verse");
}

function renderEmptyState() {
  elements.card.hidden = true;
  elements.reflection.hidden = true;
  elements.bottomNote.hidden = true;
  const existing = document.querySelector(".empty-state");
  if (existing) existing.remove();
  const empty = document.createElement("div");
  empty.className = "empty-state";
  empty.innerHTML = "<h2>No saved verses just yet.</h2><p>Save a verse that speaks to you and it will find a home here.</p>";
  elements.card.after(empty);
}

function render() {
  const savedView = state.view === "saved";
  state.visibleVerses = savedView
    ? state.saved.map((index) => verses[index]).filter(Boolean)
    : state.topic
      ? verses.filter((verse) => verse.category === state.topic)
      : verses;
  if (state.index >= state.visibleVerses.length) state.index = 0;

  const empty = document.querySelector(".empty-state");
  if (empty) empty.remove();
  elements.card.hidden = false;
  elements.reflection.hidden = false;
  elements.bottomNote.hidden = false;
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("is-active", item.dataset.view === state.view));
  document.querySelectorAll(".topic-item, .mobile-topic").forEach((item) => item.classList.toggle("is-active", item.dataset.topic === state.topic));
  elements.title.innerHTML = savedView ? "Kept close,<br /><em>for later.</em>" : state.topic ? `${state.topic},<br /><em>for today.</em>` : "A little light<br /><em>for today.</em>";
  elements.intro.textContent = savedView
    ? "The words you’ve chosen to keep close."
    : state.topic
      ? `A few words of ${state.topic.toLowerCase()} for wherever you are.`
      : "Words to meet you where you are, and carry you a little further.";

  if (state.visibleVerses.length === 0) {
    renderEmptyState();
    return;
  }
  renderVerse();
}

let toastTimer;
function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2300);
}

function moveVerse(direction) {
  if (!state.visibleVerses.length) return;
  state.index = (state.index + direction + state.visibleVerses.length) % state.visibleVerses.length;
  renderVerse();
}

function randomVerse() {
  if (state.visibleVerses.length < 2) {
    if (state.visibleVerses.length === 1) showToast("Here’s your verse for this moment.");
    return;
  }
  const next = Math.floor(Math.random() * (state.visibleVerses.length - 1));
  state.index = next >= state.index ? next + 1 : next;
  renderVerse();
}

function currentShareText() {
  const verse = getCurrentVerse();
  return `“${verse.text}” — ${verse.reference}`;
}

document.querySelector("#next-button").addEventListener("click", () => moveVerse(1));
document.querySelector("#previous-button").addEventListener("click", () => moveVerse(-1));
document.querySelector("#surprise-button").addEventListener("click", randomVerse);

elements.bookmark.addEventListener("click", () => {
  const verseIndex = verses.indexOf(getCurrentVerse());
  if (verseIndex < 0) return;
  if (state.saved.includes(verseIndex)) {
    state.saved = state.saved.filter((index) => index !== verseIndex);
    showToast("Removed from your saved verses.");
  } else {
    state.saved.push(verseIndex);
    showToast("Saved for a quieter moment.");
  }
  saveSaved();
  updateSavedCount();
  render();
});

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    state.view = item.dataset.view;
    state.topic = null;
    state.index = 0;
    render();
  });
});

document.querySelectorAll(".topic-item").forEach((item) => {
  item.addEventListener("click", () => {
    state.view = "today";
    state.topic = state.topic === item.dataset.topic ? null : item.dataset.topic;
    state.index = 0;
    render();
  });
});

document.querySelectorAll(".mobile-topic").forEach((item) => {
  item.addEventListener("click", () => {
    state.view = "today";
    state.topic = state.topic === item.dataset.topic ? null : item.dataset.topic;
    state.index = 0;
    render();
  });
});

document.querySelector("#copy-button").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(currentShareText());
    showToast("Verse copied to your clipboard.");
  } catch (error) {
    console.warn("Clipboard access was unavailable.", error);
    showToast("Clipboard access is unavailable in this browser.");
  }
});

document.querySelector("#share-button").addEventListener("click", async () => {
  const verseText = currentShareText();
  if (navigator.share) {
    try {
      await navigator.share({ title: "A little light for today · Borderless", text: verseText });
    } catch (error) {
      if (error.name !== "AbortError") {
        console.warn("The verse could not be shared.", error);
        showToast("Sharing isn't available right now.");
      }
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(verseText);
    showToast("Verse copied — share it with someone you love.");
  } catch (error) {
    console.warn("Clipboard access was unavailable.", error);
    showToast("Sharing and clipboard access are unavailable in this browser.");
  }
});

const today = new Date();
elements.date.textContent = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(today);
elements.day.textContent = String(today.getDate()).padStart(2, "0");
updateSavedCount();
render();
