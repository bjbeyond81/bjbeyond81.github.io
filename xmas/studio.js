'use strict';

const copy = {
  it: {
    gallery: 'Galleria', eyebrow: '60 WALLPAPER PER IPHONE',
    intro: 'Renne di cristallo, slitte sotto la luna e boschi illuminati. Scegli il tuo Natale in vetro e portalo sulla schermata di blocco.',
    explore: 'Esplora 60 wallpaper ↓', collection: 'Scarica la collezione', previous: 'Wallpaper precedente', next: 'Wallpaper successivo',
    wallpapers: 'I wallpaper', footer: 'Liquid Glass Christmas · Wallpaper per iPhone',
    all: 'Tutti', new: 'Nuovi soggetti', trees: 'Alberi di Natale', collections: 'Collezioni',
    allCategories: 'Tutte le categorie', categories: 'Categorie', allPalettes: 'Tutte', paletteLabel: 'Palette', reset: 'Azzera filtri', count: n => `${n} wallpaper`,
    picked: n => `Scarica selezione (${n})`, pick: name => `Includi ${name} nella selezione`,
    preview: name => `Apri l’anteprima di ${name}`, selection: 'La tua selezione',
    zipDetails: n => `${n} wallpaper in un unico ZIP. Scegli un formato e una risoluzione per l’intero archivio.`,
    singleDetails: 'Scegli formato e risoluzione. Usa il cursore o trascina il soggetto per spostarlo. Il wallpaper scaricato è un’immagine statica.',
    resolution: 'Risoluzione', format: 'Formato', position: 'Posizione orizzontale',
    accessCode: 'Codice di accesso Etsy', unlock: 'Sblocca', invalid: 'Codice errato. Controlla il PDF di Etsy.',
    downloadImage: 'Scarica immagine', downloadZip: 'Scarica ZIP', close: 'Chiudi',
    rendering: (done, total) => `Preparazione ${done} di ${total}…`,
    ready: 'File pronto. Se il download non parte, usa il link qui sotto.', save: 'Apri o salva il file',
    failed: 'Il file non è stato generato. Riprova o scegli una risoluzione più bassa.'
  },
  en: {
    gallery: 'Gallery', eyebrow: '60 IPHONE WALLPAPERS',
    intro: 'Crystal reindeer, moonlit sleighs and illuminated woodland. Bring a little Christmas glass to your iPhone lock screen.',
    explore: 'Explore 60 wallpapers ↓', collection: 'Download the collection', previous: 'Previous wallpaper', next: 'Next wallpaper',
    wallpapers: 'The wallpapers', footer: 'Liquid Glass Christmas · iPhone wallpapers',
    all: 'All', new: 'New subjects', trees: 'Christmas trees', collections: 'Collections',
    allCategories: 'All categories', categories: 'Categories', allPalettes: 'All', paletteLabel: 'Palette', reset: 'Clear filters', count: n => `${n} wallpaper${n === 1 ? '' : 's'}`,
    picked: n => `Download selection (${n})`, pick: name => `Include ${name} in your selection`,
    preview: name => `Preview ${name}`, selection: 'Your selection',
    zipDetails: n => `${n} wallpapers in one ZIP. Pick one format and resolution for the whole archive.`,
    singleDetails: 'Pick a file format and size. Use the slider or drag the subject to move it. The downloaded wallpaper is a still image.',
    resolution: 'Resolution', format: 'Format', position: 'Horizontal position',
    accessCode: 'Etsy access code', unlock: 'Unlock', invalid: 'Invalid code. Check your Etsy PDF.',
    downloadImage: 'Download image', downloadZip: 'Download ZIP', close: 'Close',
    rendering: (done, total) => `Preparing ${done} of ${total}…`,
    ready: 'Your file is ready. If the download does not start, use the link below.', save: 'Open or save file',
    failed: 'The file could not be generated. Try again or choose a lower resolution.'
  }
};

const $ = id => document.getElementById(id);
const dialog = $('export-dialog');
const preview = $('preview-wallpaper');
const previewBase = document.createElement('canvas');
previewBase.width = preview.width;
previewBase.height = preview.height;
const previewContext = preview.getContext('2d', { alpha: false });
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const selected = new Set();
const galleryArt = [...subjectArtworks, ...designs.flatMap(design => artworks.filter(artwork => artwork.design === design))];
const reindeer = subjectArtworks[0];
const spotlight = ['reindeer', 'santa', 'snow-globe', 'snowflake', 'gold-solstice']
  .map(id => galleryArt.find(artwork => artwork.id === id));
let featuredIndex = 0;

function readPreference(key) {
  try { return sessionStorage.getItem(`xmas-${key}`); } catch { return null; }
}

function savePreference(key, value) {
  try { sessionStorage.setItem(`xmas-${key}`, value); } catch { /* The current page still works. */ }
}

let locale = readPreference('language') === 'en' ? 'en' : 'it';
let unlocked = readPreference('unlocked') === 'yes';
let paletteFilter = 'all';
let categoryFilter = 'all';
let collectionFilter = 'all';
let exportRequest;
let busy = false;
let invalidCode = false;
let readyUrl;
let status = '';
let done = 0;
let animation;

function localized() {
  return copy[locale];
}

function artworkName(artwork) {
  return artwork[locale] || `${artwork.design[locale]} · ${artwork.palette[locale]}`;
}

const thumbnails = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      const canvas = entry.target;
      renderArtwork(canvas, galleryArt.find(artwork => artwork.id === canvas.dataset.artwork));
      thumbnails.unobserve(canvas);
    }
  }
}, { rootMargin: '200px' }) : null;

function createCard(artwork) {
  const card = document.createElement('article');
  card.className = 'card';

  const button = document.createElement('button');
  button.className = 'card-open';
  button.type = 'button';
  button.addEventListener('click', () => openExport('single', [artwork]));

  const thumbnail = document.createElement('canvas');
  thumbnail.width = 165;
  thumbnail.height = 358;
  thumbnail.dataset.artwork = artwork.id;
  thumbnail.setAttribute('aria-hidden', 'true');

  const name = document.createElement('span');
  name.className = 'card-name';
  button.append(thumbnail, name);

  const pick = document.createElement('label');
  pick.className = 'pick';
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.addEventListener('change', () => {
    if (input.checked) selected.add(artwork.id);
    else selected.delete(artwork.id);
    updateSelection();
  });
  pick.append(input);
  card.append(button, pick);
  if (thumbnails) thumbnails.observe(thumbnail);
  else renderArtwork(thumbnail, artwork);

  return { artwork, card, button, name, input, thumbnail };
}

const cards = galleryArt.map(createCard);
$('wallpapers').append(...cards.map(entry => entry.card));

function createFilters(container, options, select) {
  return options.map(option => {
    const button = document.createElement('button');
    button.className = 'filter';
    button.type = 'button';
    button.addEventListener('click', () => {
      select(option.id);
      updateFilter();
    });
    $(container).append(button);
    return { option, button };
  });
}

const collectionButtons = createFilters('collections', ['all', 'new', 'trees'].map(id => ({ id })), id => {
  collectionFilter = id;
  categoryFilter = 'all';
});
const categoryButtons = createFilters('categories', [{ id: 'all' }, ...subjectCategories], id => {
  categoryFilter = id;
});
const paletteOptions = [{ id: 'all' }, ...palettes].map(palette => {
  const option = document.createElement('option');
  option.value = palette.id;
  $('palette-filter').append(option);
  return { palette, option };
});

function updateFilter() {
  let count = 0;
  for (const { card, artwork } of cards) {
    const inCollection = collectionFilter === 'all' || (collectionFilter === 'new' ? artwork.category : !artwork.category);
    const inCategory = categoryFilter === 'all' || artwork.category === categoryFilter;
    const inPalette = paletteFilter === 'all' || artwork.palette.id === paletteFilter;
    card.hidden = !(inCollection && inCategory && inPalette);
    if (!card.hidden) count += 1;
  }
  for (const { option, button } of collectionButtons) {
    button.setAttribute('aria-pressed', String(option.id === collectionFilter));
  }
  for (const { option, button } of categoryButtons) {
    button.setAttribute('aria-pressed', String(option.id === categoryFilter));
  }
  $('categories').hidden = collectionFilter === 'trees';
  $('palette-filter').value = paletteFilter;
  $('result-count').textContent = localized().count(count);
  $('reset-filters').hidden = count !== 0;
}

function updateSpotlight() {
  const artwork = spotlight[featuredIndex];
  $('feature-name').textContent = artworkName(artwork);
  $('featured').setAttribute('aria-label', localized().preview(artworkName(artwork)));
  renderArtwork($('hero-wallpaper'), artwork);
}

function updateSelection() {
  $('selected-download').disabled = selected.size === 0;
  $('selected-download').textContent = localized().picked(selected.size);
}

function updateLanguage() {
  const text = localized();
  document.documentElement.lang = locale;
  $('language').textContent = locale === 'it' ? 'EN' : 'IT';
  $('language').lang = locale === 'it' ? 'en' : 'it';
  $('language').setAttribute('aria-label', locale === 'it' ? 'View in English' : 'Leggi in italiano');
  for (const element of document.querySelectorAll('[data-copy]')) element.textContent = text[element.dataset.copy];
  $('previous-feature').setAttribute('aria-label', text.previous);
  $('next-feature').setAttribute('aria-label', text.next);
  updateSpotlight();
  for (const { artwork, button, name, input } of cards) {
    name.textContent = artworkName(artwork);
    button.setAttribute('aria-label', text.preview(artworkName(artwork)));
    input.setAttribute('aria-label', text.pick(artworkName(artwork)));
  }
  $('collections').setAttribute('aria-label', text.collections);
  $('categories').setAttribute('aria-label', text.categories);
  for (const { option, button } of collectionButtons) button.textContent = text[option.id];
  for (const { option, button } of categoryButtons) button.textContent = option[locale] || text.allCategories;
  for (const { palette, option } of paletteOptions) option.textContent = palette[locale] || text.allPalettes;
  updateFilter();
  updateSelection();
  if (dialog.open) updateDialog();
}

function updateDialog() {
  const text = localized();
  const { mode, list } = exportRequest;
  const single = mode === 'single';
  $('export-title').textContent = single ? artworkName(list[0]) : text[mode];
  $('export-details').textContent = single ? text.singleDetails : text.zipDetails(list.length);
  $('close-dialog').setAttribute('aria-label', text.close);
  $('download').textContent = single ? text.downloadImage : text.downloadZip;
  $('download').disabled = !unlocked || busy;
  $('close-dialog').disabled = busy;
  $('resolution').disabled = busy;
  $('format').disabled = busy;
  $('position').disabled = busy;
  $('position-row').hidden = !single;
  $('access-form').hidden = unlocked;
  $('access-error').textContent = invalidCode ? text.invalid : '';
  $('progress').hidden = !busy;
  $('progress').max = list.length;
  $('progress').value = done;
  $('progress').setAttribute('aria-label', text.rendering(done, list.length));
  $('download-status').textContent = busy ? text.rendering(done, list.length) : text[status] || '';
  $('ready-download').hidden = status !== 'ready';
  $('ready-download').textContent = text.save;
}

function resetDownload() {
  if (readyUrl) URL.revokeObjectURL(readyUrl);
  readyUrl = undefined;
  $('ready-download').removeAttribute('href');
  status = '';
  done = 0;
}

function updatePreview() {
  const offset = exportRequest.mode === 'single' ? Number($('position').value) : 0;
  renderArtwork(previewBase, exportRequest.list[0], offset);
  previewContext.drawImage(previewBase, 0, 0);
}

const flakes = Array.from({ length: 36 }, (_, i) => ({
  x: ((i * 167) % 97) / 97,
  y: ((i * 47) % 83) / 83,
  speed: .013 + (i % 7) * .003,
  radius: .6 + (i % 4) * .33
}));

function animatePreview(time) {
  if (!dialog.open) return;
  if (exportRequest.mode === 'single' && !motionPreference.matches && !busy) {
    const seconds = time / 1000;
    previewContext.drawImage(previewBase, 0, 0);
    previewContext.fillStyle = '#ffffff75';
    previewContext.beginPath();
    for (const flake of flakes) {
      const x = flake.x * preview.width + Math.sin(seconds * .55 + flake.x * 22) * 8;
      const y = ((flake.y + seconds * flake.speed) % 1) * preview.height;
      previewContext.moveTo(x + flake.radius, y);
      previewContext.arc(x, y, flake.radius, 0, Math.PI * 2);
    }
    previewContext.fill();
  }
  animation = requestAnimationFrame(animatePreview);
}

function openExport(mode, list) {
  exportRequest = { mode, list };
  resetDownload();
  $('position').value = 0;
  $('format').value = mode === 'single' ? 'png' : 'jpg';
  updatePreview();
  updateDialog();
  dialog.showModal();
  animation = requestAnimationFrame(animatePreview);
}

async function imageFile(canvas, artwork, width, height, extension, offset) {
  if (artwork === reindeer) await reindeerReady;
  canvas.width = width;
  canvas.height = height;
  renderArtwork(canvas, artwork, offset);
  const type = extension === 'png' ? 'image/png' : 'image/jpeg';
  const blob = await new Promise(resolve => canvas.toBlob(resolve, type, .92));
  if (!blob) throw new Error('Image encoding failed');
  return { blob, name: `BJ-Beyond-${artwork.id}-${width}x${height}.${extension}` };
}

const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
  for (let bit = 0; bit < 8; bit += 1) value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0);
  return value;
});

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255];
  return (crc ^ 0xffffffff) >>> 0;
}

async function zipEntry(file, offset) {
  const name = new TextEncoder().encode(file.name);
  const crc = crc32(new Uint8Array(await file.blob.arrayBuffer()));
  const local = new Uint8Array(30 + name.length);
  const central = new Uint8Array(46 + name.length);
  const localView = new DataView(local.buffer);
  const centralView = new DataView(central.buffer);
  localView.setUint32(0, 0x04034b50, true);
  localView.setUint16(4, 20, true);
  localView.setUint16(12, 33, true);
  localView.setUint32(14, crc, true);
  localView.setUint32(18, file.blob.size, true);
  localView.setUint32(22, file.blob.size, true);
  localView.setUint16(26, name.length, true);
  local.set(name, 30);

  centralView.setUint32(0, 0x02014b50, true);
  centralView.setUint16(4, 20, true);
  central.set(local.subarray(4, 28), 6);
  centralView.setUint32(42, offset, true);
  central.set(name, 46);
  return { local, central, blob: file.blob };
}

function zipFile(entries) {
  const data = entries.flatMap(entry => [entry.local, entry.blob]);
  const directory = entries.map(entry => entry.central);
  const dataSize = entries.reduce((size, entry) => size + entry.local.length + entry.blob.size, 0);
  const directorySize = directory.reduce((size, entry) => size + entry.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, dataSize, true);
  return new Blob([...data, ...directory, end.buffer], { type: 'application/zip' });
}

async function download() {
  if (!unlocked || busy) return;
  const { mode, list } = exportRequest;
  const [width, height] = $('resolution').value.split('x').map(Number);
  const extension = $('format').value;
  const offset = mode === 'single' ? Number($('position').value) : 0;
  const canvas = document.createElement('canvas');
  resetDownload();
  busy = true;
  updateDialog();

  try {
    let file;
    if (mode === 'single') {
      file = await imageFile(canvas, list[0], width, height, extension, offset);
    } else {
      const entries = [];
      let entryOffset = 0;
      for (const artwork of list) {
        const image = await imageFile(canvas, artwork, width, height, extension, 0);
        const entry = await zipEntry(image, entryOffset);
        entries.push(entry);
        entryOffset += entry.local.length + entry.blob.size;
        done += 1;
        updateDialog();
        await new Promise(resolve => setTimeout(resolve, 0));
      }
      file = { blob: zipFile(entries), name: `BJ-Beyond-Christmas-${mode}-${width}x${height}-${extension}.zip` };
    }
    readyUrl = URL.createObjectURL(file.blob);
    $('ready-download').href = readyUrl;
    $('ready-download').download = file.name;
    status = 'ready';
  } catch (error) {
    console.error(error);
    status = 'failed';
  } finally {
    canvas.width = canvas.height = 1;
    busy = false;
    updateDialog();
  }
  if (status === 'ready') $('ready-download').click();
}

$('language').addEventListener('click', () => {
  locale = locale === 'it' ? 'en' : 'it';
  savePreference('language', locale);
  updateLanguage();
});
$('featured').addEventListener('click', () => openExport('single', [spotlight[featuredIndex]]));
for (const [id, direction] of [['previous-feature', -1], ['next-feature', 1]]) {
  $(id).addEventListener('click', () => {
    featuredIndex = (featuredIndex + direction + spotlight.length) % spotlight.length;
    updateSpotlight();
  });
}
$('palette-filter').addEventListener('change', () => {
  paletteFilter = $('palette-filter').value;
  updateFilter();
});
$('reset-filters').addEventListener('click', () => {
  collectionFilter = categoryFilter = paletteFilter = 'all';
  updateFilter();
  collectionButtons[0].button.focus();
});
$('hero-collection').addEventListener('click', () => openExport('collection', galleryArt));
$('selected-download').addEventListener('click', () => {
  const list = galleryArt.filter(artwork => selected.has(artwork.id));
  if (list.length) openExport('selection', list);
});
$('close-dialog').addEventListener('click', () => {
  if (!busy) dialog.close();
});
dialog.addEventListener('cancel', event => {
  if (busy) event.preventDefault();
});
dialog.addEventListener('close', () => {
  cancelAnimationFrame(animation);
  resetDownload();
});
$('access-form').addEventListener('submit', event => {
  event.preventDefault();
  unlocked = $('access-code').value.replace(/\s/g, '').toUpperCase() === 'NATALE2026';
  invalidCode = !unlocked;
  if (unlocked) {
    savePreference('unlocked', 'yes');
    $('access-code').value = '';
  }
  updateDialog();
  if (unlocked) $('download').focus();
});
$('position').addEventListener('input', updatePreview);
preview.addEventListener('pointerdown', event => {
  if (!busy && exportRequest.mode === 'single') preview.setPointerCapture(event.pointerId);
});
preview.addEventListener('pointermove', event => {
  if (!busy && preview.hasPointerCapture(event.pointerId)) {
    const bounds = preview.getBoundingClientRect();
    $('position').value = Math.round((event.clientX - bounds.left) / bounds.width * artWidth - artWidth / 2);
    updatePreview();
  }
});
$('download').addEventListener('click', download);

const reindeerReady = new Promise(resolve => {
  const image = new Image();
  image.onload = () => {
    reindeer.image = image;
    if (spotlight[featuredIndex] === reindeer) updateSpotlight();
    const { thumbnail } = cards[0];
    renderArtwork(thumbnail, reindeer);
    thumbnails?.unobserve(thumbnail);
    if (dialog.open && exportRequest.list[0] === reindeer) updatePreview();
    resolve();
  };
  image.onerror = () => resolve();
  image.src = './crystal-reindeer.webp';
});

updateLanguage();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.warn);
