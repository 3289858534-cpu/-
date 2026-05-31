const TMDB_API_KEY = "4b491072d0fea0ad42f4a223d84f7f13";
const SEARCH_PROXY = "/.netlify/functions/search";
const FETCH_TIMEOUT = 6500;

const bananaImages = {
  5: "assets/bananas/banana-5.png",
  4: "assets/bananas/banana-4.png",
  3: "assets/bananas/banana-3.png",
  2: "assets/bananas/banana-2.png",
  1: "assets/bananas/banana-1.png",
};

const fallbackWorks = [
  {
    source: "local",
    sourceId: "chungking-express",
    type: "film",
    title: "重庆森林",
    originalTitle: "Chungking Express",
    year: "1994",
    creator: "王家卫",
    cast: "林青霞, 金城武, 梁朝伟, 王菲",
    director: "王家卫",
    genre: "剧情 / 爱情",
    runtime: 102,
    countries: "中国香港",
    publicRating: "8.1",
    coverUrl: "",
    backdropUrl: "",
    overview: "两个失恋警察和两个神秘女性在城市夜色里短暂交错。",
    companies: "泽东电影公司",
    releaseDate: "1994-07-14",
    status: "Released",
    language: "粤语",
    crew: "王家卫 / 杜可风 / 张叔平",
  },
  {
    source: "local",
    sourceId: "norwegian-wood",
    type: "book",
    title: "挪威的森林",
    originalTitle: "ノルウェイの森",
    year: "1987",
    creator: "村上春树",
    cast: "村上春树",
    genre: "小说 / 文学",
    publicRating: "-",
    coverUrl: "",
    overview: "关于青春、失去和记忆的长篇小说。",
  },
  {
    source: "local",
    sourceId: "loveless",
    type: "music",
      title: "Loveless",
    originalTitle: "Loveless",
    year: "1991",
    creator: "My Bloody Valentine",
    cast: "My Bloody Valentine",
    genre: "Shoegaze / Alternative",
      publicRating: "-",
      coverUrl: "",
      overview: "噪音、旋律和失真的墙。",
      tracks: "Only Shallow / Loomer / Touched / To Here Knows When / When You Sleep",
  },
];

const letterLibrary = [
  {
    body: "打牌。",
    sign: "胡适日记",
  },
  {
    body: "喜欢你喜欢到全世界森林里的老虎都融化成黄油。",
    sign: "村上春树《挪威的森林》",
  },
  {
    body: "变成了一只巨大的甲虫。",
    sign: "卡夫卡《变形记》",
  },
  {
    body: "生而为人，我很抱歉。",
    sign: "太宰治相关名句",
  },
  {
    body: "不知道从什么时候开始，在什么东西上面都有个日期。",
    sign: "电影《重庆森林》",
  },
  {
    body: "今天也没有什么特别的事。",
    sign: "小津安二郎日记相关摘句",
  },
  {
    body: "人类的悲欢并不相通。",
    sign: "鲁迅《而已集》",
  },
  {
    body: "如果第一幕里墙上挂着枪，后面就应该开火。",
    sign: "契诃夫相关戏剧原则",
  },
];

const defaultArchives = [
  { id: "film", name: "影", type: "film", locked: true },
  { id: "book", name: "书", type: "book", locked: true },
  { id: "music", name: "音", type: "music", locked: true },
];

const state = {
  selectedPaper: "plain",
  selectedWork: fallbackWorks[0],
  score: Number(localStorage.getItem("bananalog_current_score") || "5"),
  profile: JSON.parse(localStorage.getItem("bananalog_profile") || "{\"name\":\"BANANALOG\",\"avatar\":\"\",\"code\":\"\"}"),
  tips: JSON.parse(localStorage.getItem("bananalog_tips") || "[]"),
  ratings: JSON.parse(localStorage.getItem("bananalog_ratings") || "[]"),
  letters: JSON.parse(localStorage.getItem("bananalog_letters") || "[]"),
  archives: JSON.parse(localStorage.getItem("bananalog_archives") || "[]"),
  activeArchiveId: localStorage.getItem("bananalog_active_archive") || "film",
  pendingMedia: [],
  pendingMusic: null,
};

const $ = (selector) => document.querySelector(selector);
const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");
const paperButtons = document.querySelectorAll(".paper");
const splashScreen = $("#splashScreen");
const screenTip = $("#screen-tip");
const screenSearch = $("#screen-search");
const composer = $("#composer");
const tipFeed = $("#tipFeed");
const newTipButton = $("#newTipButton");
const tipBackButton = $("#tipBackButton");
const tipTitleInput = $("#tipTitleInput");
const tipInput = $("#tipInput");
const sendTip = $("#sendTip");
const workList = $("#workList");
const workSearch = $("#workSearch");
const workSearchForm = $("#workSearchForm");
const selectedTitle = $("#selectedTitle");
const detailPanel = $("#detailPanel");
const bananaPicker = $("#bananaPicker");
const ratingNote = $("#ratingNote");
const saveRating = $("#saveRating");
const archiveSelect = $("#archiveSelect");
const tipTotal = $("#tipTotal");
const ratingTotal = $("#ratingTotal");
const avgScore = $("#avgScore");
const tipHistory = $("#tipHistory");
const ratingHistory = $("#ratingHistory");
const archiveBoxes = $("#archiveBoxes");
const archiveNameInput = $("#archiveNameInput");
const createArchiveButton = $("#createArchiveButton");
const imageButton = $("#imageButton");
const videoButton = $("#videoButton");
const musicButton = $("#musicButton");
const imageInput = $("#imageInput");
const videoInput = $("#videoInput");
const attachmentPreview = $("#attachmentPreview");
const musicPanel = $("#musicPanel");
const musicSearchInput = $("#musicSearchInput");
const musicResults = $("#musicResults");
const profileAvatarButton = $("#profileAvatarButton");
const profileAvatarInput = $("#profileAvatarInput");
const profileAvatarPreview = $("#profileAvatarPreview");
const profileNameInput = $("#profileNameInput");
const saveProfileButton = $("#saveProfileButton");
const posterModal = $("#posterModal");
const posterModalImage = $("#posterModalImage");
const posterModalClose = $("#posterModalClose");
const userCodeText = $("#userCodeText");
const inboxTab = $("#inboxTab");
const writeTab = $("#writeTab");
const inboxPanel = $("#inboxPanel");
const writePanel = $("#writePanel");
const receiveLetterButton = $("#receiveLetterButton");
const letterInbox = $("#letterInbox");
const directLetterMode = $("#directLetterMode");
const randomLetterMode = $("#randomLetterMode");
const letterToInput = $("#letterToInput");
const letterTitleInput = $("#letterTitleInput");
const letterBodyInput = $("#letterBodyInput");
const letterSignInput = $("#letterSignInput");
const letterLinkInput = $("#letterLinkInput");
const letterImageButton = $("#letterImageButton");
const letterVideoButton = $("#letterVideoButton");
const letterMusicButton = $("#letterMusicButton");
const letterImageInput = $("#letterImageInput");
const letterVideoInput = $("#letterVideoInput");
const letterAttachmentPreview = $("#letterAttachmentPreview");
const sendLetterButton = $("#sendLetterButton");

let musicSearchTimer = null;
let dbPromise = null;
let letterMode = "direct";
let pendingLetterMedia = [];
let pendingLetterMusic = null;

async function fetchWithTimeout(url, options = {}, timeout = FETCH_TIMEOUT) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeout);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

async function searchProxy(query) {
  if (location.protocol === "file:") return [];
  const url = new URL(SEARCH_PROXY, location.origin);
  url.searchParams.set("query", query);
  const response = await fetchWithTimeout(url, {}, 9000);
  if (!response.ok) return [];
  const data = await response.json();
  return Array.isArray(data.results) ? data.results : [];
}

function saveCore() {
  localStorage.setItem("bananalog_tips", JSON.stringify(state.tips));
  localStorage.setItem("bananalog_ratings", JSON.stringify(state.ratings));
  localStorage.setItem("bananalog_letters", JSON.stringify(state.letters));
  localStorage.setItem("bananalog_archives", JSON.stringify(state.archives));
  localStorage.setItem("bananalog_active_archive", state.activeArchiveId);
  localStorage.setItem("bananalog_profile", JSON.stringify(state.profile));
  localStorage.setItem("bananalog_current_score", String(state.score));
}

function allArchives() {
  return [...defaultArchives, ...state.archives];
}

function ensureUserCode() {
  if (state.profile.code) return;
  state.profile.code = String(Math.floor(1 + Math.random() * 9999)).padStart(4, "0");
  saveCore();
}

function openMediaDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open("bananalog-media", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("media", { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return dbPromise;
}

async function storeMedia(file, type) {
  const db = await openMediaDb();
  const media = {
    id: crypto.randomUUID(),
    type,
    name: file.name,
    mime: file.type,
    createdAt: new Date().toISOString(),
    blob: file,
  };
  await new Promise((resolve, reject) => {
    const tx = db.transaction("media", "readwrite");
    tx.objectStore("media").put(media);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  return { id: media.id, type: media.type, name: media.name, mime: media.mime };
}

async function getMedia(id) {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("media", "readonly");
    const request = tx.objectStore("media").get(id);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

function setDateText() {
  const now = new Date();
  $("#timeText").textContent = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  $("#dayText").textContent = now.toLocaleDateString("en-US", { weekday: "long" });
  $("#dateText").textContent = `${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;
  document.querySelectorAll(".paper-time")[0].textContent = $("#timeText").textContent;
}

function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle("active", screen.id === id));
  navItems.forEach((item) => item.classList.toggle("active", item.dataset.target === id));
  if (id === "screen-archive") renderArchive();
}

function normalizeScore(score) {
  return Math.max(1, Math.min(5, Math.round(Number(score) || 1)));
}

function typeLabel(type) {
  if (type === "film") return "影";
  if (type === "book") return "书";
  if (type === "music") return "音";
  return "档";
}

function archiveForType(type) {
  return defaultArchives.find((archive) => archive.type === type)?.id || "film";
}

function formatDate(value) {
  return new Date(value).toLocaleString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createCover(work, extraClass = "") {
  const cover = document.createElement(work.coverUrl ? "button" : "div");
  cover.className = `work-cover ${extraClass}`.trim();
  if (work.coverUrl) {
    cover.type = "button";
    cover.addEventListener("click", (event) => {
      event.stopPropagation();
      openPoster(work.coverUrl);
    });
  }
  if (work.coverUrl) {
    const image = document.createElement("img");
    image.src = work.coverUrl;
    image.alt = `${work.title} cover`;
    image.loading = "lazy";
    cover.append(image);
  } else {
    cover.textContent = typeLabel(work.type);
  }
  return cover;
}

function openPoster(url) {
  posterModalImage.src = url;
  posterModal.classList.add("open");
  posterModal.setAttribute("aria-hidden", "false");
}

function closePoster() {
  posterModal.classList.remove("open");
  posterModal.setAttribute("aria-hidden", "true");
  posterModalImage.src = "";
}

function createMetaLine(text) {
  const line = document.createElement("span");
  line.className = "work-meta-line";
  line.textContent = text || "资料待补";
  return line;
}

function createWorkCard(work) {
  const card = document.createElement("button");
  card.className = "work-card";
  card.type = "button";
  card.append(createCover(work));

  const info = document.createElement("div");
  info.className = "work-card-info";
  const title = document.createElement("strong");
  title.textContent = work.title;
  info.append(
    title,
    createMetaLine([work.originalTitle, work.year].filter(Boolean).join(" / ")),
    createMetaLine(work.cast || work.creator),
    createMetaLine([work.genre, work.countries].filter(Boolean).join(" / ")),
    createMetaLine(`大家的评分 ${work.publicRating || "-"}`),
  );
  card.append(info);
  card.addEventListener("click", () => openWorkDetail(work));
  return card;
}

function renderWorkStatus(message) {
  workList.innerHTML = "";
  const item = document.createElement("article");
  item.className = "work-empty";
  item.textContent = message;
  workList.append(item);
}

function renderWorks(items) {
  screenSearch.classList.remove("search-detail-mode");
  workList.innerHTML = "";
  detailPanel.innerHTML = "";
  if (!items.length) {
    renderWorkStatus("没有找到，换一个词试试。");
    return;
  }
  items.forEach((work) => workList.append(createWorkCard(work)));
}

function detailRow(label, value) {
  if (!value) return null;
  const item = document.createElement("li");
  item.textContent = `${label} ${value}`;
  return item;
}

function renderDetailSection(title, rows) {
  const validRows = rows.filter(Boolean);
  if (!validRows.length) return null;
  const section = document.createElement("section");
  section.className = "detail-section";
  const heading = document.createElement("h4");
  heading.textContent = title;
  const list = document.createElement("ul");
  validRows.forEach((row) => list.append(row));
  section.append(heading, list);
  return section;
}

function openWorkDetail(work) {
  state.selectedWork = work;
  selectedTitle.textContent = work.title;
  archiveSelect.value = archiveForType(work.type);
  screenSearch.classList.add("search-detail-mode");
  detailPanel.innerHTML = "";

  const shell = document.createElement("article");
  shell.className = "douban-detail";
  const back = document.createElement("button");
  back.className = "detail-back";
  back.type = "button";
  back.textContent = "‹";
  back.addEventListener("click", () => screenSearch.classList.remove("search-detail-mode"));

  const main = document.createElement("section");
  main.className = "detail-main";
  main.append(createCover(work, "detail-cover"));

  const info = document.createElement("div");
  info.className = "detail-info";
  const title = document.createElement("h3");
  title.textContent = work.title;
  const original = document.createElement("p");
  original.className = "original-title";
  original.textContent = [work.originalTitle, work.year].filter(Boolean).join(" / ");
  const meta = document.createElement("p");
  meta.textContent = [work.countries, work.genre, work.runtime ? `${work.runtime} 分钟` : ""].filter(Boolean).join(" / ");
  const rating = document.createElement("div");
  rating.className = "public-rating-box";
  rating.innerHTML = `<span>大家的评分</span><strong>${work.publicRating || "-"}</strong><small>${work.source}</small>`;
  info.append(title, original, meta, rating);
  main.append(info);

  const overview = document.createElement("section");
  overview.className = "overview-box";
  const overviewTitle = document.createElement("h4");
  overviewTitle.textContent = work.type === "film" ? "剧情简介" : "资料简介";
  const overviewText = document.createElement("p");
  overviewText.textContent = work.overview || "暂无简介。";
  overview.append(overviewTitle, overviewText);

  shell.append(back, main, overview);

  const baseInfo = renderDetailSection("资料", [
    detailRow("中文名", work.title),
    detailRow("原名", work.originalTitle),
    detailRow("年份", work.year),
    detailRow("类型", work.genre),
    detailRow("国家/地区", work.countries),
    detailRow("语言", work.language),
    detailRow("上映日期", work.releaseDate),
    detailRow("状态", work.status),
  ]);
  const peopleInfo = renderDetailSection("人员", [
    detailRow("导演", work.director),
    detailRow("演员", work.cast),
    detailRow("职员", work.crew),
    detailRow("作者/艺人", work.creator),
  ]);
  const productionInfo = renderDetailSection("制作", [
    detailRow("发行公司", work.companies),
    detailRow("预算", work.budget),
    detailRow("票房", work.revenue),
    detailRow("资料来源", work.source),
    detailRow("更新方式", "每次搜索都会重新请求资料源"),
  ]);
  const bookInfo = renderDetailSection("书籍", [
    detailRow("摘要", work.summary),
    detailRow("目录", work.tableOfContents),
  ]);
  const musicInfo = renderDetailSection("音乐", [
    detailRow("曲目", work.tracks),
    detailRow("专辑类型", work.genre),
  ]);
  [baseInfo, peopleInfo, productionInfo, bookInfo, musicInfo].filter(Boolean).forEach((section) => shell.append(section));

  if (work.backdropUrl) {
    const still = document.createElement("section");
    still.className = "still-box";
    const image = document.createElement("img");
    image.src = work.backdropUrl;
    image.alt = `${work.title} still`;
    image.loading = "lazy";
    still.append(image);
    shell.append(still);
  }

  detailPanel.append(shell);
  renderBananaPicker();
}

function createBananaFallback(rating, index) {
  const fallback = document.createElement("span");
  fallback.className = `banana-fallback banana-fallback-${rating}`;
  fallback.textContent = "banana";
  fallback.style.animationDelay = `${index * 45}ms`;
  return fallback;
}

function renderBananaPicker() {
  bananaPicker.innerHTML = "";
  for (let score = 1; score <= 5; score += 1) {
    const button = document.createElement("button");
    button.className = "banana-choice";
    button.classList.toggle("active", score <= state.score);
    button.type = "button";
    button.setAttribute("aria-label", `${score} 分`);
    const image = document.createElement("img");
    image.src = score <= state.score ? bananaImages[state.score] : bananaImages[5];
    image.alt = `${score} 分香蕉`;
    image.onerror = () => image.replaceWith(createBananaFallback(state.score, score));
    button.append(image);
    button.addEventListener("click", () => {
      state.score = score;
      saveCore();
      renderBananaPicker();
      window.requestAnimationFrame(() => {
        [...bananaPicker.children].slice(0, score).forEach((item) => item.classList.add("just-picked"));
      });
    });
    bananaPicker.append(button);
  }
}

function resetComposer() {
  tipInput.value = "";
  tipTitleInput.value = "TODAY";
  state.pendingMedia = [];
  state.pendingMusic = null;
  musicSearchInput.value = "";
  musicPanel.classList.remove("open");
  renderAttachmentPreview();
}

function createMusicCard(music) {
  const card = document.createElement("article");
  card.className = "music-card";
  const title = document.createElement("strong");
  title.textContent = music.title;
  const meta = document.createElement("span");
  meta.textContent = [music.year, music.creator].filter(Boolean).join(" / ");
  card.append(title, meta);
  return card;
}

function createIdentityLine(profile = state.profile) {
  const line = document.createElement("div");
  line.className = "identity-line";
  const avatar = document.createElement("span");
  avatar.className = "identity-avatar";
  if (profile.avatar) {
    const image = document.createElement("img");
    image.src = profile.avatar;
    image.alt = profile.name || "avatar";
    avatar.append(image);
  }
  const name = document.createElement("span");
  name.textContent = profile.name || "BANANALOG";
  line.append(avatar, name);
  return line;
}

function renderAttachmentPreview() {
  attachmentPreview.innerHTML = "";
  state.pendingMedia.forEach((media) => {
    const card = document.createElement("article");
    card.className = "media-chip";
    card.textContent = media.type === "image" ? "图片" : "视频";
    const name = document.createElement("small");
    name.textContent = media.name;
    card.append(name);
    attachmentPreview.append(card);
  });
  if (state.pendingMusic) attachmentPreview.append(createMusicCard(state.pendingMusic));
}

async function handleMediaFile(file, type) {
  if (!file) return;
  const metadata = await storeMedia(file, type);
  state.pendingMedia.push(metadata);
  renderAttachmentPreview();
}

function renderTipFeed() {
  tipFeed.innerHTML = "";
  if (!state.tips.length) {
    const empty = document.createElement("article");
    empty.className = "tip-feed-card";
    empty.innerHTML = "<strong>TODAY</strong><p>今天还没有纸团</p>";
    tipFeed.append(empty);
    return;
  }
  state.tips.forEach((tip) => {
    const card = document.createElement("article");
    card.className = "tip-feed-card";
    const title = document.createElement("strong");
    title.textContent = tip.title || "TODAY";
    const body = document.createElement("p");
    body.textContent = tip.content || "一张没有文字的纸条。";
    const time = document.createElement("small");
    time.textContent = formatDate(tip.createdAt);
    card.append(createIdentityLine(tip.profile || state.profile), title, body);
    if (tip.music) card.append(createMusicCard(tip.music));
    card.append(time);
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-tip-button";
    deleteButton.type = "button";
    deleteButton.textContent = "⌫";
    deleteButton.setAttribute("aria-label", "delete tip");
    deleteButton.addEventListener("click", () => {
      state.tips = state.tips.filter((item) => item.id !== tip.id);
      saveCore();
      renderTipFeed();
      renderArchive();
    });
    card.append(deleteButton);
    tipFeed.append(card);
  });
}

function showTipComposer() {
  screenTip.classList.remove("tip-history-mode");
  composer.classList.add("open");
}

function showTipHistory() {
  screenTip.classList.add("tip-history-mode");
  renderTipFeed();
}

function sendCurrentTip() {
  const content = tipInput.value.trim();
  if (!content && !state.pendingMedia.length && !state.pendingMusic) return;
  const ball = document.createElement("div");
  ball.className = "crumple-ball";
  screenTip.append(ball);
  window.setTimeout(() => {
    ball.remove();
    state.tips.unshift({
      id: crypto.randomUUID(),
      title: tipTitleInput.value.trim() || "TODAY",
      content,
      paperStyle: state.selectedPaper,
      media: [...state.pendingMedia],
      music: state.pendingMusic,
      profile: { ...state.profile },
      createdAt: new Date().toISOString(),
    });
    resetComposer();
    saveCore();
    renderArchive();
    showTipHistory();
  }, 560);
}

async function renderMediaPreview(container, mediaMetadata) {
  const media = await getMedia(mediaMetadata.id);
  if (!media) return;
  const url = URL.createObjectURL(media.blob);
  if (media.type === "image") {
    const image = document.createElement("img");
    image.className = "archive-media";
    image.src = url;
    image.alt = media.name || "纸条图片";
    container.append(image);
    return;
  }
  const video = document.createElement("video");
  video.className = "archive-media";
  video.src = url;
  video.controls = true;
  video.preload = "metadata";
  container.append(video);
}

function renderArchiveControls() {
  const archives = allArchives();
  archiveSelect.innerHTML = "";
  archives.forEach((archive) => {
    const option = document.createElement("option");
    option.value = archive.id;
    option.textContent = archive.name;
    archiveSelect.append(option);
  });
  archiveSelect.value = archiveForType(state.selectedWork.type);

  archiveBoxes.innerHTML = "";
  archives.forEach((archive) => {
    const count = archive.locked
      ? state.ratings.filter((rating) => rating.type === archive.type).length
      : state.ratings.filter((rating) => rating.archiveId === archive.id).length;
    const button = document.createElement("button");
    button.className = "archive-box";
    button.type = "button";
    button.classList.toggle("active", state.activeArchiveId === archive.id);
    button.innerHTML = `<span class="box-lid"></span><strong>${archive.name}</strong><span>${count} items</span>`;
    button.addEventListener("click", () => {
      state.activeArchiveId = archive.id;
      saveCore();
      renderArchive();
    });
    archiveBoxes.append(button);
  });
}

function renderProfile() {
  ensureUserCode();
  userCodeText.textContent = `#${state.profile.code}`;
  profileNameInput.value = state.profile.name || "BANANALOG";
  profileAvatarPreview.innerHTML = "";
  if (state.profile.avatar) {
    const image = document.createElement("img");
    image.src = state.profile.avatar;
    image.alt = state.profile.name || "avatar";
    profileAvatarPreview.append(image);
  }
}

function renderLetterAttachments() {
  letterAttachmentPreview.innerHTML = "";
  pendingLetterMedia.forEach((media) => {
    const card = document.createElement("article");
    card.className = "media-chip";
    card.textContent = media.type === "image" ? "图片" : "视频";
    const name = document.createElement("small");
    name.textContent = media.name;
    card.append(name);
    letterAttachmentPreview.append(card);
  });
  if (pendingLetterMusic) letterAttachmentPreview.append(createMusicCard(pendingLetterMusic));
}

function setLetterTab(tab) {
  const inbox = tab === "inbox";
  inboxTab.classList.toggle("active", inbox);
  writeTab.classList.toggle("active", !inbox);
  inboxPanel.classList.toggle("active", inbox);
  writePanel.classList.toggle("active", !inbox);
}

function setLetterMode(mode) {
  letterMode = mode;
  directLetterMode.classList.toggle("active", mode === "direct");
  randomLetterMode.classList.toggle("active", mode === "random");
  letterToInput.style.display = mode === "direct" ? "block" : "none";
}

function renderLetters() {
  letterInbox.innerHTML = "";
  if (!state.letters.length) {
    letterInbox.innerHTML = '<article class="letter-card"><strong>空信箱</strong><p>点击“收一封信”，让一张纸慢慢落进来。</p><small>BANANALOG</small></article>';
    return;
  }
  state.letters.forEach((letter) => {
    const card = document.createElement("article");
    card.className = "letter-card";
    const body = document.createElement("p");
    body.textContent = letter.body || "";
    const sign = document.createElement("small");
    sign.textContent = `${letter.sign || "anonymous"} / ${formatDate(letter.createdAt)}`;
    card.append(body);
    if (letter.link) {
      const link = document.createElement("small");
      link.textContent = letter.link;
      card.append(link);
    }
    if (letter.music) card.append(createMusicCard(letter.music));
    if (Array.isArray(letter.media) && letter.media.length) {
      const media = document.createElement("small");
      media.textContent = letter.media.map((item) => `${item.type}: ${item.name}`).join(" / ");
      card.append(media);
    }
    card.append(sign);
    letterInbox.append(card);
  });
}

function receiveLibraryLetter() {
  const sample = letterLibrary[Math.floor(Math.random() * letterLibrary.length)];
  state.letters.unshift({
    id: crypto.randomUUID(),
    ...sample,
    to: state.profile.code,
    type: "library",
    createdAt: new Date().toISOString(),
  });
  saveCore();
  renderLetters();
}

function sendLetter() {
  const title = letterTitleInput.value.trim() || "无题";
  const body = letterBodyInput.value.trim();
  if (!body && !pendingLetterMedia.length && !letterLinkInput.value.trim()) return;
  state.letters.unshift({
    id: crypto.randomUUID(),
    title,
    body,
    sign: letterSignInput.value.trim() || state.profile.name || "BANANALOG",
    from: state.profile.code,
    to: letterMode === "direct" ? letterToInput.value.trim().replace("#", "") : "random",
    mode: letterMode,
    link: letterLinkInput.value.trim(),
    media: [...pendingLetterMedia],
    music: pendingLetterMusic,
    createdAt: new Date().toISOString(),
  });
  letterTitleInput.value = "";
  letterBodyInput.value = "";
  letterSignInput.value = "";
  letterLinkInput.value = "";
  pendingLetterMedia = [];
  pendingLetterMusic = null;
  renderLetterAttachments();
  saveCore();
  renderLetters();
  setLetterTab("inbox");
}

function ratingsForArchive(archive) {
  if (!archive) return [];
  if (archive.locked) return state.ratings.filter((rating) => rating.type === archive.type);
  return state.ratings.filter((rating) => rating.archiveId === archive.id);
}

async function renderArchive() {
  tipTotal.textContent = state.tips.length;
  ratingTotal.textContent = state.ratings.length;
  avgScore.textContent = state.ratings.length
    ? (state.ratings.reduce((sum, item) => sum + Number(item.score), 0) / state.ratings.length).toFixed(1)
    : "-";
  renderArchiveControls();

  const activeArchive = allArchives().find((archive) => archive.id === state.activeArchiveId) || defaultArchives[0];
  $("#activeArchiveTitle").textContent = activeArchive.name;
  ratingHistory.innerHTML = "";
  const selectedRatings = ratingsForArchive(activeArchive);
  if (!selectedRatings.length) {
    ratingHistory.innerHTML = '<article class="history-item">这里还空着。<small>empty box</small></article>';
    return;
  }
  selectedRatings.forEach((rating) => {
    const item = document.createElement("article");
    item.className = "history-item";
    item.append(createIdentityLine(rating.profile || state.profile));
    const title = document.createElement("strong");
    title.textContent = rating.work?.originalTitle ? `${rating.title} / ${rating.work.originalTitle}` : rating.title;
    const miniMeter = document.createElement("div");
    miniMeter.className = "banana-meter mini";
    const score = normalizeScore(rating.score);
    for (let i = 0; i < score; i += 1) {
      const image = document.createElement("img");
      image.className = "banana-icon";
      image.src = bananaImages[score];
      image.alt = `${score} 分香蕉`;
      image.onerror = () => image.replaceWith(createBananaFallback(score, i));
      miniMeter.append(image);
    }
    const note = document.createElement("div");
    note.textContent = rating.note || "没有余味。";
    const small = document.createElement("small");
    small.textContent = formatDate(rating.createdAt);
    item.append(title, miniMeter, note, small);
    ratingHistory.append(item);
  });
}

function filterFallbackWorks(keyword, source = fallbackWorks) {
  const text = keyword.trim().toLowerCase();
  return source.filter((work) => [work.title, work.originalTitle, work.creator, work.cast, work.genre, work.year]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .includes(text));
}

function includesCjk(text) {
  return /[\u3400-\u9fff]/.test(text);
}

function textBlob(item) {
  return [item.title, item.originalTitle, item.creator, item.cast, item.genre, item.year]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function relevantMusicResults(query, items) {
  const text = query.trim().toLowerCase();
  if (!text) return items;
  return items.filter((item) => {
    if (item.type !== "music") return true;
    const blob = textBlob(item);
    if (includesCjk(text)) return blob.includes(text);
    return text.split(/\s+/).filter(Boolean).some((word) => word.length > 1 && blob.includes(word));
  });
}

function money(value) {
  return Number(value) > 0 ? `$${Number(value).toLocaleString("en-US")}` : "";
}

async function movieDetail(movieId) {
  const detailUrl = new URL(`https://api.themoviedb.org/3/movie/${movieId}`);
  detailUrl.searchParams.set("api_key", TMDB_API_KEY);
  detailUrl.searchParams.set("language", "zh-CN");
  detailUrl.searchParams.set("append_to_response", "credits,release_dates");
  const detailResponse = await fetchWithTimeout(detailUrl, {}, 6500);
  return detailResponse.ok ? detailResponse.json() : {};
}

function movieToWork(movie, detail = {}) {
  const cast = detail.credits?.cast?.slice(0, 8).map((person) => person.name).join(", ") || "";
  const director = detail.credits?.crew?.find((person) => person.job === "Director")?.name || "";
  const crew = detail.credits?.crew?.slice(0, 10).map((person) => `${person.name}(${person.job})`).join(", ") || "";
  return {
    source: "tmdb",
    sourceId: movie.id,
    type: "film",
    title: movie.title || movie.original_title || "Untitled",
    originalTitle: movie.original_title || "",
    year: movie.release_date ? movie.release_date.slice(0, 4) : "----",
    creator: director || cast || "TMDB",
    cast,
    director,
    crew,
    genre: detail.genres?.slice(0, 4).map((item) => item.name).join(" / ") || "电影",
    runtime: detail.runtime || null,
    countries: detail.production_countries?.map((item) => item.name).join(" / ") || "",
    language: detail.spoken_languages?.map((item) => item.name).join(" / ") || "",
    releaseDate: detail.release_date || movie.release_date || "",
    status: detail.status || "",
    companies: detail.production_companies?.map((item) => item.name).join(" / ") || "",
    budget: money(detail.budget),
    revenue: money(detail.revenue),
    publicRating: typeof movie.vote_average === "number" ? movie.vote_average.toFixed(1) : "-",
    coverUrl: movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : "",
    backdropUrl: movie.backdrop_path ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}` : "",
    overview: movie.overview || detail.overview || "",
  };
}

async function searchMovies(query) {
  const url = new URL("https://api.themoviedb.org/3/search/movie");
  url.searchParams.set("api_key", TMDB_API_KEY);
  url.searchParams.set("query", query);
  url.searchParams.set("language", "zh-CN");
  url.searchParams.set("include_adult", "false");
  const response = await fetchWithTimeout(url);
  const titleMatches = [];
  if (!response.ok) return searchPeopleMovies(query);
  const data = await response.json();
  const titleWorks = await Promise.all((data.results || []).slice(0, 6).map(async (movie) => {
    try {
      return movieToWork(movie, await movieDetail(movie.id));
    } catch (error) {
      return movieToWork(movie, {});
    }
  }));
  titleMatches.push(...titleWorks);
  const personWorks = await searchPeopleMovies(query).catch(() => []);
  const merged = [...titleMatches, ...personWorks];
  return merged.filter((item, index) => merged.findIndex((existing) => existing.sourceId === item.sourceId) === index);
}

async function searchPeopleMovies(query) {
  const url = new URL("https://api.themoviedb.org/3/search/person");
  url.searchParams.set("api_key", TMDB_API_KEY);
  url.searchParams.set("query", query);
  url.searchParams.set("language", "zh-CN");
  url.searchParams.set("include_adult", "false");
  const response = await fetchWithTimeout(url, {}, 7000);
  if (!response.ok) return [];
  const data = await response.json();
  const people = (data.results || []).slice(0, 3);
  const movieMap = new Map();
  for (const person of people) {
    const creditUrl = new URL(`https://api.themoviedb.org/3/person/${person.id}/movie_credits`);
    creditUrl.searchParams.set("api_key", TMDB_API_KEY);
    creditUrl.searchParams.set("language", "zh-CN");
    const creditResponse = await fetchWithTimeout(creditUrl, {}, 7000).catch(() => null);
    if (!creditResponse?.ok) continue;
    const credits = await creditResponse.json();
    const directed = (credits.crew || []).filter((credit) => ["Director", "Writer", "Screenplay"].includes(credit.job));
    const acted = (credits.cast || []).slice(0, 8);
    [...directed, ...acted]
      .filter((movie) => movie.id && movie.poster_path)
      .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
      .slice(0, 8)
      .forEach((movie) => movieMap.set(movie.id, movie));
  }
  const movies = [...movieMap.values()].slice(0, 8);
  return Promise.all(movies.map(async (movie) => {
    try {
      return movieToWork(movie, await movieDetail(movie.id));
    } catch (error) {
      return movieToWork(movie, {});
    }
  }));
}

async function searchBooks(query) {
  const url = new URL("https://openlibrary.org/search.json");
  url.searchParams.set("q", query);
  url.searchParams.set("limit", "6");
  url.searchParams.set("fields", "key,title,author_name,first_publish_year,cover_i,subject,publisher,language");
  const response = await fetchWithTimeout(url);
  if (!response.ok) return [];
  const data = await response.json();
  return Promise.all((data.docs || []).slice(0, 6).map(async (book) => {
    const authors = Array.isArray(book.author_name) ? book.author_name.slice(0, 3).join(", ") : "";
    let detail = {};
    try {
      const detailResponse = await fetchWithTimeout(`https://openlibrary.org${book.key}.json`, {}, 4500);
      if (detailResponse.ok) detail = await detailResponse.json();
    } catch (error) {
      detail = {};
    }
    const description = typeof detail.description === "string"
      ? detail.description
      : detail.description?.value || "";
    const toc = Array.isArray(detail.table_of_contents)
      ? detail.table_of_contents.slice(0, 12).map((item) => item.title).filter(Boolean).join(" / ")
      : "";
    return {
      source: "openlibrary",
      sourceId: book.key,
      type: "book",
      title: book.title || "Untitled",
      originalTitle: "",
      year: book.first_publish_year ? String(book.first_publish_year) : "----",
      creator: authors || "Open Library",
      cast: authors,
      genre: Array.isArray(book.subject) ? book.subject.slice(0, 4).join(" / ") : "书籍",
      companies: Array.isArray(book.publisher) ? book.publisher.slice(0, 3).join(" / ") : "",
      language: Array.isArray(book.language) ? book.language.slice(0, 3).join(" / ") : "",
      publicRating: "-",
      coverUrl: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg` : "",
      overview: description,
      summary: description,
      tableOfContents: toc,
    };
  }));
}

async function coverArtUrl(id) {
  try {
    const response = await fetchWithTimeout(`https://coverartarchive.org/release-group/${id}`, {}, 4500);
    if (!response.ok) return "";
    const data = await response.json();
    return data.images?.[0]?.thumbnails?.large || data.images?.[0]?.image || "";
  } catch (error) {
    return "";
  }
}

async function musicTracks(id) {
  try {
    const url = new URL("https://musicbrainz.org/ws/2/release/");
    url.searchParams.set("query", `rgid:${id}`);
    url.searchParams.set("fmt", "json");
    url.searchParams.set("limit", "1");
    const response = await fetchWithTimeout(url, {}, 4500);
    if (!response.ok) return "";
    const data = await response.json();
    const releaseId = data.releases?.[0]?.id;
    if (!releaseId) return "";
    const detail = await fetchWithTimeout(`https://musicbrainz.org/ws/2/release/${releaseId}?inc=recordings&fmt=json`, {}, 4500);
    if (!detail.ok) return "";
    const release = await detail.json();
    return release.media?.flatMap((medium) => medium.tracks || [])
      .map((track) => track.title)
      .filter(Boolean)
      .slice(0, 18)
      .join(" / ") || "";
  } catch (error) {
    return "";
  }
}

async function searchMusicRemote(query) {
  const url = new URL("https://musicbrainz.org/ws/2/release-group/");
  url.searchParams.set("query", query);
  url.searchParams.set("fmt", "json");
  url.searchParams.set("limit", "6");
  const response = await fetchWithTimeout(url, {
    headers: {
      "User-Agent": "BANANALOG/0.1 (local prototype)",
    },
  });
  if (!response.ok) return [];
  const data = await response.json();
  return Promise.all((data["release-groups"] || []).slice(0, 6).map(async (release) => {
    const artists = release["artist-credit"]?.map((artist) => artist.name).join(", ") || "";
    return {
      source: "musicbrainz",
      sourceId: release.id,
      type: "music",
      title: release.title || "Untitled",
      originalTitle: "",
      year: release["first-release-date"] ? release["first-release-date"].slice(0, 4) : "----",
      creator: artists || "MusicBrainz",
      cast: artists,
      genre: release["primary-type"] || "音乐",
      publicRating: "-",
      coverUrl: await coverArtUrl(release.id),
      tracks: await musicTracks(release.id),
      overview: "",
    };
  }));
}

async function searchWorks(keyword) {
  const trimmed = keyword.trim();
  if (!trimmed) {
    await loadRecommendations();
    return;
  }
  renderWorkStatus("正在查找电影、书和音乐资料。");
  const cacheKey = `bananalog_search_${trimmed}`;
  const cached = JSON.parse(localStorage.getItem(cacheKey) || "[]");
  if (cached.length) renderWorks(cached);

  const results = [...cached];
  let hasRendered = cached.length > 0;
  const appendResults = (items) => {
    const cleanItems = relevantMusicResults(trimmed, items);
    if (!cleanItems.length) return;
    cleanItems.forEach((item) => {
      const id = `${item.source}:${item.sourceId}`;
      if (!results.some((existing) => `${existing.source}:${existing.sourceId}` === id)) results.push(item);
    });
    localStorage.setItem(cacheKey, JSON.stringify(results));
    renderWorks(results);
    hasRendered = true;
  };

  searchProxy(trimmed).then((items) => {
    appendResults(items);
    return items;
  }).then((items) => {
    if (items.length) return;
    searchMovies(trimmed).then(appendResults).catch(() => {});
    searchBooks(trimmed).then(appendResults).catch(() => {});
    searchMusicRemote(trimmed).then(appendResults).catch(() => {});
  }).catch(() => {
    searchMovies(trimmed).then(appendResults).catch(() => {});
    searchBooks(trimmed).then(appendResults).catch(() => {});
    searchMusicRemote(trimmed).then(appendResults).catch(() => {});
  });

  window.setTimeout(() => {
    if (!hasRendered) renderWorks(filterFallbackWorks(trimmed));
  }, 5200);
}

async function loadRecommendations() {
  renderWorkStatus("正在刷新推荐。");
  try {
    const proxied = await searchProxy("重庆森林");
    if (proxied.length) {
      renderWorks(proxied.slice(0, 3));
      return;
    }
    const settled = await Promise.allSettled([
      searchMovies("重庆森林"),
      searchBooks("挪威的森林"),
      searchMusicRemote("Loveless"),
    ]);
    const picks = settled.flatMap((item) => (item.status === "fulfilled" ? item.value.slice(0, 1) : []));
    renderWorks(picks.length ? picks : fallbackWorks);
  } catch (error) {
    renderWorks(fallbackWorks);
  }
}

function renderMusicResults(items) {
  musicResults.innerHTML = "";
  if (!items.length) {
    musicResults.innerHTML = '<article class="work-empty">没有找到音乐。</article>';
    return;
  }
  items.forEach((music) => {
    const button = document.createElement("button");
    button.className = "music-result";
    button.type = "button";
    const title = document.createElement("strong");
    title.textContent = music.title;
    const meta = document.createElement("span");
    meta.textContent = [music.year, music.creator].filter(Boolean).join(" / ");
    button.append(title, meta);
    button.addEventListener("click", () => {
      state.pendingMusic = music;
      musicPanel.classList.remove("open");
      renderAttachmentPreview();
    });
    musicResults.append(button);
  });
}

async function searchMusic(keyword) {
  const trimmed = keyword.trim();
  const localMusic = fallbackWorks.filter((work) => work.type === "music");
  if (!trimmed) {
    renderMusicResults(localMusic);
    return;
  }
  try {
    const results = await searchMusicRemote(trimmed);
    renderMusicResults(results.length ? results : filterFallbackWorks(trimmed, localMusic));
  } catch (error) {
    renderMusicResults(filterFallbackWorks(trimmed, localMusic));
  }
}

navItems.forEach((item) => item.addEventListener("click", () => showScreen(item.dataset.target)));
splashScreen.addEventListener("click", () => {
  splashScreen.classList.add("hidden");
});
paperButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.selectedPaper = button.dataset.style;
    paperButtons.forEach((paper) => paper.classList.toggle("selected", paper === button));
    composer.dataset.paperStyle = button.dataset.style;
    showTipComposer();
    tipInput.focus();
  });
});

newTipButton.addEventListener("click", showTipComposer);
tipBackButton.addEventListener("click", showTipHistory);
posterModalClose.addEventListener("click", closePoster);
posterModal.addEventListener("click", (event) => {
  if (event.target === posterModal) closePoster();
});
profileAvatarButton.addEventListener("click", () => profileAvatarInput.click());
profileAvatarInput.addEventListener("change", () => {
  const file = profileAvatarInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    state.profile.avatar = reader.result;
    saveCore();
    renderProfile();
    renderTipFeed();
    renderArchive();
  };
  reader.readAsDataURL(file);
  profileAvatarInput.value = "";
});
saveProfileButton.addEventListener("click", () => {
  state.profile.name = profileNameInput.value.trim() || "BANANALOG";
  saveCore();
  renderProfile();
  renderTipFeed();
  renderArchive();
});
inboxTab.addEventListener("click", () => setLetterTab("inbox"));
writeTab.addEventListener("click", () => setLetterTab("write"));
directLetterMode.addEventListener("click", () => setLetterMode("direct"));
randomLetterMode.addEventListener("click", () => setLetterMode("random"));
receiveLetterButton.addEventListener("click", receiveLibraryLetter);
sendLetterButton.addEventListener("click", sendLetter);
letterImageButton.addEventListener("click", () => letterImageInput.click());
letterVideoButton.addEventListener("click", () => letterVideoInput.click());
letterMusicButton.addEventListener("click", () => {
  pendingLetterMusic = fallbackWorks.find((work) => work.type === "music");
  renderLetterAttachments();
});
letterImageInput.addEventListener("change", async () => {
  const file = letterImageInput.files[0];
  if (file) pendingLetterMedia.push(await storeMedia(file, "image"));
  letterImageInput.value = "";
  renderLetterAttachments();
});
letterVideoInput.addEventListener("change", async () => {
  const file = letterVideoInput.files[0];
  if (file) pendingLetterMedia.push(await storeMedia(file, "video"));
  letterVideoInput.value = "";
  renderLetterAttachments();
});
imageButton.addEventListener("click", () => imageInput.click());
videoButton.addEventListener("click", () => videoInput.click());
musicButton.addEventListener("click", () => {
  musicPanel.classList.toggle("open");
  if (musicPanel.classList.contains("open")) {
    renderMusicResults(fallbackWorks.filter((work) => work.type === "music"));
    musicSearchInput.focus();
  }
});
imageInput.addEventListener("change", () => {
  handleMediaFile(imageInput.files[0], "image");
  imageInput.value = "";
});
videoInput.addEventListener("change", () => {
  handleMediaFile(videoInput.files[0], "video");
  videoInput.value = "";
});
musicSearchInput.addEventListener("input", () => {
  window.clearTimeout(musicSearchTimer);
  musicSearchTimer = window.setTimeout(() => searchMusic(musicSearchInput.value), 320);
});
sendTip.addEventListener("click", sendCurrentTip);
workSearchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchWorks(workSearch.value);
});
workSearch.addEventListener("input", () => {
  if (!workSearch.value.trim()) loadRecommendations();
});
createArchiveButton.addEventListener("click", () => {
  const name = archiveNameInput.value.trim();
  if (!name) return;
  const archive = { id: `custom-${crypto.randomUUID()}`, name, type: "custom", locked: false };
  state.archives.push(archive);
  state.activeArchiveId = archive.id;
  archiveNameInput.value = "";
  saveCore();
  renderArchive();
});
saveRating.addEventListener("click", () => {
  const archiveId = archiveSelect.value || archiveForType(state.selectedWork.type);
  state.ratings.unshift({
    title: state.selectedWork.title,
    type: state.selectedWork.type,
    source: state.selectedWork.source || "local",
    sourceId: state.selectedWork.sourceId || null,
    archiveId,
    score: normalizeScore(state.score),
    note: ratingNote.value.trim(),
    work: state.selectedWork,
    profile: { ...state.profile },
    createdAt: new Date().toISOString(),
  });
  ratingNote.value = "";
  state.activeArchiveId = archiveId;
  saveCore();
  renderArchive();
  showScreen("screen-archive");
});

setDateText();
composer.dataset.paperStyle = state.selectedPaper;
renderBananaPicker();
renderArchive();
renderAttachmentPreview();
renderTipFeed();
renderProfile();
loadRecommendations();
