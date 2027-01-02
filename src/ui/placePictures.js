/** A small picture for every stall one can open. Drawn by hand as SVG, fixed text only. */
const frame = (sky, body) => `<svg viewBox="0 0 96 52" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="96" height="52" fill="${sky}"/>${body}</svg>`;
const house = (x, y, width, roof, wall, windows = 2) => `<path d="M${x} ${y}h${width}v30h-${width}z" fill="${wall}"/><path d="M${x - 3} ${y}l3-5h${width}l3 5z" fill="${roof}"/>${Array.from({ length: windows }, (_, i) => `<path d="M${x + 4 + i * 9} ${y + 6}h5v7h-5z" fill="#ffd98a"/>`).join('')}`;
const PICTURES = {
  street: frame('#f6c98d', `${house(2, 14, 23, '#7c3a22', '#a8502f')}${house(30, 8, 23, '#6a2f1c', '#b9603a')}${house(60, 16, 32, '#7c3a22', '#9c4a2c', 3)}<path d="M0 40h96v12H0z" fill="#5b5350"/><path d="M6 46h12m10 0h12m10 0h12m10 0h12" stroke="#f1e2c0" stroke-width="1.6"/><path d="M58 34h17l5 5v6H55v-7z" fill="#2f7f78"/><circle cx="61" cy="45" r="3.2" fill="#221b19"/><circle cx="75" cy="45" r="3.2" fill="#221b19"/>`),
  basantapur: frame('#9cc9e6', `<path d="M0 42h96v10H0z" fill="#b98e6c"/><path d="M4 24h34v18H4z" fill="#a8502f"/><path d="M1 24l4-5h32l4 5z" fill="#5d2b1a"/><path d="M9 29h6v8H9zm10 0h6v8h-6zm10 0h5v8h-5z" fill="#4a2415"/><path d="M58 14h20v28H58z" fill="#b25734"/><path d="M50 31l6-6h24l6 6z" fill="#5d2b1a"/><path d="M53 21l5-6h20l5 6z" fill="#6d3420"/><path d="M58 11l10-8 10 8z" fill="#5d2b1a"/><path d="M65 33h6v9h-6z" fill="#3d1d12"/>`),
  pokhara: frame('#a9d6ee', '<path d="M0 30L16 14l8 8L42 4l15 17 10-9 29 18z" fill="#f4f7fb"/><path d="M42 4l15 17-9 2z" fill="#c3d0e2"/><path d="M0 30q20-9 44-3t52-3v10H0z" fill="#4d7c50"/><path d="M0 32h96v20H0z" fill="#4f97a6"/><path d="M8 38h16m36 2h20M22 47h16m34 0h14" stroke="#a9d8dd" stroke-width="1.5"/><path d="M36 39h26l-5 6H41z" fill="#c4452f"/><path d="M41 39h16" stroke="#f1cf7a" stroke-width="1.6"/>'),
  chitwan: frame('#cfe3c0', '<path d="M0 22q12-10 24-3t24-4 24 3 24-4v20H0z" fill="#5c8350"/><circle cx="12" cy="17" r="9" fill="#3f7040"/><circle cx="84" cy="15" r="11" fill="#3f7040"/><path d="M10 22h4v12h-4zm72 0h4v12h-4z" fill="#694529"/><path d="M0 32h96v8H0z" fill="#9aa650"/><path d="M0 40h96v12H0z" fill="#5f9384"/><path d="M34 38v-7q1-9 14-9 11 0 13 6l8 1 3-5 1 7q0 5-7 5l-3 2h-4v0h-4l-1-3H43v3z" fill="#7b7772"/><path d="M37 37h5v3h-5zm18 0h5v3h-5z" fill="#625e5a"/><path d="M6 46h18m44 2h20" stroke="#b0cdbf" stroke-width="1.5"/>'),
  namche: frame('#7db4e0', '<path d="M0 36L18 10l8 9L44 2l14 18 12-11 26 27z" fill="#f4f7fb"/><path d="M44 2l14 18-9 1-3-7zM18 10l8 9-6 1z" fill="#b9c8de"/><path d="M0 34q24-8 48-2t48-2v22H0z" fill="#7d8a55"/><path d="M8 32h20v12H8zm32 4h20v12H40zm30-5h20v12H70z" fill="#b0a99b"/><path d="M5 32l4-6h18l4 6z" fill="#2f6ca3"/><path d="M37 36l4-6h18l4 6z" fill="#b8402f"/><path d="M67 31l4-6h18l4 6z" fill="#3f8a66"/><path d="M12 35h4v5h-4zm8 0h4v5h-4zm24 4h4v5h-4zm8 0h4v5h-4zm22-5h4v5h-4zm8 0h4v5h-4z" fill="#ffe2a0"/>'),
};

export function createPicture(id) {
  const holder = document.createElement('span');
  holder.className = 'place-picture';
  holder.innerHTML = PICTURES[id];
  return holder;
}
