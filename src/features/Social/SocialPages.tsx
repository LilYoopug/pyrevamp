import { useNavigate } from "react-router-dom";
import { Avatar, AVATARS } from "../../components/Avatar";
import { Book, Bolt, Flame, Gem, Target, Trophy } from "../../components/Icons";
import { QuestList, Widget } from "../../components/Stats";
import { resetProgress, setAvatar, useStore } from "../../store/store";

export function Quests() {
  const s = useStore();
  const month = new Date().toLocaleString("en", { month: "long" });
  const total = 10;
  return (
    <>
      <div className="pagehead"><h1>Quests</h1></div>
      <div className="monthly">
        <span className="pill">{month}</span>
        <div className="mcard"><p>Complete {total} quests</p>
          <div className="qbar big" role="progressbar" aria-valuenow={Math.min(s.monthly, total)} aria-valuemin={0} aria-valuemax={total}><i style={{ width: `${Math.min(s.monthly / total, 1) * 100}%` }} /><span>{Math.min(s.monthly, total)} / {total}</span></div></div>
      </div>
      <div className="padded"><Widget title="Daily Quests"><QuestList /></Widget></div>
    </>
  );
}

const rivals = [["Guido", 420, 1], ["Grace", 360, 2], ["Linus", 280, 4], ["Ada", 240, 7], ["Margaret", 150, 3], ["Alan", 90, 5], ["Dennis", 40, 6]] as const;
export function Leaderboard() {
  const s = useStore();
  const rows = [...rivals.map(([n, x, a]) => ({ n, x, a: a as number, me: false })), { n: "You", x: s.xp, a: s.avatar, me: true }].sort((a, b) => b.x - a.x);
  return (
    <>
      <div className="pagehead stack"><span className="gold"><Trophy s={64} /></span><h1>Leaderboard</h1></div>
      <ol className="urows">
        {rows.map((r, i) => (
          <li key={r.n} className={"urow" + (r.me ? " me" : "")}>
            <span className={"rank r" + (i + 1)}>{i + 1}</span><Avatar i={r.a} s={44} />
            <b className="grow">{r.n}</b><span className="xpn">{r.x} XP</span></li>))}
      </ol>
    </>
  );
}

export function Profile() {
  const s = useStore(); const nav = useNavigate();
  const stats = [[<Flame s={30} />, s.streak, "Day streak"], [<Bolt s={30} />, s.xp, "Total XP"], [<Gem s={30} />, s.gems, "Gems"], [<Book s={30} />, s.completed.length, "Lessons done"]] as const;
  return (
    <>
      <div className="pagehead"><h1>Profile</h1></div>
      <div className="profile">
        <button className="bigav" onClick={() => nav("/avatar")} aria-label="Change avatar"><Avatar i={s.avatar} s={120} /><span>Edit</span></button>
        <h2>You</h2>
        <div className="statgrid">{stats.map(([i, v, l]) => <div key={l} className="statbox">{i}<b>{v}</b><span>{l}</span></div>)}</div>
        <div className="statbox wide2"><Target s={30} /><b>{s.lessonsToday}</b><span>Lessons today</span></div>
        <button className="wide out" onClick={resetProgress}>RESET ALL PROGRESS</button>
      </div>
    </>
  );
}

export function AvatarPage() {
  const s = useStore(); const nav = useNavigate();
  return (
    <>
      <div className="pagehead"><button className="back" onClick={() => nav("/profile")} aria-label="Back to profile">←</button><h1>Choose avatar</h1></div>
      <div className="avgrid" role="radiogroup">
        {AVATARS.map((_, i) => <button key={i} role="radio" aria-checked={s.avatar === i} aria-label={`Avatar ${i + 1}`} className={"avopt" + (s.avatar === i ? " on" : "")} onClick={() => setAvatar(i)}><Avatar i={i} s={84} /></button>)}
      </div>
    </>
  );
}

export function Courses() {
  const nav = useNavigate();
  const list = [["Python", true], ["JavaScript", false], ["SQL", false]] as const;
  return (
    <>
      <div className="pagehead"><button className="back" onClick={() => nav(-1)} aria-label="Back">←</button><h1>Courses</h1></div>
      <div className="courses">{list.map(([n, on]) => (
        <button key={n} className={"course" + (on ? " on" : "")} disabled={!on} onClick={() => nav("/")}><b>{n}</b><span>{on ? "Learning" : "Coming soon"}</span></button>))}</div>
    </>
  );
}
