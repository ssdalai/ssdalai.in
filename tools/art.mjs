// Geometric covers, deliberately independent of user data and screenshots.
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export function art(p) {
  const icons = {
    foliopeak:
      '<path fill="currentColor" d="M0 45 27 2H40L13 45ZM21 45 42 12 63 45H49L42 34 34 45Z"/>',
    bondbook:
      '<g stroke="currentColor" stroke-width="2" fill="none">' +
      repeat(
        3,
        (i) =>
          `<path transform="translate(0 ${i * 9})" d="M3 15 32 1 61 15 32 29Z"/>`,
      ) +
      "</g>",
    "rate-limiter": repeat(
      15,
      (i) =>
        `<rect x="${i * 4}" y="${Math.abs(i - 7) * 2}" width="2.8" height="${46 - Math.abs(i - 7) * 4}" fill="currentColor"/>`,
    ),
    concrete: repeat(
      4,
      (i) =>
        `<path stroke="currentColor" stroke-width="3" fill="none" d="M${i * 13} 2l15 15-8 9 16 17"/>`,
    ),
    shopledger:
      '<path d="M0 4H60M0 17H48M0 30H60M0 43H37" stroke="currentColor" stroke-width="7"/>',
    "context-atlas": repeat(
      4,
      (i) =>
        `<ellipse cx="32" cy="24" rx="31" ry="10" transform="rotate(${i * 45} 32 24)" fill="none" stroke="currentColor" stroke-width="2"/>`,
    ),
    ecg: '<path stroke="currentColor" stroke-width="3" fill="none" d="M0 24h14l6-10 5 18 8-30 6 44 7-22h18"/>',
    melanoma: repeat(
      12,
      (i) =>
        `<ellipse transform="rotate(${i * 30} 32 24)" cx="32" cy="9" rx="4" ry="9" fill="currentColor"/>`,
    ),
    gdp: '<path stroke="currentColor" stroke-width="4" fill="none" d="M0 41 20 23 30 31 60 4m-22 0h22v22"/>',
    sudoku: repeat(
      9,
      (i) =>
        `<rect x="${9 + (i % 3) * 16}" y="${2 + Math.floor(i / 3) * 16}" width="12" height="12" fill="currentColor" opacity="${[1, 5, 6].includes(i) ? 0.4 : 1}"/>`,
    ),
  };
  const ix = Object.keys(icons).indexOf(p.id);
  const lines = repeat(38, (i) => {
    const y = i * 7;
    if (ix === 0)
      return `<path d="M-5 ${223 + y} 158 ${170 + y} 230 ${211 + y} 423 ${88 + y} 550 ${155 + y} 805 ${10 + y}"/>`;
    if (ix === 1)
      return `<ellipse cx="400" cy="210" rx="${195 + i * 9}" ry="${82 + i * 4.7}" transform="rotate(${-11 + i * 0.55} 400 210)"/>`;
    if (ix % 3 === 2)
      return `<path d="M0 ${280 + y}Q230 ${-120 + y} 400 ${205 + y}T800 ${60 + y}"/>`;
    if (ix % 3 === 0)
      return `<circle cx="${630 - i * 13}" cy="200" r="${i * 10 + 42}"/>`;
    return `<path d="M${i * 22 - 300} 0l360 400 M${i * 22 + 250} 0l-220 400"/>`;
  });
  return `<div class="cover c-${p.id}" aria-hidden="true" style="background:${p.color};color:${p.ink}"><svg class="pattern" viewBox="0 0 800 400" preserveAspectRatio="none" fill="none" stroke="currentColor">${lines}</svg><div><svg viewBox="0 0 64 48">${icons[p.id]}</svg>${p.name}</div></div>`;
}
