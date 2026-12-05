import { NavLink, Outlet } from "react-router-dom";
import { NavChest, NavHome, NavLeague, NavProfile } from "./Icons";
import { QuestList, StatsRow, Widget } from "./Stats";

const items = [
  { to: "/", label: "Learn", Icon: NavHome, end: true },
  { to: "/leaderboard", label: "Leaderboard", Icon: NavLeague },
  { to: "/quests", label: "Quests", Icon: NavChest },
  { to: "/profile", label: "Profile", Icon: NavProfile },
];
const Nav = () => <>{items.map(({ to, label, Icon, end }) =>
  <NavLink key={to} to={to} end={end} className="navbtn" aria-label={label}><Icon s={30} /><span>{label}</span></NavLink>)}</>;

// ludolang MainLayout: left sidebar | page | right sidebar, with a footer nav below lg.
export default function MainLayout() {
  return (
    <div className="layout">
      <aside className="leftbar"><div className="logo">py<b>learn</b></div><Nav /></aside>
      <div className="page"><Outlet /></div>
      <aside className="rightbar"><StatsRow /><Widget title="Daily Quests"><QuestList /></Widget></aside>
      <nav className="footnav" aria-label="Main"><Nav /></nav>
    </div>
  );
}
