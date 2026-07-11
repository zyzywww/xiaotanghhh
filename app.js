import { chapters, stars } from './memories.js';

const STORAGE_KEY = 'birthday-star-map-v1';
const OVERRIDE_KEY = 'birthday-star-map-content-v1';
const queryParams = new URLSearchParams(window.location.search);
const editMode = false;
const envelopePreviewMode = queryParams.get('preview') === 'envelope';
const finalPreviewMode = queryParams.get('preview') === 'final';
const totalStars = stars.length;
const elements = {
  topbar: document.querySelector('#topbar'),
  invite: document.querySelector('#invite-screen'),
  map: document.querySelector('#map-screen'),
  final: document.querySelector('#final-screen'),
  chapterMap: document.querySelector('#chapter-map'),
  progress: document.querySelector('#progress-pill'),
  begin: document.querySelector('#begin-btn'),
  home: document.querySelector('#home-btn'),
  reset: document.querySelector('#reset-btn'),
  backMap: document.querySelector('#back-map-btn'),
  restart: document.querySelector('#restart-btn'),
  music: document.querySelector('#music-btn'),
  backgroundAudio: document.querySelector('#background-audio'),
  memoryModal: document.querySelector('#memory-modal'),
  memoryPhoto: document.querySelector('#memory-photo'),
  memoryChapter: document.querySelector('#memory-chapter'),
  memoryNumber: document.querySelector('#memory-star-number'),
  memoryTitle: document.querySelector('#memory-title'),
  memoryText: document.querySelector('#memory-text'),
  memoryDone: document.querySelector('#memory-done-btn'),
  envelopeModal: document.querySelector('#envelope-modal'),
  envelopeStage: document.querySelector('#envelope-stage'),
  envelopeVisual: document.querySelector('#envelope-visual'),
  envelopeSeal: document.querySelector('#envelope-seal'),
  envelopeHint: document.querySelector('#envelope-hint'),
  envelopeContent: document.querySelector('#envelope-content'),
  envelopeKicker: document.querySelector('#envelope-kicker'),
  envelopeTitle: document.querySelector('#envelope-title'),
  envelopeLetter: document.querySelector('#envelope-letter'),
  voice: document.querySelector('#voice-audio'),
  voiceButton: document.querySelector('#voice-btn'),
  audioStatus: document.querySelector('#audio-status'),
  audioNote: document.querySelector('#audio-note'),
  envelopeDone: document.querySelector('#envelope-done-btn'),
  confirmModal: document.querySelector('#confirm-modal'),
  confirmCancel: document.querySelector('#confirm-cancel'),
  confirmReset: document.querySelector('#confirm-reset'),
  toast: document.querySelector('#toast'),
  editorTools: document.querySelector('#editor-tools'),
  saveEdits: document.querySelector('#save-edits-btn'),
  exportEdits: document.querySelector('#export-edits-btn'),
  clearEdits: document.querySelector('#clear-edits-btn'),
  editorStatus: document.querySelector('#editor-status')
};

const demoMode = queryParams.has('demo');
const demoCollected = envelopePreviewMode ? stars.filter((star) => star.chapterId === 'blessing').map((star) => star.id) : finalPreviewMode ? stars.map((star) => star.id) : [];
let state = demoMode ? { collected: demoCollected, envelopes: [], screen: finalPreviewMode ? 'final' : envelopePreviewMode ? 'map' : 'invite' } : loadState();
const contentOverrides = {};
applyContentOverrides();
renderStaticEditableText();
let activeStar = null;
let activeChapter = null;
let toastTimer = null;
let backgroundVolumeBeforeVoice = null;
const tapBurstImages = ['assets/images/tap-character-1.jpg', 'assets/images/tap-character-2.jpg'];
let tapBurstIndex = 0;

validateData();
bindEvents();
renderMap();
if (envelopePreviewMode) window.setTimeout(() => openEnvelope('blessing'), 0);
if (finalPreviewMode) window.setTimeout(() => showScreen('final'), 0);
if (editMode) {
  elements.editorTools.hidden = false;
  document.body.classList.add('edit-mode');
}

function validateData() {
  const chapterTotal = chapters.reduce((sum, chapter) => sum + chapter.starCount, 0);
  const errors = [];
  if (chapters.length !== 5) errors.push('章节数量必须是 5');
  if (stars.length !== 22) errors.push('星星数量必须是 22');
  if (chapterTotal !== stars.length) errors.push('章节星星数量总和不等于 22');
  chapters.forEach((chapter) => {
    const count = stars.filter((star) => star.chapterId === chapter.id).length;
    if (count !== chapter.starCount) errors.push(`${chapter.title} 的星星数量不一致`);
  });
  if (errors.length) console.error('[生日星光地图] 数据校验失败：', errors);
}

function loadState() {
  const fallback = { collected: [], envelopes: [], screen: 'invite' };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved) return fallback;
    return {
      collected: Array.isArray(saved.collected) ? saved.collected : [],
      envelopes: Array.isArray(saved.envelopes) ? saved.envelopes : [],
      screen: saved.screen === 'map' ? 'map' : 'invite'
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* private browsing fallback */ }
}

function bindEvents() {
  elements.begin.addEventListener('click', () => {
    showScreen('map');
    startBackgroundMusic();
  });
  elements.home.addEventListener('click', () => showScreen('map'));
  elements.backMap.addEventListener('click', () => showScreen('map'));
  elements.restart.addEventListener('click', () => showScreen('invite'));
  elements.reset.addEventListener('click', () => openModal('confirm-modal'));
  elements.confirmCancel.addEventListener('click', () => closeModal('confirm-modal'));
  elements.confirmReset.addEventListener('click', resetProgress);
  elements.memoryDone.addEventListener('click', finishMemory);
  elements.envelopeDone.addEventListener('click', finishEnvelope);
  elements.envelopeVisual.addEventListener('click', openEnvelopeAnimation);
  elements.voiceButton.addEventListener('click', toggleVoice);
  elements.voice.addEventListener('play', () => { duckBackgroundMusic(); elements.voiceButton.textContent = '❚❚'; elements.audioStatus.textContent = '正在播放我的语音'; });
  elements.voice.addEventListener('pause', () => { restoreBackgroundMusicVolume(); elements.voiceButton.textContent = '▶'; elements.audioStatus.textContent = '点击继续播放'; });
  elements.voice.addEventListener('ended', () => { elements.voiceButton.textContent = '↺'; elements.audioStatus.textContent = '再听一遍我的语音'; });
  elements.voice.addEventListener('error', () => { restoreBackgroundMusicVolume(); showAudioFallback(); });
  document.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', () => closeModal(button.dataset.closeModal)));
  [elements.memoryModal, elements.envelopeModal, elements.confirmModal].forEach((modal) => modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(modal.id); }));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') document.querySelectorAll('.modal-backdrop:not([hidden])').forEach((modal) => closeModal(modal.id)); });
  document.addEventListener('click', showTapBurst, { passive: true });
  elements.music.addEventListener('click', toggleMusic);
  elements.backgroundAudio.addEventListener('play', () => updateMusicButton(true));
  elements.backgroundAudio.addEventListener('pause', () => updateMusicButton(false));
  elements.backgroundAudio.addEventListener('error', () => showToast('背景音乐暂时无法加载，请检查音频文件。'));
  elements.saveEdits?.addEventListener('click', saveContentEdits);
  elements.exportEdits?.addEventListener('click', exportContentEdits);
  elements.clearEdits?.addEventListener('click', clearContentEdits);
}

function showTapBurst(event) {
  const layer = document.querySelector('#tap-burst-layer');
  if (!layer) return;
  const image = document.createElement('img');
  const edgePadding = Math.min(48, window.innerWidth * 0.12);
  const x = Math.min(Math.max(event.clientX, edgePadding), window.innerWidth - edgePadding);
  const y = Math.min(Math.max(event.clientY, edgePadding), window.innerHeight - edgePadding);
  image.className = 'tap-burst';
  image.src = tapBurstImages[tapBurstIndex % tapBurstImages.length];
  image.alt = '';
  image.style.left = `${x}px`;
  image.style.top = `${y}px`;
  tapBurstIndex += 1;
  image.addEventListener('animationend', () => image.remove(), { once: true });
  layer.append(image);
}

function showScreen(name) {
  const screens = { invite: elements.invite, map: elements.map, final: elements.final };
  Object.entries(screens).forEach(([key, screen]) => { screen.hidden = key !== name; screen.classList.toggle('is-active', key === name); });
  elements.topbar.classList.toggle('is-hidden', name === 'invite');
  state.screen = name;
  saveState();
  if (name === 'invite') resetBackgroundMusic();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (name === 'map') renderMap();
}

function renderMap() {
  const collectedCount = state.collected.length;
  elements.progress.textContent = `☆ ${collectedCount} / ${totalStars}`;
  elements.chapterMap.innerHTML = chapters.map((chapter, index) => {
    const unlocked = index === 0 || isChapterComplete(chapters[index - 1]);
    const complete = isChapterComplete(chapter);
    const chapterStars = stars.filter((star) => star.chapterId === chapter.id);
    const starsMarkup = chapterStars.map((star) => {
      const collected = state.collected.includes(star.id);
      return `<button class="star-button ${collected ? 'is-collected' : ''}" style="--chapter-accent:${chapter.accent}" data-star-id="${star.id}" ${unlocked || editMode ? '' : 'disabled'} aria-label="${collected ? '重新查看' : '发现'}：${star.title}"><span>${collected ? '✦' : '☆'}</span><small>${String(star.number).padStart(2, '0')}</small></button>`;
    }).join('');
    const chapterTitle = editable(chapter.title, `chapter:${chapter.id}:title`);
    const chapterSubtitle = editable(chapter.subtitle, `chapter:${chapter.id}:subtitle`);
    const envelopeMarkup = complete || editMode
      ? `<button class="envelope-button" data-chapter-id="${chapter.id}" type="button">✉️　${editMode && !complete ? '编辑' : '打开'}第 ${chapter.index} 封信 <span>→</span></button>`
      : `<p class="chapter-tip">${unlocked ? '点亮这里的星星，收集这一章的记忆' : '完成上一章后，这里会亮起来'}</p>`;
    return `<article class="chapter-card ${unlocked ? 'is-unlocked' : 'is-locked'} ${complete ? 'is-complete' : ''}" style="--chapter-accent:${chapter.accent}">
      <div class="chapter-marker">${complete ? '✓' : chapter.index}</div>
      <div class="chapter-heading"><div><p class="chapter-index">PART ${String(chapter.index).padStart(2, '0')}</p><h3>${chapterTitle}</h3><p>${chapterSubtitle}</p></div><span class="chapter-count">${chapterStars.filter((star) => state.collected.includes(star.id)).length}/${chapter.starCount} ☆</span></div>
      <div class="star-grid">${starsMarkup}</div>
      ${envelopeMarkup}
    </article>`;
  }).join('');
  elements.chapterMap.querySelectorAll('[data-star-id]').forEach((button) => button.addEventListener('click', () => openMemory(button.dataset.starId)));
  elements.chapterMap.querySelectorAll('[data-chapter-id]').forEach((button) => button.addEventListener('click', () => openEnvelope(button.dataset.chapterId)));
  document.querySelector('#map-finale-hint').hidden = !chapters.every(isChapterComplete);
}

function isChapterComplete(chapter) {
  return stars.filter((star) => star.chapterId === chapter.id).every((star) => state.collected.includes(star.id));
}

function openMemory(starId) {
  const star = stars.find((item) => item.id === starId);
  if (!star) return;
  activeStar = star;
  const chapter = chapters.find((item) => item.id === star.chapterId);
  elements.memoryChapter.textContent = chapter?.title || '我们的回忆';
  elements.memoryNumber.textContent = `☆ ${String(star.number).padStart(2, '0')}`;
  elements.memoryTitle.innerHTML = editable(star.title, `star:${star.id}:title`);
  elements.memoryText.innerHTML = editable(star.text, `star:${star.id}:text`);
  renderPhoto(star);
  elements.memoryDone.innerHTML = state.collected.includes(star.id) ? '再看一遍这颗星星 <span>↺</span>' : '把这颗星星收好 <span>✦</span>';
  openModal('memory-modal');
}

function renderPhoto(star) {
  elements.memoryPhoto.innerHTML = '';
  elements.memoryPhoto.style.aspectRatio = '9 / 16';
  if (star.image) {
    const image = document.createElement('img');
    image.alt = star.alt;
    image.addEventListener('load', () => {
      if (image.naturalWidth && image.naturalHeight) {
        elements.memoryPhoto.style.aspectRatio = `${image.naturalWidth} / ${image.naturalHeight}`;
      }
    }, { once: true });
    image.addEventListener('error', () => renderPhotoPlaceholder(star), { once: true });
    elements.memoryPhoto.append(image);
    image.src = star.image;
  } else renderPhotoPlaceholder(star);
}

function renderPhotoPlaceholder(star) {
  elements.memoryPhoto.innerHTML = `<span class="placeholder-star">☆</span><small>把你们的照片放进<br />assets/images 后会显示在这里</small><em>${star.alt}</em>`;
}

function finishMemory() {
  if (!activeStar) return;
  const wasCollected = state.collected.includes(activeStar.id);
  closeModal('memory-modal');
  if (wasCollected) return;
  state.collected.push(activeStar.id);
  saveState();
  renderMap();
  const chapter = chapters.find((item) => item.id === activeStar.chapterId);
  if (chapter && isChapterComplete(chapter)) {
    showToast(`第 ${chapter.index} 部分完成，奖励信封已解锁 ✉️`);
    window.setTimeout(() => openEnvelope(chapter.id), 420);
  } else showToast('星星收好啦 ✦');
  activeStar = null;
}

function openEnvelope(chapterId) {
  const chapter = chapters.find((item) => item.id === chapterId);
  if (!chapter || (!isChapterComplete(chapter) && !editMode)) return;
  activeChapter = chapter;
  if (!state.envelopes.includes(chapter.id)) state.envelopes.push(chapter.id);
  saveState();
  elements.envelopeKicker.textContent = `PART ${String(chapter.index).padStart(2, '0')} · ${chapter.shortTitle}`;
  elements.envelopeTitle.innerHTML = editable(chapter.envelopeTitle, `chapter:${chapter.id}:envelopeTitle`);
  elements.envelopeLetter.innerHTML = chapter.envelopeLetter.map((paragraph, index) => `<p>${editable(paragraph, `chapter:${chapter.id}:letter:${index}`)}</p>`).join('');
  elements.voice.src = `${chapter.envelopeAudio}?v=20260710-voice2`;
  elements.voice.load();
  elements.voiceButton.textContent = '▶';
  elements.audioStatus.textContent = '点击播放我的语音';
  elements.audioNote.hidden = true;
  elements.envelopeStage.classList.remove('is-opening', 'is-open');
  elements.envelopeSeal.className = `envelope-seal ${chapter.sealClass || 'seal-default'}`;
  elements.envelopeSeal.textContent = chapter.seal || '✦';
  elements.envelopeContent.hidden = true;
  elements.envelopeHint.hidden = false;
  elements.envelopeHint.textContent = '点击信封，打开写给你的信';
  openModal('envelope-modal');
}

function openEnvelopeAnimation() {
  if (elements.envelopeStage.classList.contains('is-open')) return;
  elements.envelopeStage.classList.add('is-opening');
  elements.envelopeHint.textContent = '正在打开这封信……';
  window.setTimeout(() => {
    elements.envelopeStage.classList.remove('is-opening');
    elements.envelopeStage.classList.add('is-open');
    elements.envelopeHint.textContent = '这是写给你的信，也可以听听我的声音';
    elements.envelopeContent.hidden = false;
  }, 720);
}

function finishEnvelope() {
  closeModal('envelope-modal');
  if (activeChapter?.index === 5 && chapters.every(isChapterComplete)) {
    showScreen('final');
    showToast('五封信都收好啦 ✨');
  }
  activeChapter = null;
}

function toggleVoice() {
  if (!activeChapter) return;
  if (elements.voice.error || !elements.voice.src) return showAudioFallback();
  if (elements.voice.paused) elements.voice.play().catch(showAudioFallback); else elements.voice.pause();
}

function duckBackgroundMusic() {
  const audio = elements.backgroundAudio;
  if (!audio || audio.paused) return;
  if (backgroundVolumeBeforeVoice === null) backgroundVolumeBeforeVoice = audio.volume;
  audio.volume = Math.min(audio.volume, 0.18);
}

function restoreBackgroundMusicVolume() {
  const audio = elements.backgroundAudio;
  if (!audio || backgroundVolumeBeforeVoice === null) return;
  audio.volume = backgroundVolumeBeforeVoice;
  backgroundVolumeBeforeVoice = null;
}

function showAudioFallback() {
  elements.audioNote.hidden = false;
  elements.audioNote.textContent = '还没有找到这段语音。把音频文件放进 assets/audio 后，就可以在这里播放啦。';
  elements.audioStatus.textContent = '语音素材待放入';
}

function toggleMusic() {
  if (!elements.backgroundAudio) return;
  if (elements.backgroundAudio.paused) startBackgroundMusic();
  else elements.backgroundAudio.pause();
}

function startBackgroundMusic() {
  if (!elements.backgroundAudio) return;
  const audio = elements.backgroundAudio;
  audio.play().then(() => { updateMusicButton(true); if (!elements.voice.paused) duckBackgroundMusic(); }).catch(() => showToast('请再次点击音乐按钮播放。'));
}

function resetBackgroundMusic() {
  if (!elements.backgroundAudio) return;
  const audio = elements.backgroundAudio;
  audio.pause();
  audio.currentTime = 0;
  restoreBackgroundMusicVolume();
  audio.load();
  updateMusicButton(false);
}

function updateMusicButton(isPlaying) {
  elements.music.textContent = isPlaying ? '❚❚' : '♫';
  elements.music.setAttribute('aria-label', isPlaying ? '暂停背景音乐' : '播放背景音乐');
  elements.music.classList.toggle('is-playing', isPlaying);
}

function resetProgress() {
  state = { collected: [], envelopes: [], screen: 'invite' };
  saveState();
  closeModal('confirm-modal');
  showScreen('invite');
  renderMap();
  showToast('已经回到生日邀请函。');
}

function loadContentOverrides() {
  try {
    const saved = JSON.parse(localStorage.getItem(OVERRIDE_KEY) || '{}');
    // 这两颗星星的内容已经正式更新，清理旧编辑预览缓存，避免旧文案覆盖新内容。
    ['star:s08:title', 'star:s08:text', 'star:s09:title', 'star:s09:text'].forEach((key) => delete saved[key]);
    return saved;
  } catch { return {}; }
}

function applyContentOverrides() {
  Object.entries(contentOverrides).forEach(([key, value]) => {
    const [type, id, field, index] = key.split(':');
    if (type === 'chapter') {
      const chapter = chapters.find((item) => item.id === id);
      if (!chapter) return;
      if (field === 'letter') chapter.envelopeLetter[Number(index)] = value;
      else if (field in chapter) chapter[field] = value;
    }
    if (type === 'star') {
      const star = stars.find((item) => item.id === id);
      if (star && field in star) star[field] = value;
    }
  });
}

function renderStaticEditableText() {
  const value = (key, fallback) => Object.prototype.hasOwnProperty.call(contentOverrides, key) ? contentOverrides[key] : fallback;
  elements.home.innerHTML = editable(value('site:homeLabel', '给最可爱的小唐'), 'site:homeLabel');
  document.querySelector('#invite-title').innerHTML = `${editable(value('site:inviteTitle', '给最可爱的小唐'), 'site:inviteTitle')}<br /><span>${editable(value('site:inviteAge', '22 岁'), 'site:inviteAge')}</span>`;
  document.querySelector('#invite-copy').innerHTML = `${editable(value('site:inviteCopy1', '今天有一份只属于小唐的生日冒险'), 'site:inviteCopy1')}<br />${editable(value('site:inviteCopy2', '收集 22 颗星星，有奖励哦'), 'site:inviteCopy2')}`;
  document.querySelector('#map-title').innerHTML = `${editable(value('site:mapTitle1', '收集22颗星星有大奖，'), 'site:mapTitle1')}<br /><span>${editable(value('site:mapTitle2', '那就是我的祝福和信。'), 'site:mapTitle2')}</span>`;
  document.querySelector('#map-subtitle').innerHTML = editable(value('site:mapSubtitle', '每一颗星星里，都藏着一段回忆（不许说照片丑）。'), 'site:mapSubtitle');
  document.querySelector('#final-title').innerHTML = `${editable(value('site:finalTitle1', '祝小唐22岁生日快乐，'), 'site:finalTitle1')}<br /><span>${editable(value('site:finalTitle2', '我最喜欢小唐'), 'site:finalTitle2')}</span>`;
  document.querySelector('#final-copy').innerHTML = editable(value('site:finalCopy', '小唐真棒，和我一起走完了这五段路，谢谢你出现在我的人生中，就让我们继续一起努力，走出属于我们的平凡而又美好星光之路。'), 'site:finalCopy');
}

function editable(value, key) {
  const safeValue = escapeHtml(value ?? '');
  return editMode ? `<span class="editable-text" contenteditable="true" spellcheck="false" data-edit-key="${key}">${safeValue}</span>` : safeValue;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
}

function collectContentEdits() {
  document.querySelectorAll('[data-edit-key]').forEach((node) => {
    contentOverrides[node.dataset.editKey] = node.textContent.trim();
  });
  return contentOverrides;
}

function saveContentEdits() {
  if (!editMode) return;
  collectContentEdits();
  try { localStorage.setItem(OVERRIDE_KEY, JSON.stringify(contentOverrides)); } catch { /* preview-only fallback */ }
  applyContentOverrides();
  renderStaticEditableText();
  renderMap();
  elements.editorStatus.textContent = '已保存到当前浏览器预览';
  showToast('文字修改已保存，可以继续预览。');
}

function exportContentEdits() {
  if (!editMode) return;
  collectContentEdits();
  const blob = new Blob([JSON.stringify(contentOverrides, null, 2)], { type: 'application/json;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'birthday-content-overrides.json';
  link.click();
  URL.revokeObjectURL(link.href);
  elements.editorStatus.textContent = '已导出修改文件，把它发给我即可同步到正式网站';
  showToast('修改内容已导出。');
}

function clearContentEdits() {
  if (!editMode) return;
  localStorage.removeItem(OVERRIDE_KEY);
  window.location.reload();
}

function openModal(id) { document.getElementById(id).hidden = false; document.body.classList.add('modal-open'); }
function closeModal(id) { const modal = document.getElementById(id); if (!modal) return; modal.hidden = true; if (id === 'envelope-modal') { elements.voice.pause(); restoreBackgroundMusicVolume(); } if (!document.querySelector('.modal-backdrop:not([hidden])')) document.body.classList.remove('modal-open'); }
function showToast(message) { elements.toast.textContent = message; elements.toast.classList.add('is-visible'); window.clearTimeout(toastTimer); toastTimer = window.setTimeout(() => elements.toast.classList.remove('is-visible'), 2600); }
