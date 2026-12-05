import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { units } from "../../data/curriculum";
import { Arrow, Book, Check, Lock, Star } from "../../components/Icons";
import { StatsRow } from "../../components/Stats";
import { useStore } from "../../store/store";

const OFF = [0, 44, 76, 44, 0, -44, -76, -44];
type Css = React.CSSProperties & Record<string, string | number>;

// Same rule as ludolang: first lesson not completed is "current", everything after is locked.
export default function Learn() {
  const { completed } = useStore();
  const nav = useNavigate();
  const order = units.flatMap((u) => u.lessons.map((l) => l.id));
  const currentId = order.find((id) => !completed.includes(id));
  const [open, setOpen] = useState<string | null>(null);
  const [unitIdx, setUnitIdx] = useState(() => Math.max(0, units.findIndex((u) => u.lessons.some((l) => l.id === currentId))));
  const [away, setAway] = useState<null | "above" | "below">(null);
  const unitRefs = useRef<(HTMLElement | null)[]>([]);
  const curRef = useRef<HTMLLIElement | null>(null);

  // Sticky banner follows the unit under it; scroll button appears when the current lesson is off screen.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      let k = 0;
      unitRefs.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= 140) k = i; });
      setUnitIdx(k);
      const r = curRef.current?.getBoundingClientRect();
      setAway(!r ? null : r.bottom < 90 ? "above" : r.top > innerHeight - 90 ? "below" : null);
    };
    const on = () => { raf = raf || requestAnimationFrame(tick); };
    tick(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => { // open the current lesson in view on first load
    curRef.current?.scrollIntoView({ block: "center" });
  }, []);
  useEffect(() => { // close popover on outside tap / scroll
    if (!open) return;
    const close = (e: Event) => { if (!(e.target as HTMLElement).closest?.(".lesson-item")) setOpen(null); };
    const off = () => setOpen(null);
    addEventListener("pointerdown", close); addEventListener("wheel", off, { passive: true });
    return () => { removeEventListener("pointerdown", close); removeEventListener("wheel", off); };
  }, [open]);

  const u = units[unitIdx];
  return (
    <>
      <header className="learnhead"><StatsRow /></header>
      <div className="unitbanner" style={{ "--hue": u.hue, "--shade": u.shade } as Css}>
        <div className="ub-text"><small>SECTION 1, UNIT {unitIdx + 1}</small><b>{u.title}</b></div>
        <div className="ub-icon"><Book s={34} /></div>
      </div>
      <div className="path">
        {units.map((unit, ui) => (
          <section key={unit.id} ref={(el) => { unitRefs.current[ui] = el; }} className="unit" style={{ "--hue": unit.hue, "--shade": unit.shade } as Css}>
            {ui > 0 && <div className="sbreak"><span>{unit.title}</span></div>}
            <ol className="nodes">
              {unit.lessons.map((l, i) => {
                const done = completed.includes(l.id), cur = l.id === currentId, locked = !done && !cur;
                const isOpen = open === l.id;
                return (
                  <li key={l.id} ref={cur ? curRef : undefined} className={"lesson-item" + (isOpen ? " open" : "")}
                    style={{ "--off": `${OFF[i % OFF.length]}px`, "--i": ui * 3 + i } as Css}>
                    {cur && <span className="starttip" aria-hidden>START</span>}
                    <div className={"ringwrap" + (cur ? " cur" : "")}>
                      {cur && <svg className="ring" viewBox="0 0 88 88" aria-hidden><circle cx="44" cy="44" r="42" /></svg>}
                      <button className={"node" + (done ? " done" : "") + (locked ? " locked" : "") + (isOpen ? " pressed" : "")}
                        aria-expanded={isOpen} aria-label={`${l.title}${done ? ", completed" : cur ? ", current lesson" : ", locked"}`}
                        onClick={() => setOpen(isOpen ? null : l.id)}>
                        {done ? <Check s={30} /> : locked ? <Lock s={28} /> : <Star s={30} />}
                      </button>
                    </div>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div className={"popover" + (locked ? " locked" : "")} role="dialog" aria-label={l.title}
                          initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}>
                          <b>{l.title}</b>
                          <span>{locked ? "Complete all levels above to unlock this!" : `Lesson ${i + 1} of ${unit.lessons.length}`}</span>
                          <button className={"wide " + (locked ? "off" : done ? "alt" : "go")} disabled={locked}
                            onClick={() => nav(`/lesson/${l.id}`)}>{locked ? "LOCKED" : done ? "PRACTICE +5 XP" : "START +15 XP"}</button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
        {completed.length === order.length && <p className="notice">You finished the prototype curriculum. Practice any lesson for extra XP.</p>}
      </div>
      <button className={"scrollcur" + (away ? " show" : "")} aria-label="Scroll to current lesson" tabIndex={away ? 0 : -1}
        onClick={() => curRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}><Arrow up={away === "above"} /></button>
    </>
  );
}
