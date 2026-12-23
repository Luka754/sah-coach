// Enotne črtne ikone. Barvo in velikost dobijo od besedila okoli sebe (.ico v app.css).
const PATHS = {
  knight: `<path d="M8 20h10.500c.500-7-1-13-8-14.500L9 3.500 8 6.500C5.500 8.500 4.500 11 4 13.500L6 15.500l5-2.500c0 2.500-3 3.500-3 7z"/><path d="M9.500 9.300v.100"/>`,
  flame: `<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3.500 2-4.500.500 1.500 1.500 2 2 2 .500-2.500-.500-5 1-8z"/>`,
  chart: `<path d="M4 4v16h16"/><path d="M7.500 15l4-5 3 3 5-7"/>`,
  target: `<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".800"/>`,
  check: `<path d="M5 12.500l4.500 4.500L19 7.500"/>`,
  arrow: `<path d="M5 12h14M13 6l6 6-6 6"/>`,
  sound: `<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>`,
  hint: `<path d="M9 17.500h6M10 20.500h4M8.500 14.500a5.500 5.500 0 1 1 7 0c-.700.600-1 1.300-1 2h-5c0-.700-.300-1.400-1-2z"/>`,
  undo: `<path d="M8.500 5L4.500 9l4 4"/><path d="M4.500 9H14a5 5 0 0 1 0 10h-3"/>`,
  restart: `<path d="M19 12a7 7 0 1 1-2.200-5.100"/><path d="M19.500 3.500v4h-4"/>`,
  flag: `<path d="M6 21V4M6 5c4-2.500 7 2.500 12 0v8.500c-5 2.500-8-2.500-12 0"/>`,
  flip: `<path d="M8 20V5M4.500 8.500L8 5l3.500 3.500M16 4v15M12.500 15.500L16 19l3.500-3.500"/>`,
  eye: `<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>`,
  prev: `<path d="M14.500 6l-6 6 6 6"/>`,
  next: `<path d="M9.500 6l6 6-6 6"/>`,
  first: `<path d="M17.500 6l-6 6 6 6M7 6v12"/>`,
  last: `<path d="M6.500 6l6 6-6 6M17 6v12"/>`,
  download: `<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 19.500h14"/>`,
  gear: `<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>`,
  play: `<path d="M8 5.500l10.500 6.500L8 18.500z"/>`,
  branch: `<path d="M7 4v16M7 14c0-4 10-2 10-8M14 8.500L17 5.500l3 3"/>`,
  search: `<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5"/>`,
  book: `<path d="M12 6.500C10 5 7 4.500 4 5v13c3-.500 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.500-6 0-8 1.500zM12 6.500v13"/>`,
  robot: `<rect x="5" y="8.500" width="14" height="10.500" rx="3"/><path d="M12 8.500V5M9.500 13v1M14.500 13v1"/><circle cx="12" cy="4" r="1"/>`,
  lock: `<rect x="5.500" y="10.500" width="13" height="9" rx="2"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>`,
  close: `<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>`,
  mute: `<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>`,
}
// Statični gumbi v index.html imajo <i data-ico="ime"></i>.
export const fillIcons = () => document.querySelectorAll("[data-ico]").forEach((el) => { el.outerHTML = icon(el.dataset.ico) })
export const icon = (name) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${PATHS[name]}</svg>`
