import { useNavigate } from "react-router-dom";
import { useStore, questsOf } from "../store/store";
import { Bolt, Flame, Gem, Heart, NavChest, PyBadge, Target } from "./Icons";

// ludolang's UserMainStats: course, streak, gems, hearts.
export function StatsRow() {
  const s = useStore(); const nav = useNavigate();
  return (
    <div className="statsrow">
      <button className="st" onClick={() => nav("/courses")} aria-label="Change course"><PyBadge s={32} /><b>{s.completed.length}</b></button>
      <span className="st orange" title="Day streak"><Flame s={28} /><b>{s.streak}</b></span>
      <span className="st blue" title="Gems"><Gem s={28} /><b>{s.gems}</b></span>
      <span className="st red" title="Hearts"><Heart s={28} /><b>∞</b></span>
    </div>
  );
}

const icons: Record<string, React.ReactNode> = { xp: <Bolt s={40} />, les: <Target s={40} />, str: <Flame s={40} /> };
export function QuestList() {
  const s = useStore();
  return (
    <ul className="quests">
      {questsOf(s).map((q) => (
        <li key={q.id}>{icons[q.id]}
          <div className="qbody"><b>{q.t}</b>
            <div className="qbar" role="progressbar" aria-valuenow={Math.min(q.v, q.m)} aria-valuemin={0} aria-valuemax={q.m}><i style={{ width: `${Math.min(q.v / q.m, 1) * 100}%` }} /><span>{Math.min(q.v, q.m)} / {q.m}</span></div></div>
          <span className={"chest" + (q.v >= q.m ? " open" : "")}><NavChest s={36} /></span></li>
      ))}
    </ul>
  );
}
export function Widget({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="widget"><h2>{title}</h2>{children}</section>;
}
