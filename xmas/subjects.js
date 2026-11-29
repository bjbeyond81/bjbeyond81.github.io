'use strict';

const subjectCategories = [
  { id: 'characters', it: 'Personaggi', en: 'Characters' },
  { id: 'animals', it: 'Animali', en: 'Animals' },
  { id: 'magic', it: 'Magia', en: 'Magic' },
  { id: 'decorations', it: 'Addobbi', en: 'Decorations' },
  { id: 'landscapes', it: 'Paesaggi', en: 'Landscapes' },
  { id: 'traditions', it: 'Tradizioni', en: 'Traditions' }
];

const subjectArtworks = [
  ['reindeer', 'Renna di cristallo', 'Crystal Reindeer', 'characters', 'gold', 'forest', drawReindeer],
  ['santa', 'Babbo Natale', 'Father Christmas', 'characters', 'ruby', 'snow', drawSanta],
  ['snowman', 'Pupazzo di neve', 'Snowman', 'characters', 'ice', 'snow', drawSnowman],
  ['nutcracker', 'Schiaccianoci', 'Nutcracker', 'characters', 'ruby', 'facets', drawNutcracker],
  ['gingerbread', 'Omino di pan di zenzero', 'Gingerbread Man', 'characters', 'gold', 'snow', drawGingerbread],
  ['cardinal', 'Cardinale rosso', 'Red Cardinal', 'animals', 'ruby', 'forest', drawCardinal],
  ['fox', 'Volpe nella neve', 'Fox in the Snow', 'animals', 'gold', 'forest', drawFox],
  ['polar-bear', 'Orso polare', 'Polar Bear', 'animals', 'ice', 'aurora', drawPolarBear],
  ['penguin', 'Pinguino imperatore', 'Emperor Penguin', 'animals', 'silver', 'snow', drawPenguin],
  ['owl', 'Gufo delle nevi', 'Snowy Owl', 'animals', 'violet', 'moon', drawOwl],
  ['snow-globe', 'Sfera di neve', 'Snow Globe', 'magic', 'ice', 'snow', drawSnowGlobe],
  ['sleigh', 'Slitta di mezzanotte', 'Midnight Sleigh', 'magic', 'ruby', 'moon', drawSleigh],
  ['north-star', 'Stella polare', 'North Star', 'magic', 'gold', 'facets', drawNorthStar],
  ['crescent', 'Falce di luna', 'Crescent Moon', 'magic', 'violet', 'aurora', drawCrescent],
  ['aurora', 'Aurora di cristallo', 'Crystal Aurora', 'magic', 'emerald', 'aurora', drawAurora],
  ['baubles', 'Sfere di vetro', 'Glass Baubles', 'decorations', 'emerald', 'snow', drawBaubles],
  ['wreath', 'Ghirlanda di agrifoglio', 'Holly Wreath', 'decorations', 'emerald', 'facets', drawWreath],
  ['bells', 'Campane dorate', 'Golden Bells', 'decorations', 'gold', 'snow', drawBells],
  ['candy-cane', 'Bastoncini di zucchero', 'Candy Canes', 'decorations', 'ruby', 'snow', drawCandyCane],
  ['gift', 'Regalo con fiocco', 'Ribbon-Tied Gift', 'decorations', 'violet', 'facets', drawGift],
  ['cabin', 'Baita illuminata', 'Candlelit Cabin', 'landscapes', 'gold', 'forest', drawCabin],
  ['village', 'Villaggio innevato', 'Snowbound Village', 'landscapes', 'violet', 'moon', drawVillage],
  ['winter-train', 'Treno d’inverno', 'Winter Train', 'landscapes', 'ruby', 'forest', drawTrain],
  ['mountains', 'Vette innevate', 'Snowcapped Peaks', 'landscapes', 'ice', 'aurora', drawMountains],
  ['ice-castle', 'Castello di ghiaccio', 'Ice Castle', 'landscapes', 'silver', 'facets', drawCastle],
  ['candle', 'Candela della vigilia', 'Christmas Eve Candle', 'traditions', 'gold', 'snow', drawCandle],
  ['holly', 'Ramo di agrifoglio', 'Holly Sprig', 'traditions', 'emerald', 'forest', drawHolly],
  ['stocking', 'Calza di Natale', 'Christmas Stocking', 'traditions', 'ruby', 'snow', drawStocking],
  ['snowflake', 'Fiocco di neve', 'Snowflake', 'traditions', 'ice', 'facets', drawSnowflake],
  ['cocoa', 'Cioccolata calda', 'Hot Cocoa', 'traditions', 'silver', 'snow', drawCocoa]
].map(([id, it, en, category, palette, setting, draw], index) => ({
  id, it, en, category, palette: palettes.find(entry => entry.id === palette),
  design: { setting }, draw, seed: 1117 + index * 191
}));

const crystal = ['#486576', '#b9d7de', '#f3fbf9'];
const champagne = ['#552c1f', '#d98639', '#ffefb7'];
const cranberry = ['#450f25', '#b82b48', '#ffb0a6'];
const evergreen = ['#103b31', '#3da588', '#b8f6cd'];
const night = ['#151f2c', '#3f6276', '#9bc2cd'];
const violetCrystal = ['#35204a', '#a778c9', '#f7d7f4'];
const iceCrystal = ['#234472', '#78b5df', '#defaff'];

function glass(ctx, shape, colors, opacity = 1) {
  const geometry = typeof shape === 'string' ? new Path2D(shape) : shape;
  const gradient = ctx.createLinearGradient(-125, -120, 122, 135);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(.29, colors[1]);
  gradient.addColorStop(.42, colors[2]);
  gradient.addColorStop(.51, colors[1]);
  gradient.addColorStop(.76, colors[0]);
  gradient.addColorStop(.94, colors[1]);
  gradient.addColorStop(1, colors[2]);
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = gradient;
  ctx.shadowColor = colors[0] + 'a9';
  ctx.shadowBlur = 9;
  ctx.shadowOffsetY = 3;
  ctx.fill(geometry);
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = colors[2] + 'c4';
  ctx.lineWidth = 1.45;
  ctx.lineJoin = 'round';
  ctx.stroke(geometry);
  ctx.restore();
}

function strokeArt(ctx, shape, color, width = 3) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.lineWidth = width;
  ctx.stroke(new Path2D(shape));
  ctx.restore();
}

function dotArt(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ellipse(ctx, x, y, radius, radius);
  ctx.fill();
}

function roundGlass(ctx, x, y, rx, ry, colors) {
  const shape = new Path2D();
  shape.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  const spread = Math.max(rx, ry);
  const shine = ctx.createRadialGradient(x - rx * .34, y - ry * .45, 1, x, y, spread * 1.06);
  shine.addColorStop(0, colors[2]);
  shine.addColorStop(.24, colors[1]);
  shine.addColorStop(.76, colors[0]);
  shine.addColorStop(1, colors[1]);
  ctx.fillStyle = shine;
  ctx.fill(shape);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = colors[2] + 'c8';
  ctx.stroke(shape);
}

function transformArt(ctx, x, y, scale, draw, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  draw();
  ctx.restore();
}

function starShape(outer, inner, points = 5) {
  const shape = new Path2D();
  for (let index = 0; index < points * 2; index += 1) {
    const angle = index * Math.PI / points - Math.PI / 2;
    const radius = index % 2 === 0 ? outer : inner;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function drawnStar(ctx, x, y, radius, colors, points = 5) {
  transformArt(ctx, x, y, 1, () => glass(ctx, starShape(radius, radius * .33, points), colors));
}

function highlight(ctx, x, y, size = 10, color = '#fff4cf') {
  glow(ctx, x, y, size * 2.1, color, .52);
  sparkle(ctx, x, y, size, color, .95);
}

function drawReindeer(ctx) {
  glass(ctx, 'M-103 27 Q-133 13-139-20 Q-143-31-151-21 Q-155 10-131 35 L-104 48 Z', champagne);
  glass(ctx, 'M-111 39 Q-65 13-32 30 Q-7 8 19-48 L50-36 Q49 15 40 42 L34 109 L58 180 L43 187 L17 139 L7 82 L-55 85 L-75 120 L-71 181 L-89 185 L-100 132 Q-87 98-95 80 Q-112 66-111 39 Z', champagne);
  glass(ctx, 'M-102 73 L-120 129 L-111 181 L-128 183 L-142 127 L-123 57 Z M15 74 L31 108 L19 178 L3 181 L9 116 L-2 94 Z', champagne, .85);
  glass(ctx, 'M20-57 Q21-81 46-84 L76-58 Q96-59 110-46 Q114-34 95-28 L64-31 Q53-13 39-15 L25-32 Z', champagne);
  glass(ctx, 'M37-71 Q4-75-5-103 Q19-109 45-84 Z M64-73 Q71-101 98-104 Q98-83 78-62 Z', champagne);
  for (const [path, width] of [
    ['M40-83 Q14-103 1-149 Q-5-174-19-192 M12-118 Q-20-123-35-155 M2-149 Q20-159 17-184 M-18-185 L-35-194', 6],
    ['M59-85 Q85-100 106-146 Q119-175 124-196 M92-120 Q122-124 144-154 M107-147 Q94-166 96-189 M122-178 Q143-177 150-188', 6]
  ]) {
    strokeArt(ctx, path, '#8f5837', width + 4);
    strokeArt(ctx, path, '#ffe6a6', width);
    strokeArt(ctx, path, '#fff8da', width * .26);
  }
  dotArt(ctx, 70, -57, 4.6, '#1b1719');
  dotArt(ctx, 71, -59, 1.6, '#ffedcd');
  roundGlass(ctx, 108, -44, 7.5, 6.5, cranberry);
  highlight(ctx, 100, -142, 12);
  highlight(ctx, -76, 40, 10);
}

function drawSanta(ctx) {
  glass(ctx, 'M-65 103 L-12 103 L-11 161 Q-9 178-36 179 L-87 179 Q-103 175-92 163 L-67 151 Z M12 103 L66 103 L70 150 L94 163 Q103 176 88 179 L35 179 Q12 178 13 163 Z', night);
  glass(ctx, 'M-71-27 Q-120-14-135 64 Q-127 84-109 85 L-72 46 L-76 106 Q0 129 76 107 L73 43 L107 74 Q127 84 138 63 Q124-14 74-28 Z', cranberry);
  glass(ctx, 'M-77 57 Q-3 71 77 56 L76 83 Q0 97-77 82 Z', night);
  glass(ctx, 'M-18 55 L19 56 L20 89 L-18 91 Z', champagne);
  glass(ctx, 'M-11 64 L12 64 L12 81 L-11 81 Z', night);
  glass(ctx, 'M-80 103 Q0 118 79 102 L80 118 Q4 137-81 119 Z', crystal);
  roundGlass(ctx, -114, 77, 24, 18, crystal);
  roundGlass(ctx, 116, 73, 24, 18, crystal);
  roundGlass(ctx, 0, -54, 59, 57, champagne);
  glass(ctx, 'M-56-45 Q-65-56-67-24 Q-62 22 1 42 Q58 28 67-24 Q69-53 55-48 Q17-28 1-41 Q-18-26-56-45 Z', crystal);
  strokeArt(ctx, 'M-33-33 Q-18-52-2-37 Q11-47 34-33 M-38-14 Q-21 4 0 5 Q18 4 42-14 M-26 8 Q-17 19 1 24', '#f9fbf1b9', 3);
  roundGlass(ctx, 1, -45, 12, 8, cranberry);
  dotArt(ctx, -23, -62, 3.6, '#211419');
  dotArt(ctx, 22, -62, 3.6, '#211419');
  glass(ctx, 'M-57-91 Q-41-154 27-160 Q88-167 99-101 L77-87 Q70-123 45-112 Q68-103 62-83 Z', cranberry);
  glass(ctx, 'M-63-99 Q-2-110 63-96 Q71-90 64-75 Q6-83-63-73 Q-75-86-63-99 Z', crystal);
  roundGlass(ctx, 92, -96, 17, 17, crystal);
  highlight(ctx, 27, -145, 11, '#ffe3c9');
}

function drawSnowman(ctx) {
  strokeArt(ctx, 'M-69 43 L-128 4 L-145-30 M-128 4 L-157-7 M67 38 L126-10 L141-43 M126-10 L156-20', '#cba074', 9);
  roundGlass(ctx, 0, 92, 86, 80, crystal);
  roundGlass(ctx, 0, 19, 65, 59, crystal);
  roundGlass(ctx, 0, -58, 55, 53, crystal);
  glass(ctx, 'M-63-21 Q-2-5 63-24 L64-7 Q23 9 15 3 L32 65 L7 72 L-6 10 Q-41 5-64-2 Z', cranberry);
  glass(ctx, 'M-67-96 Q5-109 72-96 L72-81 Q-11-70-69-83 Z M-45-101 L-43-155 Q-2-175 43-153 L47-102 Z', night);
  glass(ctx, 'M-44-116 Q8-127 46-115 L47-101 L-45-100 Z', cranberry);
  dotArt(ctx, -18, -63, 4.4, '#1e303e');
  dotArt(ctx, 19, -63, 4.4, '#1e303e');
  glass(ctx, 'M3-54 Q29-57 48-49 Q31-44 3-43 Z', champagne);
  for (const [x,y] of [[-19,-42],[-10,-37],[1,-35],[13,-37],[-2,29],[4,60],[6,98]]) dotArt(ctx, x, y, 2.7, '#273b45');
  highlight(ctx, -32, -77, 13, '#e5fbff');
}

function drawNutcracker(ctx) {
  glass(ctx, 'M-49 58 L-5 60 L-9 148 L-51 149 Z M6 60 L48 58 L49 149 L9 149 Z', iceCrystal);
  glass(ctx, 'M-56 137 L-6 137 L-6 180 L-76 180 Q-83 169-74 159 Z M6 137 L55 137 L74 159 Q86 175 73 180 L6 180 Z', night);
  glass(ctx, 'M-60-41 L61-41 L69 67 L-69 67 Z M-61-43 L-91-26 L-104 48 L-70 56 L-56 13 Z M59-43 L93-26 L105 48 L70 56 L57 13 Z', cranberry);
  glass(ctx, 'M-79-40 Q-62-57-49-42 L-48-24 L-89-17 Z M49-42 Q67-56 82-39 L90-18 L48-24 Z M-67 42 L68 42 L72 58 L-70 58 Z', champagne);
  for (const y of [-15, 4, 23]) strokeArt(ctx, `M-43 ${y} Q0 ${y + 15} 43 ${y}`, '#ffe4a7', 3);
  glass(ctx, 'M-50-87 L51-87 L48-37 Q1-17-48-37 Z', champagne);
  glass(ctx, 'M-54-91 L-64-153 Q1-175 65-151 L55-91 Q0-75-54-91 Z', night);
  glass(ctx, 'M-55-103 Q0-91 56-104 L54-91 Q0-77-54-91 Z', champagne);
  drawnStar(ctx, 0, -130, 20, champagne);
  dotArt(ctx, -23, -72, 4.1, '#201b27');
  dotArt(ctx, 23, -72, 4.1, '#201b27');
  glass(ctx, 'M-4-54 Q-24-75-45-52 Q-23-40-4-49 Q24-41 44-53 Q21-75-4-54 Z', night);
  strokeArt(ctx, 'M-15-42 Q0-35 15-42', '#fff5d0', 4);
  highlight(ctx, 32, -145);
}

function drawGingerbread(ctx) {
  glass(ctx, 'M-48-62 C-98-126-35-172 11-163 C68-157 87-102 54-67 L121-35 C153-21 145 14 117 22 L60 11 L82 133 C88 165 48 181 29 157 L1 102 L-30 158 C-45 180-89 167-80 132 L-61 11 L-117 24 C-150 22-150-16-119-34 Z', champagne);
  strokeArt(ctx, 'M-107-26 L-99-10 L-111 6 M107-27 L97-10 L110 7 M-68 126 Q-51 119-38 135 M42 132 Q55 119 71 126 M-21-91 Q0-69 22-91', '#fff2db', 5);
  dotArt(ctx, -20, -109, 5.4, '#fff3dd');
  dotArt(ctx, 21, -109, 5.4, '#fff3dd');
  for (const y of [-21, 12, 46]) roundGlass(ctx, 0, y, 8, 8, cranberry);
  bowArt(ctx, 0, -53, .54);
  highlight(ctx, -38, -143);
}

function drawCardinal(ctx) {
  strokeArt(ctx, 'M-151 118 Q-2 124 147 47 M-43 106 L-76 69 M55 79 L89 95', '#96735a', 11);
  strokeArt(ctx, 'M-146 113 Q-4 118 148 44 M-40 102 L-75 64', '#eaf6efc9', 4);
  glass(ctx, 'M-30 41 Q-90 55-143 83 L-117 67 L-142 69 L-85 22 L-34 13 Z', cranberry);
  glass(ctx, 'M-63 35 Q-71-30-14-51 Q11-61 26-87 L25-111 L55-91 L60-113 L79-77 Q113-55 90-21 Q90 52 26 77 Q-27 96-63 35 Z', cranberry);
  glass(ctx, 'M-58 23 Q-32-29 38-10 Q26 38-30 60 Z', cranberry);
  glass(ctx, 'M70-70 Q93-68 94-56 L81-33 L56-47 Z', night);
  glass(ctx, 'M92-67 L128-56 L92-48 Z', champagne);
  dotArt(ctx, 76, -61, 4.8, '#fff1d9');
  dotArt(ctx, 76, -61, 2.7, '#19212c');
  strokeArt(ctx, 'M10 65 L-2 103 M28 64 L23 96 M-15 108 L9 101 M14 101 L34 93', '#f4c398', 4);
  highlight(ctx, 40, -79, 9, '#ffebd3');
}

function drawFox(ctx) {
  glass(ctx, 'M-54 80 Q-94 66-113 18 Q-137 53-139 88 Q-134 139-72 149 Q-27 148 10 115 Z', champagne);
  glass(ctx, 'M-135 79 Q-103 83-79 117 Q-69 132-72 149 Q-131 142-139 91 Z', crystal);
  glass(ctx, 'M-81 94 Q-71 21-21-29 Q3-54 42-23 Q78 10 84 83 Q85 126 66 154 L-56 154 Q-82 145-81 94 Z', champagne);
  glass(ctx, 'M-29 14 Q3 32 31 8 Q54 59 45 132 L-31 141 Q-46 84-29 14 Z', crystal);
  glass(ctx, 'M-64-54 L-71-145 Q-24-140-3-99 Q22-109 37-104 Q54-145 92-148 L87-60 Q122-24 89 7 L15 44 L-60 9 Q-96-15-64-54 Z', champagne);
  glass(ctx, 'M-59-112 L-48-64 L-16-86 Z M79-116 L75-65 L53-86 Z', cranberry);
  glass(ctx, 'M-73-4 Q-51-43-11-23 L15 16 L38-23 Q71-43 100-3 L15 44 Z', crystal);
  roundGlass(ctx, 15, 14, 11, 8, night);
  dotArt(ctx, -25, -36, 5.4, '#261a21');
  dotArt(ctx, 57, -36, 5.4, '#261a21');
  highlight(ctx, 68, -125, 9);
}

function drawPolarBear(ctx) {
  glass(ctx, 'M-141 31 Q-137-36-72-56 Q-30-67 21-40 Q36-72 51-85 Q108-115 136-62 L151-38 Q146-22 118-17 L92-23 Q75 1 64 39 L70 97 Q75 126 46 129 L25 125 L11 87 L-54 89 L-73 128 L-102 127 L-100 91 Q-141 77-141 31 Z', crystal);
  roundGlass(ctx, 74, -91, 19, 20, crystal);
  glass(ctx, 'M-129 66 Q-102 48-73 62 L-75 94 L-103 139 L-128 137 Q-136 118-128 102 Z M25 60 Q46 46 65 65 L72 111 L81 129 Q78 143 49 139 L34 114 Z', iceCrystal, .79);
  roundGlass(ctx, 139, -43, 12, 8, night);
  dotArt(ctx, 107, -65, 4.5, '#253647');
  strokeArt(ctx, 'M100-34 Q112-24 129-28 M-120 1 Q-90-34-52-34 M-52 67 Q-30 68-9 64', '#f2fbfba0', 3);
  glass(ctx, 'M-154 147 L-116 128 L143 129 L165 147 L127 172 L-136 166 Z', iceCrystal, .66);
  highlight(ctx, -82, -28, 12, '#e6f9ff');
}

function drawPenguin(ctx) {
  glass(ctx, 'M-48 120 L-76 162 Q-69 174-32 169 L-6 148 L-12 122 Z M19 120 L6 148 L33 171 Q65 176 75 160 L46 122 Z', champagne);
  glass(ctx, 'M-67-35 Q-121-7-112 80 Q-97 112-82 87 L-58 28 Z M66-35 Q119-6 113 80 Q99 110 83 86 L58 28 Z', night);
  glass(ctx, 'M-76 21 Q-70-30-59-47 Q-71-126 0-139 Q68-134 62-48 Q77-17 78 41 Q74 136 0 150 Q-75 135-76 21 Z', night);
  glass(ctx, 'M0-54 Q-30-99-52-56 Q-38-28-58 1 Q-70 103 0 127 Q73 108 57 1 Q36-42 53-57 Q31-96 0-54 Z', crystal);
  glass(ctx, 'M-46-51 Q-20-62-7-33 L-44-4 L-59-13 Z M46-50 L58-16 L44-5 L6-33 Q25-65 46-50 Z', champagne, .62);
  glass(ctx, 'M-21-43 Q0-64 20-42 L1-21 Z', champagne);
  dotArt(ctx, -23, -70, 4.5, '#101923');
  dotArt(ctx, 22, -70, 4.5, '#101923');
  highlight(ctx, 31, 39, 11, '#efffff');
}

function drawOwl(ctx) {
  strokeArt(ctx, 'M-156 134 Q-21 118 143 143 M82 134 L116 110', '#c39879', 10);
  glass(ctx, 'M-84-12 Q-112 66-60 119 Q0 151 58 119 Q114 75 82-12 L69-80 Q52-119 0-113 Q-58-119-71-79 Z', crystal);
  glass(ctx, 'M-83 0 Q-117 51-66 119 Q-51 126-39 120 Q-58 80-63 21 Z M82 0 Q117 51 66 119 Q51 126 39 120 Q58 80 63 21 Z', violetCrystal);
  roundGlass(ctx, -34, -28, 35, 36, crystal);
  roundGlass(ctx, 34, -28, 35, 36, crystal);
  for (const x of [-35, 35]) {
    roundGlass(ctx, x, -26, 17, 17, champagne);
    dotArt(ctx, x, -25, 8, '#1c1b2a');
    dotArt(ctx, x - 3, -29, 3, '#fff7df');
  }
  glass(ctx, 'M-12-8 L0-19 L12-8 L0 11 Z', champagne);
  for (const y of [38, 58, 78, 98]) {
    strokeArt(ctx, `M-29 ${y} Q-21 ${y + 10}-13 ${y} M-8 ${y + 4} Q0 ${y + 14} 8 ${y + 4} M13 ${y} Q21 ${y + 10} 29 ${y}`, '#705f839b', 2.5);
  }
  strokeArt(ctx, 'M-45 127 L-48 140 M-34 128 L-35 141 M33 128 L33 140 M46 125 L47 141', '#fce4b7', 4);
  highlight(ctx, 54, -78, 8, '#f0eeff');
}

function bowArt(ctx, x, y, scale, colors = cranberry) {
  transformArt(ctx, x, y, scale, () => {
    glass(ctx, 'M-5 0 Q-29-48-67-41 Q-83-27-54-3 Q-35 8-5 0 Z M5 0 Q29-48 67-41 Q84-27 54-3 Q35 8 5 0 Z', colors);
    glass(ctx, 'M-5-1 L-13 13 L-36 58 L-49 39 L-65 44 L-31 5 Z M7-1 L18 14 L42 56 L50 37 L68 39 L33 3 Z', colors);
    roundGlass(ctx, 0, 0, 13, 10, colors);
    strokeArt(ctx, 'M-47-25 Q-29-21-14-5 M48-25 Q29-21 14-5', colors[2] + '9c', 2);
  });
}

function tinyFir(ctx, x, y, size, colors = evergreen) {
  transformArt(ctx, x, y, size, () => {
    glass(ctx, 'M0-70 L29-28 L17-32 L43-1 L25-4 L53 24 Q0 43-53 24 L-25-4 L-43-1 L-17-32 L-29-28 Z', colors);
    strokeArt(ctx, 'M-27-25 Q1-10 27-24 M-42 1 Q0 17 41 1', '#fff1ce92', 2);
    drawnStar(ctx, 0, -71, 11, champagne);
  });
}

function drawSnowGlobe(ctx) {
  roundGlass(ctx, 0, -20, 120, 123, iceCrystal);
  const dome = new Path2D();
  dome.ellipse(0, -20, 117, 120, 0, 0, Math.PI * 2);
  ctx.save();
  ctx.clip(dome);
  glow(ctx, 0, -25, 110, '#e2faff', .45);
  glass(ctx, 'M-116 42 Q-64 17 16 45 Q61 24 116 41 L100 106 L-100 106 Z', crystal);
  tinyFir(ctx, -38, 30, .9);
  tinyFir(ctx, 51, 36, .55, iceCrystal);
  for (let star = 0; star < 29; star += 1) {
    const x = (star * 67 % 213) - 107;
    const y = (star * 47 % 168) - 111;
    dotArt(ctx, x, y, .6 + star % 4 * .45, '#e6fbff');
  }
  ctx.restore();
  strokeArt(ctx, 'M-98-63 Q-81-108-49-117 M73 46 Q99 20 104-13', '#fbfffbdb', 5);
  glass(ctx, 'M-87 73 Q0 83 87 73 L109 115 Q105 135 87 139 L-87 139 Q-105 135-109 115 Z', champagne);
  strokeArt(ctx, 'M-94 112 Q0 128 95 112', '#fff3d8c4', 3);
  highlight(ctx, -75, -99, 14, '#ecffff');
}

function drawSleigh(ctx) {
  strokeArt(ctx, 'M-134 78 Q-127 114-88 115 L89 112 Q154 114 161 66 Q158 39 136 46 Q119 55 128 68 M-74 64 L-58 108 M54 56 L68 107', '#633c2f', 18);
  strokeArt(ctx, 'M-134 78 Q-127 114-88 115 L89 112 Q154 114 161 66 Q158 39 136 46 Q119 55 128 68 M-74 64 L-58 108 M54 56 L68 107', '#ffe1a0', 8);
  glass(ctx, 'M-111-14 L-113-82 Q-89-100-73-77 L-53-34 L29-33 Q70-38 95-61 Q120-73 116-44 Q115-10 92 37 Q54 82-13 78 Q-86 76-111 55 Z', cranberry);
  strokeArt(ctx, 'M-101-14 Q-7 2 55-18 Q86-30 105-44 M-97 43 Q-44 78 42 59 Q75 54 96 22', '#f9d489', 5);
  for (const [x, y, size] of [[-41,19,17],[0,25,12],[40,15,16]]) drawnStar(ctx, x, y, size, champagne);
  glass(ctx, 'M-52-46 L-57-92 L-6-99 L1-44 Z M4-44 L3-74 L45-79 L48-47 Z', evergreen);
  strokeArt(ctx, 'M-32-94 L-26-46 M22-77 L25-46', '#ffd790', 5);
  highlight(ctx, 101, -45, 14);
}

function drawNorthStar(ctx) {
  glow(ctx, 0, -13, 167, '#ffcf87', .47);
  for (const radius of [108, 143]) {
    ellipse(ctx, 0, -13, radius, radius);
    ctx.strokeStyle = '#ffce776b';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  for (let i = 0; i < 12; i += 1) {
    const angle = i * Math.PI / 6;
    const x = Math.cos(angle) * 142;
    const y = Math.sin(angle) * 142 - 13;
    dotArt(ctx, x, y, i % 3 === 0 ? 3 : 1.9, '#fee4ac');
  }
  drawnStar(ctx, 0, -13, 128, champagne, 8);
  const facets = new Path2D('M0-141 L14-41 L90-103 L31-24 L128-13 L31 1 L91 78 L14 17 L0 115 L-14 17 L-91 78 L-31 1 L-128-13 L-31-24 L-90-103 L-14-41 Z');
  ctx.strokeStyle = '#fff4bbbf';
  ctx.lineWidth = 1.35;
  ctx.stroke(facets);
  highlight(ctx, 0, -14, 19);
  highlight(ctx, 90, -104, 13);
}

function drawCrescent(ctx) {
  glow(ctx, -1, -14, 160, '#ceb2ff', .4);
  glass(ctx, 'M37-127 C-64-154-130-79-127 3 C-125 76-61 125 4 123 C66 122 110 80 123 44 C66 82 1 53-24 1 C-51-55-12-109 37-127 Z', violetCrystal);
  strokeArt(ctx, 'M-4-109 Q-98-94-107-8 Q-119 65-39 103', '#fff1fa9b', 4);
  for (const [x,y,r] of [[40,-56,16],[89,-23,9],[67,14,6],[109,-83,11],[-93,43,10],[-58,78,6]]) {
    drawnStar(ctx, x, y, r, champagne, 4);
  }
  highlight(ctx, -62, -103, 15, '#f8eaff');
}

function drawAurora(ctx) {
  for (let layer = 0; layer < 5; layer += 1) {
    const y = layer * 17 - 110;
    for (let strand = 0; strand < 16; strand += 1) {
      const shift = strand * 2.3;
      strokeArt(ctx, `M-167 ${y + 61 + shift} C-82 ${y - 55 + shift}-33 ${y - 52 + shift} 23 ${y + 4 + shift} Q80 ${y + 67 + shift} 170 ${y - 31 + shift}`, ['#69eab82a','#bcc9fa31','#b2ffff29','#8ed1aa31','#afe8c928'][layer], 3 + strand * .1);
    }
  }
  glass(ctx, 'M-165 113 L-93 22 L-51 64 L-10-8 L51 88 L89 48 L165 113 L165 149 L-165 149 Z', iceCrystal, .74);
  glass(ctx, 'M-140 94 L-93 22 L-55 59 L-79 51 L-90 67 L-102 60 Z M-46 49 L-10-8 L34 63 L-5 38 L-13 41 L-22 24 Z', crystal);
  highlight(ctx, -92, -99, 18, '#dcffda');
  highlight(ctx, 100, -125, 10, '#e6edff');
}

function ornament(ctx, x, y, radius, colors) {
  transformArt(ctx, x, y, radius / 55, () => {
    strokeArt(ctx, 'M0-167 L0-61', '#ffe4a6aa', 2.5);
    glass(ctx, 'M-14-61 L14-61 L18-43 L-18-43 Z', champagne);
    roundGlass(ctx, 0, 2, 55, 55, colors);
    strokeArt(ctx, 'M-45-22 C-43-37-23-46-15-46 M-47 13 Q0 34 48 10 M-42 28 Q0 49 42 24', colors[2] + 'ab', 2.7);
    drawnStar(ctx, 14, 4, 18, champagne, 4);
    highlight(ctx, -32, -27, 10, colors[2]);
  });
}

function drawBaubles(ctx) {
  ornament(ctx, -80, -15, 49, cranberry);
  ornament(ctx, 75, 1, 53, champagne);
  ornament(ctx, -7, 64, 63, evergreen);
  highlight(ctx, 120, 98, 12);
}

function leafArt(ctx, x, y, scale, angle, colors = evergreen) {
  transformArt(ctx, x, y, scale, () => {
    glass(ctx, 'M0 27 Q-16 15-16 4 L-27-4 L-18-13 L-24-26 L-12-26 L0-50 L12-29 L24-28 L19-15 L28-7 L16 3 Q15 18 0 27 Z', colors);
    strokeArt(ctx, 'M0 22 L0-43 M0 5 L-13-12 M0-9 L13-21', colors[2] + '92', 1.75);
  }, angle);
}

function berryCluster(ctx, x, y, scale) {
  transformArt(ctx, x, y, scale, () => {
    for (const [bx, by] of [[-8,4],[9,2],[1,-9]]) roundGlass(ctx, bx, by, 9, 9, cranberry);
  });
}

function drawWreath(ctx) {
  ellipse(ctx, 0, -13, 104, 104);
  ctx.strokeStyle = '#294c37';
  ctx.lineWidth = 26;
  ctx.stroke();
  for (let i = 0; i < 24; i += 1) {
    const angle = i * Math.PI / 12;
    leafArt(ctx, Math.cos(angle) * 105, -13 + Math.sin(angle) * 105, .76, angle + Math.PI * .38, i % 3 === 0 ? evergreen : ['#182a29','#507759','#ddf4b6']);
    if (i % 4 === 0) berryCluster(ctx, Math.cos(angle) * 101, -13 + Math.sin(angle) * 101, .89);
  }
  bowArt(ctx, 0, 102, .77);
  highlight(ctx, 82, -81, 11, '#edf5b6');
}

function drawBells(ctx) {
  for (const [x, angle] of [[-53, .36], [58, -.38]]) {
    transformArt(ctx, x, 20, .88, () => {
      roundGlass(ctx, 0, 67, 17, 19, champagne);
      glass(ctx, 'M-17-72 Q-1-85 17-72 L19-57 Q52-45 54-7 Q59 23 74 45 L73 60 Q0 80-73 60 L-74 45 Q-59 23-54-7 Q-50-45-19-57 Z', champagne);
      strokeArt(ctx, 'M-73 43 Q0 62 73 43 M-40-9 Q-37-40-19-48 M-43 23 Q-34 12-32-9', '#fff2beab', 4);
      highlight(ctx, -38, -23, 11);
    }, angle);
  }
  bowArt(ctx, 0, -75, .86, cranberry);
}

function caneArt(ctx, x, y, angle) {
  transformArt(ctx, x, y, .94, () => {
    const cane = 'M-4 134 L-4-72 C-4-121 65-128 77-79 Q82-63 71-45';
    strokeArt(ctx, cane, '#692136', 39);
    strokeArt(ctx, cane, '#ffeaea', 32);
    ctx.save();
    ctx.setLineDash([20,16]);
    strokeArt(ctx, cane, '#b51e42', 31);
    ctx.restore();
    strokeArt(ctx, 'M-12 123 L-12-77 Q-9-121 44-121', '#fff4e7af', 4);
    highlight(ctx, 31, -107, 10, '#fff6eb');
  }, angle);
}

function drawCandyCane(ctx) {
  caneArt(ctx, 41, 14, -.52);
  caneArt(ctx, -45, 14, .55);
  bowArt(ctx, -3, 43, .66, evergreen);
}

function drawGift(ctx) {
  glass(ctx, 'M-111-38 L0-7 L112-38 L100 104 L0 143 L-101 104 Z', violetCrystal);
  glass(ctx, 'M0-7 L112-38 L100 104 L0 143 Z', violetCrystal, .72);
  glass(ctx, 'M-124-51 L-2-92 L126-54 L0-7 Z M-124-51 L0-7 L0 18 L-122-24 Z M0-7 L126-54 L124-24 L0 18 Z', violetCrystal);
  glass(ctx, 'M-21 10 L21 10 L20 135 L0 143 L-20 135 Z M-21-11 L-21-84 L-1-92 L20-86 L21-10 L0-2 Z', champagne);
  strokeArt(ctx, 'M-108-45 L-12-77 M25 122 L89 97', '#fff1d69a', 4);
  bowArt(ctx, 0, -71, .92, champagne);
  highlight(ctx, -47, -52, 12);
}

function houseArt(ctx, x, y, scale, colors = champagne) {
  transformArt(ctx, x, y, scale, () => {
    glass(ctx, 'M31-32 L31-89 L55-89 L55-26 Z', cranberry);
    glass(ctx, 'M-64-21 L0-73 L64-20 L64 57 L-64 57 Z', colors);
    glass(ctx, 'M-84-16 L0-92 L84-16 L68-7 L0-66 L-69-5 Z', crystal);
    glass(ctx, 'M-14 19 Q0 6 14 19 L14 57 L-14 57 Z', night);
    for (const windowX of [-41, 41]) {
      glow(ctx, windowX, 15, 25, '#ffd68b', .55);
      glass(ctx, `M${windowX - 9} 3 H${windowX + 9} V27 H${windowX - 9} Z`, champagne);
      strokeArt(ctx, `M${windowX - 8} 15 H${windowX + 8} M${windowX} 4 V26`, '#5c392ec4', 1.4);
    }
    highlight(ctx, -36, -51, 7, '#edfaff');
  });
}

function drawCabin(ctx) {
  glass(ctx, 'M-170 103 Q-63 59 38 87 Q116 72 172 97 L160 131 Q0 163-165 132 Z', iceCrystal, .72);
  tinyFir(ctx, -112, 54, 1.08);
  tinyFir(ctx, 111, 55, .92);
  houseArt(ctx, -1, 22, 1.26);
  strokeArt(ctx, 'M47-104 Q27-122 60-135 Q81-145 66-161', '#f7ead16e', 3);
  highlight(ctx, 50, 40, 10);
}

function drawVillage(ctx) {
  glass(ctx, 'M-169 93 Q-50 48 46 77 Q108 45 173 81 L165 137 L-161 137 Z', iceCrystal, .7);
  houseArt(ctx, -99, 37, .72, violetCrystal);
  houseArt(ctx, 102, 33, .78, evergreen);
  houseArt(ctx, 0, 48, 1.05, cranberry);
  tinyFir(ctx, -127, 65, .54);
  tinyFir(ctx, 132, 71, .57, iceCrystal);
  highlight(ctx, 0, -44, 11, '#fbd9ff');
}

function drawTrain(ctx) {
  strokeArt(ctx, 'M-165 107 H165 M-154 119 H153', '#dadcf3b5', 5);
  glass(ctx, 'M-122-29 L-70-29 L-62 62 L-137 62 L-140 45 L-130 33 Z M-67-1 H23 Q48 0 51 26 V62 H-68 Z M56-20 H144 L144 60 H56 Z', cranberry);
  glass(ctx, 'M-49-40 H-22 L-25 3 H-44 Z M-145-36 H-67 L-71-25 H-141 Z M-139 59 H149 V74 H-139 Z', champagne);
  glass(ctx, 'M-120-16 H-89 V12 H-120 Z M70-7 H95 V24 H70 Z M106-7 H131 V24 H106 Z', champagne);
  for (const x of [-114, -62, 10, 76, 126]) {
    roundGlass(ctx, x, 76, 20, 20, night);
    roundGlass(ctx, x, 76, 11, 11, champagne);
  }
  for (const [x,y,r] of [[-27,-52,12],[-18,-75,15],[1,-100,21],[35,-117,24]]) glow(ctx, x, y, r * 1.7, '#e1e7f0', .52);
  highlight(ctx, -106, -6, 12);
}

function drawMountains(ctx) {
  glass(ctx, 'M-171 70 L-127-37 L-83 12 L-28-93 L30 28 L86-54 L169 73 L169 140 L-171 140 Z', iceCrystal);
  glass(ctx, 'M-168 100 L-120 40 L-61 108 L-20 54 L22 103 L68 17 L167 106 V159 H-166 Z', night);
  glass(ctx, 'M-145-1 L-127-37 L-96-4 L-119-12 L-125 2 L-133-6 Z M-63-18 L-28-93 L11-14 L-12-34 L-25-27 L-37-50 L-47-27 Z M60-18 L86-54 L119-7 L90-19 L84-10 L75-23 Z', crystal);
  strokeArt(ctx, 'M-158 145 Q-60 124 29 151 Q89 155 152 143 M-122 154 Q-50 149 3 164', '#b9e8ffb7', 3);
  highlight(ctx, -29, -90, 13, '#deffff');
}

function towerArt(ctx, x, y, scale, colors = iceCrystal) {
  transformArt(ctx, x, y, scale, () => {
    glass(ctx, 'M-25-22 H25 L29 54 H-29 Z M-29-24 L0-91 L29-24 Z', colors);
    glass(ctx, 'M-7 9 Q0-7 7 9 V24 H-7 Z', crystal);
    strokeArt(ctx, 'M0-89 V-109 Q13-105 22-110', '#ecf9ff', 2);
  });
}

function drawCastle(ctx) {
  glass(ctx, 'M-146 101 L-131 68 H133 L150 100 L113 133 H-108 Z', iceCrystal, .72);
  towerArt(ctx, -97, 36, .94);
  towerArt(ctx, 97, 36, .94);
  towerArt(ctx, -59, 8, .86, crystal);
  towerArt(ctx, 62, 8, .86, crystal);
  towerArt(ctx, 0, 1, 1.48);
  glass(ctx, 'M-80 35 H80 V97 H-80 Z', iceCrystal);
  glass(ctx, 'M-28 98 V66 Q0 25 28 66 V98 Z', night);
  strokeArt(ctx, 'M-23 96 V67 Q0 35 23 67 V96 M-75 49 H75', '#d4f1ffe1', 2.5);
  highlight(ctx, -11, -91, 11, '#e4ffff');
}

function drawCandle(ctx) {
  glow(ctx, 0, -83, 122, '#ffc372', .57);
  glass(ctx, 'M-66-15 Q0-42 66-14 L68 102 Q56 127-1 130 Q-62 125-68 101 Z', cranberry);
  roundGlass(ctx, 0, -15, 67, 17, champagne);
  glass(ctx, 'M-13-25 L-7-54 L1-55 L1-23 Z', night);
  glass(ctx, 'M-12-45 Q-46-62-17-101 Q0-122-3-138 Q36-105 27-70 Q23-46-12-45 Z', champagne);
  glass(ctx, 'M-10-52 Q-19-70-3-90 Q7-77 10-62 Z', crystal);
  strokeArt(ctx, 'M-37 6 V88 Q-24 97-18 78 L-17 35 M40 19 L39 80', '#ffb3a7aa', 4);
  leafArt(ctx, -65, 108, .86, -1.42);
  leafArt(ctx, 65, 104, .85, 1.42);
  berryCluster(ctx, -52, 116, .92);
  berryCluster(ctx, 50, 118, .9);
  highlight(ctx, 4, -102, 14);
}

function drawHolly(ctx) {
  strokeArt(ctx, 'M-112 103 Q-19 56 46-21 Q70-54 91-115', '#b8c98e', 8);
  for (const [x,y,scale,angle] of [[-47,43,1.42,-.96],[7,55,1.38,2.03],[0,-16,1.31,-1.06],[63,-11,1.39,1.44],[56,-78,1.14,-.44],[97,-94,.9,1.12]]) {
    leafArt(ctx, x, y, scale, angle);
  }
  berryCluster(ctx, -4, 11, 1.43);
  berryCluster(ctx, 44, -38, 1.23);
  highlight(ctx, 20, 2, 11);
}

function drawStocking(ctx) {
  strokeArt(ctx, 'M-47-90 Q-70-137-91-107 Q-99-86-77-79', '#ffedb0', 7);
  glass(ctx, 'M-69-79 L61-59 L46 49 Q58 87 107 89 Q141 103 122 131 Q95 160 24 140 L-66 113 Q-92 97-83 65 Z', cranberry);
  glass(ctx, 'M-82-97 Q-16-92 70-73 L63-35 Q-11-56-86-59 Z M67 77 Q105 85 122 93 Q146 115 120 134 Q107 146 78 146 Q78 116 67 77 Z', crystal);
  strokeArt(ctx, 'M-74-85 Q-2-79 59-61 M-72-66 Q-5-59 58-44 M-56-42 L-69 58 Q-70 82-60 97', '#fce9ced0', 3);
  drawnStar(ctx, -6, 29, 30, champagne, 4);
  leafArt(ctx, 10, -61, .48, 1.14);
  berryCluster(ctx, 13, -58, .5);
  highlight(ctx, -36, -75, 13);
}

function drawSnowflake(ctx) {
  glow(ctx, 0, 0, 163, '#aee3ff', .53);
  for (let arm = 0; arm < 6; arm += 1) {
    transformArt(ctx, 0, 0, 1, () => {
      glass(ctx, 'M-8 0 L-10-49 L-37-73 L-39-92 L-12-73 L-15-104 L0-135 L15-104 L12-73 L39-92 L37-73 L10-49 L8 0 Z', iceCrystal);
      strokeArt(ctx, 'M0-127 V-8 M-34-85 L0-57 L33-85', '#e7fbffce', 2);
      highlight(ctx, 0, -129, 10, '#ecfaff');
    }, arm * Math.PI / 3);
  }
  roundGlass(ctx, 0, 0, 15, 15, crystal);
  highlight(ctx, 0, 0, 16, '#f0ffff');
}

function drawCocoa(ctx) {
  glass(ctx, 'M67-33 Q145-44 142 18 Q139 70 61 67 L60 46 Q116 43 114 17 Q117-10 72-9 Z', cranberry);
  glass(ctx, 'M-104-41 Q-17-72 80-41 L69 68 Q56 105-12 106 Q-80 105-97 71 Z', cranberry);
  roundGlass(ctx, -13, -41, 92, 26, champagne);
  roundGlass(ctx, -13, -42, 77, 17, ['#271926','#815644','#ca986b']);
  for (const [x,y,r] of [[-48,-42,11],[-6,-48,12],[29,-41,11],[5,-34,8]]) roundGlass(ctx, x, y, r, r * .68, crystal);
  drawnStar(ctx, -9, 30, 32, champagne, 4);
  for (const x of [-42, -5, 36]) {
    strokeArt(ctx, `M${x} -67 Q${x - 23} -94 ${x - 1} -113 Q${x + 13} -133 ${x - 3} -155`, '#f6e5d975', 4.5);
  }
  highlight(ctx, 56, 27, 11);
}

function renderSubject(ctx, artwork, offset, random) {
  drawLandscape(ctx, artwork.palette, artwork.design, random);
  const { glass: tint, light, ground } = artwork.palette;
  const center = 225 + offset;
  glow(ctx, center, 505, 240, tint, .23);
  const floor = ctx.createLinearGradient(0, 720, 0, 960);
  floor.addColorStop(0, ground + '00');
  floor.addColorStop(1, ground);
  ctx.fillStyle = floor;
  ctx.fillRect(0, 720, artWidth, 256);

  transformArt(ctx, center, 743, 1, () => {
    ctx.scale(1, .2);
    glow(ctx, 0, 0, 155, tint, .54);
    glow(ctx, 0, 6, 97, light, .51);
  });
  transformArt(ctx, center, 535, 1.04, () => artwork.draw(ctx));

  for (let i = 0; i < 10; i += 1) {
    const x = 25 + random() * 400;
    const y = 341 + random() * 461;
    if (Math.abs(x - center) < 93 && y > 395 && y < 714) continue;
    sparkle(ctx, x, y, 2 + random() * 5.1, light, .35 + random() * .48);
  }
}
