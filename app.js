// ============================================================
//  Vibe Social App — app.js
// ============================================================

// ===== DATA =====
const USERS = [
  { id: 1, name: 'Aria Chen',      handle: 'aria_dev',     initials: 'AC', gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)', verified: true  },
  { id: 2, name: 'Marcus Webb',    handle: 'marcuswebb',   initials: 'MW', gradient: 'linear-gradient(135deg,#0ea5e9,#38bdf8)', verified: false },
  { id: 3, name: 'Zara Okonkwo',  handle: 'zara.codes',   initials: 'ZO', gradient: 'linear-gradient(135deg,#22c55e,#86efac)', verified: true  },
  { id: 4, name: 'Dev Patel',      handle: 'devpatel_ux',  initials: 'DP', gradient: 'linear-gradient(135deg,#f59e0b,#fcd34d)', verified: false },
  { id: 5, name: 'Luna Park',      handle: 'lunadesigns',  initials: 'LP', gradient: 'linear-gradient(135deg,#ec4899,#f9a8d4)', verified: true  },
];

const SAMPLE_POSTS = [
  {
    id: 1, userId: 1,
    content: 'Just shipped a new feature using the Intersection Observer API — lazy loading images has never been smoother 🚀 The performance gains are wild.',
    time: '2m', likes: 142, comments: 28, reposts: 34, bookmarks: 19,
    tags: ['#webperf', '#javascript'],
    emoji: '🖼️',
  },
  {
    id: 2, userId: 3,
    content: 'Hot take: CSS Grid is underrated. I see so many devs reaching for JS libraries when a few lines of grid would solve the problem. Learn your tools 🎯',
    time: '18m', likes: 389, comments: 74, reposts: 112, bookmarks: 88,
    tags: ['#css', '#frontend'],
    emoji: null,
  },
  {
    id: 3, userId: 5,
    content: 'UI tip of the day: add a subtle box-shadow transition on hover instead of a hard border color change. It feels so much more polished ✨',
    time: '1h', likes: 261, comments: 41, reposts: 77, bookmarks: 55,
    tags: [],
    emoji: '💅',
  },
  {
    id: 4, userId: 2,
    content: 'Open sourced my CLI tool for auto-generating TypeScript types from JSON files. Check it out and drop a ⭐ if it helps!',
    time: '2h', likes: 93, comments: 17, reposts: 29, bookmarks: 42,
    tags: ['#typescript', '#opensource'],
    emoji: '🛠️',
  },
  {
    id: 5, userId: 4,
    content: 'Finally got around to reading "Designing Data-Intensive Applications". Three chapters in and my brain is already restructured. 10/10 recommend for every backend dev.',
    time: '4h', likes: 178, comments: 32, reposts: 56, bookmarks: 103,
    tags: ['#books', '#backend'],
    emoji: '📚',
  },
];

const NOTIFICATIONS = [
  { icon: '❤️', text: '<strong>Aria Chen</strong> liked your post about CSS animations.', time: '2m ago', unread: true },
  { icon: '🔁', text: '<strong>Dev Patel</strong> reposted your thread on TypeScript.', time: '15m ago', unread: true },
  { icon: '💬', text: '<strong>Zara Okonkwo</strong> replied: "This is exactly what I needed!"', time: '42m ago', unread: true },
  { icon: '👤', text: '<strong>Marcus Webb</strong> started following you.', time: '1h ago', unread: false },
  { icon: '⭐', text: 'Your post gained 100 likes! Keep it up 🎉', time: '2h ago', unread: false },
  { icon: '💬', text: '<strong>Luna Park</strong> mentioned you in a post.', time: '3h ago', unread: false },
];

const STORIES = [
  { user: USERS[0], emoji: '🚀', seen: false },
  { user: USERS[2], emoji: '🌿', seen: false },
  { user: USERS[4], emoji: '🎨', seen: true  },
  { user: USERS[1], emoji: '💻', seen: false },
  { user: USERS[3], emoji: '☕', seen: true  },
];

const TRENDING = [
  { cat: 'Technology', tag: '#TypeScript', count: '24.5K posts' },
  { cat: 'Design',     tag: '#UIDesign',   count: '18.2K posts' },
  { cat: 'Coding',     tag: '#100DaysOfCode', count: '41K posts' },
  { cat: 'Open Source',tag: '#GitHub',     count: '9.8K posts'  },
];

const EXPLORE_TILES = [
  { emoji: '🎨', label: 'Design' },
  { emoji: '💻', label: 'Tech' },
  { emoji: '🚀', label: 'Startups' },
  { emoji: '📸', label: 'Photography' },
  { emoji: '🎵', label: 'Music' },
  { emoji: '🌍', label: 'Travel' },
  { emoji: '📚', label: 'Books' },
  { emoji: '🎮', label: 'Gaming' },
];

// ===== STATE =====
let posts      = [...SAMPLE_POSTS];
let likedPosts = new Set();
let reposted   = new Set();
let bookmarks  = new Set();
let myPosts    = [];

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderStories();
  renderFeed();
  renderNotifications();
  renderExplore();
  renderRightSidebar();
});

// ===== RENDER STORIES =====
function renderStories() {
  const row = document.getElementById('storiesRow');
  // Add "Your story"
  row.innerHTML = `
    <div class="story-item" onclick="showToast('Story feature coming soon!')">
      <div class="story-ring">
        <div class="story-avatar" style="background:linear-gradient(135deg,#f97316,#ec4899)">+</div>
      </div>
      <div class="story-name">Your Story</div>
    </div>`;

  STORIES.forEach(s => {
    const el = document.createElement('div');
    el.className = 'story-item';
    el.onclick = () => showToast(`Viewing ${s.user.name}'s story`);
    el.innerHTML = `
      <div class="story-ring ${s.seen ? 'seen' : ''}">
        <div class="story-avatar" style="background:${s.user.gradient}">${s.user.initials}</div>
      </div>
      <div class="story-name">${s.user.name.split(' ')[0]}</div>`;
    row.appendChild(el);
  });
}

// ===== RENDER FEED =====
function renderFeed() {
  const feed = document.getElementById('postsFeed');
  feed.innerHTML = '';
  posts.forEach((p, i) => {
    feed.appendChild(createPostCard(p, i * 0.06));
  });
  document.getElementById('postCount').textContent = myPosts.length;
}

function createPostCard(post, delay = 0) {
  const user    = USERS.find(u => u.id === post.userId) || USERS[0];
  const liked   = likedPosts.has(post.id);
  const rep     = reposted.has(post.id);
  const bkm     = bookmarks.has(post.id);

  // Format content with tags
  let content = post.content;
  post.tags.forEach(tag => {
    content = content.replace(new RegExp(tag.replace('#','\\#'), 'g'),
      `<span class="post-tag">${tag}</span>`);
  });

  const card = document.createElement('div');
  card.className = 'post-card';
  card.style.animationDelay = delay + 's';
  card.dataset.id = post.id;

  card.innerHTML = `
    <div class="post-header">
      <div class="avatar" style="background:${user.gradient}">${user.initials}</div>
      <div class="post-meta">
        <div class="post-author">
          ${user.name}
          ${user.verified ? '<span class="verified">✔</span>' : ''}
        </div>
        <div class="post-handle-time">@${user.handle} · ${post.time}</div>
      </div>
      <button class="post-menu" onclick="showToast('Post options')">···</button>
    </div>
    ${post.emoji ? `<div class="post-image">${post.emoji}</div>` : ''}
    <div class="post-content">${content}</div>
    <div class="post-actions">
      <button class="action-btn ${liked ? 'liked' : ''}" onclick="toggleLike(${post.id}, this)">
        ${liked ? '❤️' : '🤍'} <span>${post.likes + (liked ? 1 : 0)}</span>
      </button>
      <button class="action-btn" onclick="showToast('Comments coming soon!')">
        💬 <span>${post.comments}</span>
      </button>
      <button class="action-btn ${rep ? 'reposted' : ''}" onclick="toggleRepost(${post.id}, this)">
        🔁 <span>${post.reposts + (rep ? 1 : 0)}</span>
      </button>
      <button class="action-btn ${bkm ? 'bookmarked' : ''}" onclick="toggleBookmark(${post.id}, this)">
        ${bkm ? '🔖' : '🏷️'} <span>${post.bookmarks + (bkm ? 1 : 0)}</span>
      </button>
    </div>`;

  return card;
}

// ===== INTERACTIONS =====
function toggleLike(id, btn) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  if (likedPosts.has(id)) {
    likedPosts.delete(id);
    btn.classList.remove('liked');
    btn.innerHTML = `🤍 <span>${post.likes}</span>`;
  } else {
    likedPosts.add(id);
    btn.classList.add('liked');
    btn.innerHTML = `❤️ <span>${post.likes + 1}</span>`;
    spawnHeart(btn);
  }
}

function toggleRepost(id, btn) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  if (reposted.has(id)) {
    reposted.delete(id);
    btn.classList.remove('reposted');
    btn.innerHTML = `🔁 <span>${post.reposts}</span>`;
    showToast('Removed repost');
  } else {
    reposted.add(id);
    btn.classList.add('reposted');
    btn.innerHTML = `🔁 <span>${post.reposts + 1}</span>`;
    showToast('Reposted!');
  }
}

function toggleBookmark(id, btn) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  if (bookmarks.has(id)) {
    bookmarks.delete(id);
    btn.classList.remove('bookmarked');
    btn.innerHTML = `🏷️ <span>${post.bookmarks}</span>`;
    showToast('Removed from saved');
  } else {
    bookmarks.add(id);
    btn.classList.add('bookmarked');
    btn.innerHTML = `🔖 <span>${post.bookmarks + 1}</span>`;
    showToast('Saved!');
  }
  renderBookmarks();
}

function spawnHeart(btn) {
  const heart = document.createElement('div');
  heart.textContent = '❤️';
  heart.style.cssText = `
    position:fixed;
    pointer-events:none;
    font-size:22px;
    z-index:999;
    animation:heartFloat 0.8s ease-out forwards;
  `;
  const rect = btn.getBoundingClientRect();
  heart.style.left = rect.left + rect.width/2 + 'px';
  heart.style.top  = rect.top + 'px';

  if (!document.getElementById('heartStyle')) {
    const style = document.createElement('style');
    style.id = 'heartStyle';
    style.textContent = `@keyframes heartFloat {
      from { transform:translateY(0) scale(1); opacity:1; }
      to   { transform:translateY(-60px) scale(1.5); opacity:0; }
    }`;
    document.head.appendChild(style);
  }

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 800);
}

// ===== SUBMIT POST =====
function submitPost() {
  const input = document.getElementById('composeInput');
  const text  = input.value.trim();
  if (!text) { showToast('Write something first!'); return; }
  addNewPost(text);
  input.value = '';
  input.style.height = 'auto';
}

function submitModalPost() {
  const input = document.getElementById('modalInput');
  const text  = input.value.trim();
  if (!text) { showToast('Write something first!'); return; }
  addNewPost(text);
  input.value = '';
  closeModal();
}

function addNewPost(text) {
  const newPost = {
    id: Date.now(),
    userId: 0, // "you"
    content: text,
    time: 'Just now',
    likes: 0, comments: 0, reposts: 0, bookmarks: 0,
    tags: [],
    emoji: null,
  };
  // Override user for "you"
  USERS.unshift({ id: 0, name: 'You', handle: 'yourhandle', initials: 'YO', gradient: 'linear-gradient(135deg,#f97316,#ec4899)', verified: false });

  posts.unshift(newPost);
  myPosts.unshift(newPost);

  renderFeed();
  renderBookmarks();
  document.getElementById('postCount').textContent = myPosts.length;
  showToast('✅ Post published!');
}

// ===== BOOKMARKS =====
function renderBookmarks() {
  const feed = document.getElementById('bookmarksFeed');
  feed.innerHTML = '';
  const saved = posts.filter(p => bookmarks.has(p.id));
  if (saved.length === 0) {
    feed.innerHTML = '<div style="padding:40px;text-align:center;color:var(--muted)">No saved posts yet</div>';
    return;
  }
  saved.forEach(p => feed.appendChild(createPostCard(p)));
}

// ===== NOTIFICATIONS =====
function renderNotifications() {
  const list = document.getElementById('notifList');
  list.innerHTML = '';
  NOTIFICATIONS.forEach((n, i) => {
    const el = document.createElement('div');
    el.className = 'notif-item ' + (n.unread ? 'unread' : '');
    el.style.animationDelay = (i * 0.06) + 's';
    el.innerHTML = `
      <div class="notif-icon">${n.icon}</div>
      <div class="notif-body">
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
      ${n.unread ? '<div class="unread-dot"></div>' : ''}`;
    list.appendChild(el);
  });
}

// ===== EXPLORE =====
function renderExplore() {
  // Tags
  const tags = document.getElementById('trendingTags');
  ['#JavaScript','#React','#UI/UX','#OpenSource','#CSS','#TypeScript','#NodeJS','#Python'].forEach(tag => {
    const pill = document.createElement('div');
    pill.className = 'tag-pill';
    pill.textContent = tag;
    pill.onclick = () => showToast(`Showing ${tag} posts`);
    tags.appendChild(pill);
  });

  // Grid
  const grid = document.getElementById('exploreGrid');
  EXPLORE_TILES.forEach(tile => {
    const el = document.createElement('div');
    el.className = 'explore-tile';
    el.style.background = `var(--surface2)`;
    el.innerHTML = `<span>${tile.emoji}</span><div class="tile-label">${tile.label}</div>`;
    el.onclick = () => showToast(`Exploring ${tile.label}`);
    grid.appendChild(el);
  });
}

function handleSearch(val) {
  if (!val.trim()) return;
  showToast(`Searching for "${val}"...`);
}

// ===== RIGHT SIDEBAR =====
function renderRightSidebar() {
  // Trending
  const tw = document.getElementById('trendingWidget');
  TRENDING.forEach(t => {
    tw.innerHTML += `
      <div class="trend-item">
        <div class="trend-cat">${t.cat}</div>
        <div class="trend-tag">${t.tag}</div>
        <div class="trend-count">${t.count}</div>
      </div>`;
  });

  // Follow
  const fw = document.getElementById('followWidget');
  USERS.slice(0, 3).forEach(u => {
    const el = document.createElement('div');
    el.className = 'follow-item';
    el.innerHTML = `
      <div class="avatar" style="background:${u.gradient};width:36px;height:36px;font-size:12px">${u.initials}</div>
      <div class="follow-info">
        <div class="follow-name">${u.name}</div>
        <div class="follow-handle">@${u.handle}</div>
      </div>
      <button class="follow-btn" onclick="handleFollow(this)">Follow</button>`;
    fw.appendChild(el);
  });
}

function handleFollow(btn) {
  if (btn.classList.contains('following')) {
    btn.classList.remove('following');
    btn.textContent = 'Follow';
    showToast('Unfollowed');
  } else {
    btn.classList.add('following');
    btn.textContent = 'Following';
    showToast('Following!');
  }
}

// ===== TAB SWITCHING =====
function switchTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.bn-item').forEach(b => b.classList.remove('active'));

  document.getElementById('tab-' + tab)?.classList.add('active');
  document.querySelector(`[data-tab="${tab}"]`)?.classList.add('active');

  if (tab === 'bookmarks') renderBookmarks();
  if (tab === 'profile')   renderProfileFeed();

  // Clear notif badge when visiting notifications
  if (tab === 'notifications') {
    document.getElementById('notifBadge').style.display = 'none';
  }

  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
}

function setFeedTab(btn, type) {
  document.querySelectorAll('.feed-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  showToast(`Showing ${type} posts`);
}

// ===== PROFILE FEED =====
function renderProfileFeed() {
  const feed = document.getElementById('profileFeed');
  feed.innerHTML = '';
  if (myPosts.length === 0) {
    feed.innerHTML = '<div style="padding:40px;text-align:center;color:var(--muted)">No posts yet. Share something!</div>';
    return;
  }
  myPosts.forEach(p => feed.appendChild(createPostCard(p)));
}

// ===== MODAL =====
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('modalInput').focus();
}

function closeModal(e) {
  if (!e || e.target === document.getElementById('modalOverlay')) {
    document.getElementById('modalOverlay').classList.remove('open');
  }
}

function addPoll() { showToast('Poll feature coming soon!'); }

// ===== SIDEBAR TOGGLE (mobile) =====
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ===== TOAST =====
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== AUTO-RESIZE TEXTAREA =====
function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}
