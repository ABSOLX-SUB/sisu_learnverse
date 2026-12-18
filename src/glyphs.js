const paths = {
  lesson: 'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
  game: 'M9 3h6m-5 0v6L4 19a1.5 1.5 0 0 0 1.4 2h13.2a1.5 1.5 0 0 0 1.4-2L14 9V3M8 13h8',
  library: 'M4 4v16m4-16v16m4-15 4-1 5 15-4 1z',
  personalize: 'M3 6h3m4 0h11M3 12h11m4 0h3M3 18h5m4 0h9M6 4v4h4V4zm8 6v4h4v-4zm-6 6v4h4v-4z',
  pricing: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2zM2 10h20M6 15h3',
  panel: 'M5 3.5h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2v-13q0-2 2-2ZM9 4v16',
  chevron: 'm9 6 6 6-6 6',
  menu: 'M3 5h18M3 12h18M3 19h18',
  bookmark: 'M6 3h12q1 0 1 1v17l-7-4-7 4V4q0-1 1-1z',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zM16 16l5 5',
  grid: 'M3.5 3.5h6.5V10H3.5zm10.5 0h6.5V10H14zM3.5 14H10v6.5H3.5zM14 14h6.5v6.5H14z',
  list: 'M8 5h13M8 12h13M8 19h13M3 5h.8M3 12h.8M3 19h.8',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0zM12 7v5l3.5 2',
  check: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0zm-13 0 2.75 2.75L16 9.5',
  credit: 'M20 8c0 3.6-16 3.6-16 0S20 4.4 20 8ZM4 8v8c0 3.6 16 3.6 16 0V8M4 12c0 3.6 16 3.6 16 0',
};
export const glyph = (id) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[id]}"/></svg>`;
