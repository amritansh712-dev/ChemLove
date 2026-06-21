function params() {
  return new URLSearchParams(window.location.search);
}

function chapterUrl(chapter) {
  return `chapter.html?id=${encodeURIComponent(chapter.id)}`;
}

function topicUrl(chapter, topic) {
  return `subtopic.html?chapter=${encodeURIComponent(chapter.id)}&topic=${encodeURIComponent(topic[0])}`;
}

function originalUrl(chapter, topic) {
  if (!topic || topic[0] === "overview") {
    return chapter.file;
  }
  return `${chapter.file}#${topic[0]}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderShell(activeChapterId, activeTopicId) {
  const nav = document.querySelector("[data-sidebar]");
  if (!nav) return;

  nav.innerHTML = `
    <div class="sidebar-title">All Class 9 Content</div>
    ${chapters.map((chapter) => `
      <div class="nav-chapter ${chapter.id === activeChapterId ? "active" : ""}">
        <a href="${chapterUrl(chapter)}">
          <span class="num">${chapter.number}</span>
          <span>${escapeHtml(chapter.title)}</span>
        </a>
        <div class="nav-topic">
          ${chapter.topics.map((topic) => `
            <a class="${chapter.id === activeChapterId && topic[0] === activeTopicId ? "active" : ""}" href="${topicUrl(chapter, topic)}">${escapeHtml(topic[1])}</a>
          `).join("")}
        </div>
      </div>
    `).join("")}
  `;

  const toggle = document.querySelector("[data-nav-toggle]");
  const overlay = document.querySelector("[data-overlay]");
  if (toggle) {
    toggle.addEventListener("click", () => document.body.classList.toggle("nav-open"));
  }
  if (overlay) {
    overlay.addEventListener("click", () => document.body.classList.remove("nav-open"));
  }
}

function setTotals() {
  const chapterCount = document.querySelector("[data-chapter-count]");
  const topicCount = document.querySelector("[data-topic-count]");
  if (chapterCount) chapterCount.textContent = chapters.length;
  if (topicCount) topicCount.textContent = chapters.reduce((total, chapter) => total + chapter.topics.length, 0);
}

function renderHome() {
  renderShell();
  setTotals();
  const grid = document.querySelector("[data-chapter-grid]");
  if (!grid) return;
  grid.innerHTML = chapters.map((chapter) => `
    <a class="chapter-card" href="${chapterUrl(chapter)}">
      <div class="card-top">
        <span class="num">${chapter.number}</span>
        <span class="badge">${escapeHtml(chapter.area)}</span>
      </div>
      <h3>${escapeHtml(chapter.title)}</h3>
      <p>${escapeHtml(chapter.summary)}</p>
      <div class="card-foot">
        <span>${chapter.topics.length} subtopics</span>
        <span>Open</span>
      </div>
    </a>
  `).join("");
}

function renderChapter() {
  const id = params().get("id");
  const chapter = getChapter(id);
  renderShell(chapter.id);
  document.title = `${chapter.title} | Class 9`;

  document.querySelector("[data-crumb-current]").textContent = chapter.title;
  document.querySelector("[data-title]").innerHTML = `${escapeHtml(chapter.title).replace(" and ", " <span>and</span> ")}`;
  document.querySelector("[data-summary]").textContent = chapter.summary;
  document.querySelector("[data-area]").textContent = chapter.area;
  document.querySelector("[data-count]").textContent = `${chapter.topics.length} subtopics`;
  document.querySelectorAll("[data-original]").forEach((link) => {
    link.href = chapter.file;
  });

  const grid = document.querySelector("[data-topic-grid]");
  grid.innerHTML = chapter.topics.map((topic, index) => `
    <a class="topic-card" href="${topicUrl(chapter, topic)}">
      <div class="card-top">
        <span class="num">${index + 1}</span>
        <span class="badge">Subtopic</span>
      </div>
      <h3>${escapeHtml(topic[1])}</h3>
      <p>Open this focused subtopic page, with the full original interactive chapter available beside it.</p>
      <div class="card-foot">
        <span>Study page</span>
        <span>Go</span>
      </div>
    </a>
  `).join("");
}

function renderSubtopic() {
  const chapter = getChapter(params().get("chapter"));
  const topic = getTopic(chapter, params().get("topic"));
  const topicId = topic[0];

  renderShell(chapter.id, topicId);
  document.title = `${topic[1]} | ${chapter.title}`;
  document.querySelector("[data-crumb-chapter]").href = chapterUrl(chapter);
  document.querySelector("[data-crumb-chapter]").textContent = chapter.title;
  document.querySelector("[data-crumb-current]").textContent = topic[1];
  document.querySelector("[data-title]").innerHTML = `${escapeHtml(topic[1])}`;
  document.querySelector("[data-summary]").textContent = `Focused page for ${topic[1]} from ${chapter.title}. Use the sidebar to jump across the complete Class 9 structure.`;
  document.querySelectorAll("[data-original]").forEach((link) => {
    link.href = originalUrl(chapter, topic);
  });
  document.querySelector("[data-frame]").src = originalUrl(chapter, topic);
  document.querySelector("[data-frame-label]").textContent = `${chapter.file}${topicId === "overview" ? "" : `#${topicId}`}`;

  const next = nextTopic(chapter, topicId);
  const prev = previousTopic(chapter, topicId);
  document.querySelector("[data-prev]").href = prev ? topicUrl(prev.chapter, prev.topic) : chapterUrl(chapter);
  document.querySelector("[data-prev]").textContent = prev ? `Previous: ${prev.topic[1]}` : "Back to chapter";
  document.querySelector("[data-next]").href = next ? topicUrl(next.chapter, next.topic) : "index.html";
  document.querySelector("[data-next]").textContent = next ? `Next: ${next.topic[1]}` : "Back to home";
}

function previousTopic(chapter, topicId) {
  const chapterIndex = chapters.findIndex((item) => item.id === chapter.id);
  const topicIndex = chapter.topics.findIndex(([id]) => id === topicId);
  if (topicIndex > 0) return { chapter, topic: chapter.topics[topicIndex - 1] };
  const previousChapter = chapters[chapterIndex - 1];
  if (!previousChapter) return null;
  return { chapter: previousChapter, topic: previousChapter.topics[previousChapter.topics.length - 1] };
}

function nextTopic(chapter, topicId) {
  const chapterIndex = chapters.findIndex((item) => item.id === chapter.id);
  const topicIndex = chapter.topics.findIndex(([id]) => id === topicId);
  if (topicIndex >= 0 && topicIndex < chapter.topics.length - 1) {
    return { chapter, topic: chapter.topics[topicIndex + 1] };
  }
  const nextChapter = chapters[chapterIndex + 1];
  if (!nextChapter) return null;
  return { chapter: nextChapter, topic: nextChapter.topics[0] };
}
