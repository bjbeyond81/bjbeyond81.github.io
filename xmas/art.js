'use strict';

const palettes = [
  { id: 'gold', it: 'Oro', en: 'Gold', sky: '#2a281e', ground: '#080c0b', glass: '#e4ab64', light: '#fff0c8', deep: '#69582c', aurora: '#7c905a', moon: [331, 240] },
  { id: 'silver', it: 'Argento', en: 'Silver', sky: '#26313f', ground: '#070c18', glass: '#9ab0c0', light: '#ebf9ff', deep: '#466787', aurora: '#8b9bb2', moon: [112, 256] },
  { id: 'emerald', it: 'Smeraldo', en: 'Emerald', sky: '#142d29', ground: '#040e0d', glass: '#5ab6a3', light: '#cbffe8', deep: '#23695a', aurora: '#589c65', moon: [331, 285] },
  { id: 'ice', it: 'Ghiaccio', en: 'Ice', sky: '#1b354c', ground: '#07131e', glass: '#73b9e2', light: '#e0fdff', deep: '#305e9f', aurora: '#4d9bb6', moon: [120, 222] },
  { id: 'ruby', it: 'Rubino', en: 'Ruby', sky: '#422434', ground: '#130a15', glass: '#e88a83', light: '#ffdbca', deep: '#9b3e58', aurora: '#ac5e56', moon: [337, 247] },
  { id: 'violet', it: 'Viola', en: 'Violet', sky: '#352e51', ground: '#100e1f', glass: '#af8be1', light: '#f1d9ff', deep: '#65529e', aurora: '#8273b5', moon: [106, 281] }
];

const designs = [
  { id: 'solstice', it: 'Solstizio', en: 'Solstice', top: 286, height: 478, width: 147, tiers: 11, flare: .92, bend: 1, setting: 'forest' },
  { id: 'moon', it: 'Chiaro di luna', en: 'Moonlight', top: 324, height: 431, width: 113, tiers: 15, flare: 1.14, bend: -1, setting: 'moon' },
  { id: 'aurora', it: 'Aurora', en: 'Aurora', top: 278, height: 499, width: 154, tiers: 8, flare: 1.1, bend: 1, setting: 'aurora' },
  { id: 'crystal', it: 'Cristallo', en: 'Crystal', top: 297, height: 485, width: 132, tiers: 10, flare: .8, bend: -1, setting: 'facets' },
  { id: 'snowfall', it: 'Nevicata', en: 'Snowfall', top: 348, height: 424, width: 159, tiers: 12, flare: .76, bend: 1, setting: 'snow' }
];

const artworks = palettes.flatMap((palette, row) => designs.map((design, column) => ({
  id: `${palette.id}-${design.id}`, palette, design, seed: 691 + (row * designs.length + column) * 131
})));

const artWidth = 450;
const artHeight = 976;

function randomFrom(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
}

function glow(ctx, x, y, radius, color, alpha) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, color);
  light.addColorStop(1, color + '00');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = light;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.globalAlpha = 1;
}

function sparkle(ctx, x, y, size, color, alpha) {
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x + size * .14, y - size * .17, x + size * .72, y);
  ctx.quadraticCurveTo(x + size * .12, y + size * .16, x, y + size);
  ctx.quadraticCurveTo(x - size * .12, y + size * .16, x - size * .72, y);
  ctx.quadraticCurveTo(x - size * .14, y - size * .17, x, y - size);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawLandscape(ctx, palette, design, random) {
  const { sky, ground, glass, light, deep, aurora, moon } = palette;
  const horizon = ctx.createLinearGradient(0, 0, 0, artHeight);
  horizon.addColorStop(0, ground);
  horizon.addColorStop(.52, sky);
  horizon.addColorStop(.81, deep);
  horizon.addColorStop(1, ground);
  ctx.fillStyle = horizon;
  ctx.fillRect(0, 0, artWidth, artHeight);
  glow(ctx, 227, 695, 385, glass, .25);

  if (design.setting === 'aurora') {
    for (let band = 0; band < 25; band += 1) {
      ctx.beginPath();
      ctx.moveTo(-30, 410 + band * 2);
      ctx.bezierCurveTo(132, 165 + band * 4, 271, 470 - band * 2, 490, 166 + band * 4);
      ctx.strokeStyle = band % 3 === 0 ? light : aurora;
      ctx.lineWidth = 3 + band * .28;
      ctx.globalAlpha = .03 + (24 - band) * .001;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  for (let i = 0; i < 180; i += 1) {
    const x = random() * artWidth;
    const y = 42 + random() * 828;
    const size = .32 + random() ** 6 * (design.setting === 'snow' ? 4.7 : 2.7);
    const opacity = .12 + random() * .65;
    ctx.fillStyle = light;
    ctx.globalAlpha = opacity;
    ellipse(ctx, x, y, size, size);
    ctx.fill();
    if (i % 23 === 0 && y > 170) sparkle(ctx, x, y, 3.4, light, opacity);
  }
  ctx.globalAlpha = 1;

  if (design.setting === 'moon') {
    const [x, y] = moon;
    glow(ctx, x, y, 86, light, .34);
    const moonlight = ctx.createLinearGradient(x - 24, y - 35, x + 16, y + 38);
    moonlight.addColorStop(0, light);
    moonlight.addColorStop(1, glass);
    ellipse(ctx, x, y, 29, 29);
    ctx.fillStyle = moonlight;
    ctx.fill();
    ctx.strokeStyle = light + '4d';
    ellipse(ctx, x, y, 43, 43);
    ctx.stroke();
  }

  if (design.setting === 'forest' || design.setting === 'snow') {
    for (let layer = 0; layer < 2; layer += 1) {
      ctx.fillStyle = layer === 0 ? sky : ground;
      ctx.globalAlpha = layer === 0 ? .73 : .66;
      for (let i = 0; i < 23; i += 1) {
        const x = i * 22 + random() * 23 - 30;
        const y = 725 + layer * 38 + random() * 27;
        const h = 57 + random() * (layer === 0 ? 110 : 60);
        ctx.beginPath();
        ctx.moveTo(x, y - h);
        for (let step = 1; step <= 6; step += 1) {
          ctx.lineTo(x + step * h * .045, y - h + step * h * .16);
          ctx.lineTo(x + step * h * .027, y - h + step * h * .153);
        }
        ctx.lineTo(x, y + 15);
        ctx.lineTo(x - h * .28, y);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  const snowbank = ctx.createLinearGradient(0, 744, 0, 850);
  snowbank.addColorStop(0, glass + '39');
  snowbank.addColorStop(1, ground + '00');
  ctx.beginPath();
  ctx.moveTo(0, 756);
  ctx.bezierCurveTo(111, 708, 195, 816, 450, 742);
  ctx.lineTo(450, 850);
  ctx.lineTo(0, 850);
  ctx.fillStyle = snowbank;
  ctx.fill();

  if (design.setting === 'facets') {
    ctx.strokeStyle = light + '44';
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(225, 223 - i * 12);
      ctx.lineTo(409 + i * 11, 579);
      ctx.lineTo(225, 876 + i * 12);
      ctx.lineTo(41 - i * 11, 579);
      ctx.closePath();
      ctx.stroke();
    }
  }
}

function drawTree(ctx, palette, design, offset, random) {
  const { glass, light, deep } = palette;
  const { top, height, width, tiers, flare, bend } = design;
  ctx.translate(225 + offset, 0);
  glow(ctx, 0, top + height * .63, 235, glass, .22);
  ctx.save();
  ctx.translate(0, top + height + 8);
  ctx.scale(1, .18);
  glow(ctx, 0, 0, width * 1.09, light, .54);
  ctx.restore();

  for (let layer = tiers - 1; layer >= 0; layer -= 1) {
    const progress = (layer + 1) / tiers;
    const radius = 12 + width * progress ** flare;
    const y = top + height * progress;
    const rise = height / tiers * (layer === 0 ? 1.65 : 2.25);
    const skew = bend * Math.sin(layer * .71) * radius * .12;
    const lip = radius * .16;

    const facet = ctx.createLinearGradient(-radius, y - rise, radius, y + 33);
    facet.addColorStop(0, deep + 'f5');
    facet.addColorStop(.2, glass + '96');
    facet.addColorStop(.39, light + '59');
    facet.addColorStop(.52, deep + 'e6');
    facet.addColorStop(.73, glass + 'bf');
    facet.addColorStop(1, light + 'de');

    ctx.beginPath();
    ctx.moveTo(skew * .4, y - rise);
    ctx.bezierCurveTo(-radius * .17, y - rise * .73, -radius * .53, y - lip, -radius, y + skew * .3);
    ctx.bezierCurveTo(-radius * .48, y + lip * 1.18, radius * .4, y + lip * 1.32, radius, y - skew * .24);
    ctx.bezierCurveTo(radius * .65, y - lip, radius * .29, y - rise * .62, skew * .4, y - rise);
    ctx.closePath();
    ctx.fillStyle = facet;
    ctx.fill();
    ctx.lineWidth = 1.15;
    ctx.strokeStyle = light + 'a5';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-radius, y + skew * .3);
    ctx.bezierCurveTo(-radius * .48, y + lip * 1.18, radius * .4, y + lip * 1.32, radius, y - skew * .24);
    ctx.strokeStyle = light + 'df';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    for (const sign of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(skew * .4, y - rise + 3);
      ctx.bezierCurveTo(radius * .17 * sign, y - rise * .65, radius * .13 * sign, y - 20, radius * .53 * sign, y + lip * .53);
      ctx.strokeStyle = sign === -1 ? light + '72' : light + 'a1';
      ctx.lineWidth = .85;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(skew * .4, y - rise + 8);
      ctx.quadraticCurveTo(radius * .2 * sign, y - 10, radius * .38 * sign, y + lip * .55);
      ctx.lineTo(radius * .1 * sign, y + lip * .78);
      ctx.closePath();
      ctx.fillStyle = light + '28';
      ctx.fill();
    }

    for (let i = 0; i < 13; i += 1) {
      const x = (random() - .5) * radius * 1.83;
      const yy = y + Math.cos(x / radius * 1.57) * lip * .87 - 5 + random() * 5;
      const size = .55 + random() * 1.75;
      if (i % 5 === 0) glow(ctx, x, yy, 10 + size * 2.4, light, .61);
      ctx.fillStyle = light;
      ellipse(ctx, x, yy, size, size);
      ctx.fill();
      if (i % 5 === 0) sparkle(ctx, x, yy, 3 + size * 1.8, light, .94);
    }
  }

  const starY = top - 24;
  glow(ctx, 0, starY, 41, light, .82);
  sparkle(ctx, 0, starY, 21, light, 1);
  sparkle(ctx, 0, starY, 12, '#fffdf1', 1);
}

function renderArtwork(canvas, artwork, offset = 0) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const random = randomFrom(artwork.seed);
  ctx.save();
  ctx.setTransform(canvas.width / artWidth, 0, 0, canvas.height / artHeight, 0, 0);
  if (artwork.draw) {
    if (artwork.image) {
      const zoom = 1 + Math.abs(offset) / artWidth * 2;
      ctx.drawImage(artwork.image, (artWidth - artWidth * zoom) / 2 + offset,
        (artHeight - artHeight * zoom) / 2, artWidth * zoom, artHeight * zoom);
    } else {
      renderSubject(ctx, artwork, offset, random);
    }
  } else {
    drawLandscape(ctx, artwork.palette, artwork.design, random);
    drawTree(ctx, artwork.palette, artwork.design, offset, random);
  }
  ctx.restore();
}
