// Python-flavoured avatars (ludolang had picture avatars; these are original so the profile page can work without them).
export const AVATARS = [
  { bg: "#58cc04", fg: "#10240a", g: "{ }" }, { bg: "#4bb0f6", fg: "#0b2233", g: "py" },
  { bg: "#f886d0", fg: "#3a1230", g: "[ ]" }, { bg: "#fec700", fg: "#3a2d00", g: "#" },
  { bg: "#ff4c4b", fg: "#3a0e0e", g: "( )" }, { bg: "#f5a632", fg: "#3a2200", g: ":" },
  { bg: "#93d333", fg: "#1c2c07", g: "=" }, { bg: "#ce82ff", fg: "#2a0f3d", g: "i" },
];
export function Avatar({ i, s = 48 }: { i: number; s?: number }) {
  const a = AVATARS[i % AVATARS.length];
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" aria-hidden className="avatar">
      <circle cx="24" cy="24" r="24" fill={a.bg} />
      <text x="24" y="31" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize={a.g.length > 2 ? 17 : 22} fill={a.fg}>{a.g}</text>
    </svg>
  );
}
