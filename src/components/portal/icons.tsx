/* Small line icons for the portal navigation, drawn on a 20 px grid. */
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export const Icon = {
  overview: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path {...P} d="M3 9.5 10 4l7 5.5V16a1 1 0 0 1-1 1h-3.5v-4.5h-5V17H4a1 1 0 0 1-1-1z" /></svg>,
  orders: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path {...P} d="M3.5 6.5 10 3l6.5 3.5v7L10 17l-6.5-3.5zM3.5 6.5 10 10l6.5-3.5M10 10v7" /></svg>,
  new: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path {...P} d="M10 4v12M4 10h12" /></svg>,
  documents: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path {...P} d="M5.5 2.8h6l3.5 3.5v10.4a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V3.3a.5.5 0 0 1 .5-.5zM11.5 2.8v3.5H15M7.5 10.5h5M7.5 13.5h5" /></svg>,
  requests: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path {...P} d="M3.5 4.5h13v9h-8l-3.5 3v-3h-1.5z" /></svg>,
  check: () => <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path {...P} strokeWidth={1.9} d="M2.5 6.3 5 8.8l4.5-5.3" /></svg>,
  arrow: () => <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path {...P} strokeWidth={1.8} d="M2 7h9.5M8 3.2 11.8 7 8 10.8" /></svg>,
  back: () => <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path {...P} strokeWidth={1.8} d="M12 7H2.5M6 3.2 2.2 7 6 10.8" /></svg>,
};
