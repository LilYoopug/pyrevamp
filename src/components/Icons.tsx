import heart from "../assets/heart.svg";
import bolt from "../assets/bolt.svg";
import target from "../assets/target.svg";
// Art from the pre-overhaul ludolang assets (heart, streak flame, XP bolt, accuracy target).
const img = (src: string) => ({ s = 26, dim = false }: { s?: number; dim?: boolean }) =>
  <img src={src} width={s} height={s} alt="" className={dim ? "dim" : undefined} />;
export const Heart = img(heart), Bolt = img(bolt), Target = img(target);
// The original flame asset has a flat, clipped left edge, so this is redrawn in the same two oranges.
export const Flame = ({ s = 26 }: { s?: number; dim?: boolean }) => <svg width={s} height={s} viewBox="2 1.5 28 28" aria-hidden><path d="M16 2.5c.4 4.6 8.8 8.4 8.8 16.4 0 5-3.9 9.1-8.8 9.1s-8.8-4.1-8.8-9.1c0-3.8 1.9-6.3 3.5-8 .5 1.9 1.4 3.2 2.6 3.7C13 10.4 13.8 6 16 2.5z" fill="#ff9600" /><path d="M16 15.2c1.6 1.9 4.3 4.3 4.3 6.9 0 2.3-1.9 4.1-4.3 4.1s-4.3-1.8-4.3-4.1c0-2.6 2.7-5 4.3-6.9z" fill="#ffc800" /></svg>;

const svg = (d: React.ReactNode) => ({ s = 30 }: { s?: number }) =>
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{d}</svg>;
export const Check = svg(<path d="M5 12.5l4.5 4.5L19 7.5" />);
export const Lock = svg(<><rect x="5" y="11" width="14" height="9" rx="2.5" fill="currentColor" /><path d="M8 11V8a4 4 0 018 0v3" /></>);
export const Play = svg(<path d="M8 5.5v13l11-6.5z" fill="currentColor" />);
export const Close = svg(<path d="M6 6l12 12M18 6L6 18" />);
export const Speaker = ({ off = false }: { off?: boolean }) => svg(<><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />{off ? <path d="M16 9l5 6M21 9l-5 6" /> : <path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" />}</>)({ s: 22 });

const fill = (d: React.ReactNode, vb = "0 0 32 32") => ({ s = 32 }: { s?: number }) =>
  <svg width={s} height={s} viewBox={vb} fill="none" aria-hidden>{d}</svg>;
export const Gem = fill(<><path d="M9 6h14l6 7-13 14L3 13z" fill="#4bb0f6" /><path d="M3 13h26L16 27z" fill="#2f8fd6" /><path d="M9 6l-2 7h6zM23 6l2 7h-6z" fill="#8fd2ff" /></>);
export const Star = fill(<path d="M16 3l3.6 7.6 8.4 1-6.2 5.8 1.7 8.3L16 21.5 8.5 25.7l1.7-8.3L4 11.6l8.4-1z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />);
export const Trophy = fill(<><path d="M9 4h14v8a7 7 0 01-14 0z" fill="currentColor" /><path d="M9 7H4c0 5 2 7 5 7M23 7h5c0 5-2 7-5 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /><path d="M16 19v5M10 28h12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></>);
export const Book = fill(<path d="M5 6c4-1.5 8-1 11 1.5C19 5 23 4.5 27 6v19c-4-1.5-8-1-11 1.5C13 24 9 23.5 5 25z" fill="currentColor" opacity=".9" />);
export const Arrow = ({ up = false, s = 26 }: { up?: boolean; s?: number }) =>
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ transform: up ? "rotate(180deg)" : undefined }}><path d="M12 4v15M5.5 12.5L12 19l6.5-6.5" /></svg>;
export const PyBadge = ({ s = 34 }: { s?: number }) => <svg width={s} height={s} viewBox="0 0 34 34" aria-hidden><rect x="1" y="1" width="32" height="32" rx="9" fill="#4bb0f6" /><text x="17" y="23" textAnchor="middle" fontFamily="DIN, sans-serif" fontWeight="700" fontSize="16" fill="#fff">Py</text></svg>;
export const NavHome = fill(<path d="M16 3.5L3.6 14.3a1.6 1.6 0 001 2.8H6V25a3 3 0 003 3h4.5v-7h5v7H23a3 3 0 003-3v-7.9h1.4a1.6 1.6 0 001-2.8z" fill="currentColor" />);
export const NavLeague = fill(<><path d="M16 3l10.5 3.8v8.6c0 6.2-4.4 10.4-10.5 13.1C9.9 25.8 5.5 21.6 5.5 15.4V6.8z" fill="currentColor" /><path d="M16 9.5l2.1 4.3 4.7.6-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.6z" fill="#141f24" /></>);
export const NavChest = fill(<><path d="M4 14.5V13a8 8 0 018-8h8a8 8 0 018 8v1.5z" fill="currentColor" /><rect x="4" y="14.5" width="24" height="12.5" rx="2.5" fill="currentColor" opacity=".72" /><rect x="12.5" y="11.5" width="7" height="9" rx="2" fill="#141f24" /><circle cx="16" cy="15.2" r="1.5" fill="currentColor" /></>);
export const NavProfile = fill(<><circle cx="16" cy="10" r="6.5" fill="currentColor" /><path d="M4.5 28c0-6.2 5-10 11.5-10s11.5 3.8 11.5 10a1 1 0 01-1 1h-21a1 1 0 01-1-1z" fill="currentColor" /></>);
