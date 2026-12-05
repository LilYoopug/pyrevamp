import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { allLessons } from "../../data/curriculum";
import { answerText, useLessonFlow } from "../../hooks/useLessonFlow";
import { completeLesson, useStore } from "../../store/store";
import { Bolt, Close, Speaker, Flame, Heart, Target } from "../../components/Icons";
import { Burst, CountUp, bottomUp, isMuted, sfx, toggleMute } from "../../fx/fx";
import ExerciseView from "./Exercise";

export default function LessonPage() {
  const { id } = useParams();
  const lesson = allLessons.find((l) => l.id === id);
  if (!lesson) return <div className="center"><p>Lesson not found.</p></div>;
  return <Session key={lesson.id} lesson={lesson} />;
}

function Session({ lesson }: { lesson: (typeof allLessons)[number] }) {
  const nav = useNavigate();
  const f = useLessonFlow(lesson);
  const store = useStore();
  const [confirmExit, setConfirmExit] = useState(false);
  const saved = useRef(false);
  const replay = useRef(store.completed.includes(lesson.id)); // practice runs are worth +5, like the lesson popover says
  const xp = replay.current ? 5 : Math.max(5, 15 - f.mistakes * 3);
  const before = useRef(store.streak);
  const [stage, setStage] = useState<"play" | "streak">("play");
  const [muted, setMuted] = useState(isMuted());
  const heard = useRef<string>("");

  useEffect(() => {
    if (f.done && !saved.current) { saved.current = true; completeLesson(lesson.id, xp); }
  }, [f.done, lesson.id, xp]);

  useEffect(() => { // one sound per verdict / finish
    const k = f.done ? "done" : f.verdict === null ? "" : f.verdict ? "correct" : "incorrect";
    if (k && heard.current !== k + f.progress + f.hearts) { heard.current = k + f.progress + f.hearts; sfx(k as "done" | "correct" | "incorrect"); }
  }, [f.verdict, f.done, f.progress, f.hearts]);

  // Enter checks or continues.
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Enter" && !f.done && !f.failed) (f.verdict === null ? f.check : f.next)(); };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  if (f.failed) return (
    <div className="center end"><div className="big"><Heart s={96} dim /></div><h1>Out of hearts</h1>
      <p>Mistakes happen. Read the questions you missed, then try the lesson again.</p>
      <button className="btn primary" onClick={() => nav(0)}>Try again</button>
      <button className="btn ghost" onClick={() => nav("/")}>Back to path</button></div>);

  const streakUp = store.streak > before.current;
  if (f.done && stage === "streak") return (
    <MotionConfig reducedMotion="user"><div className="center end">
      <div className="streakstage"><Burst name="streak" size={200} loop /></div>
      <motion.h1 initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.3 }}>
        <CountUp to={store.streak} /> day streak</motion.h1>
      <p>Come back tomorrow to keep it going.</p>
      <button className="btn primary" onClick={() => nav("/")} autoFocus>Continue</button></div></MotionConfig>);

  if (f.done) return (
    <MotionConfig reducedMotion="user"><div className="center end">
      <div className="hero"><span className="shock" /><Burst name="sparkle" size={170} className="spk l" /><Burst name="sparkle" size={170} className="spk r" /><motion.div className="big" initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14 }}><Flame s={96} /></motion.div></div>
      <h1>{lesson.title} complete</h1>
      <div className="results">
        {[<div key="x" className="res xp"><Bolt s={34} /><b>+<CountUp to={xp} /></b>XP earned</div>,
          <div key="a" className="res acc"><Target s={34} /><b><CountUp to={f.accuracy} suffix="%" /></b>Accuracy</div>,
          <div key="s" className="res str"><Flame s={34} /><b><CountUp to={store.streak} /></b>Day streak</div>
        ].map((c, i) => <motion.div key={i} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 400, damping: 24, delay: 0.35 + i * 0.12 }}>{c}</motion.div>)}
      </div>
      <button className="btn primary" onClick={() => (streakUp ? setStage("streak") : nav("/"))}>Continue</button></div></MotionConfig>);

  return (
    <div className="lesson">
      <header className="lhead">
        <button className="x" aria-label="Quit lesson" onClick={() => setConfirmExit(true)}><Close s={22} /></button>
        <div className="bar" role="progressbar" aria-valuenow={Math.round(f.progress * 100)} aria-valuemin={0} aria-valuemax={100}>
          <i style={{ width: `${Math.max(f.progress * 100, 4)}%` }} />
        </div>
        <button className="x snd" aria-label={muted ? "Turn sound on" : "Turn sound off"} onClick={() => setMuted(toggleMute())}><Speaker off={muted} /></button>
        <span className="hearts" aria-label={`${f.hearts} hearts left`}><span key={f.hearts} className="heartpop"><Heart s={28} /></span>{f.hearts}</span>
      </header>
      <section className="body" key={lesson.exercises.indexOf(f.current) + "-" + f.hearts + f.progress}>
        <ExerciseView ex={f.current} value={f.value} onChange={f.setValue} locked={f.verdict !== null} verdict={f.verdict} />
      </section>
      <footer className={"foot " + (f.verdict === null ? "" : f.verdict ? "good" : "bad")} aria-live="polite">
        <MotionConfig reducedMotion="user"><motion.div className="inner" key={f.verdict === null ? "idle" : f.verdict ? "ok" : "bad"} variants={bottomUp} initial={f.verdict === null ? false : "initial"} animate="animate">
          {f.verdict && <Burst name="sparkle" size={150} className="sparklefx" />}
          {f.verdict !== null && (
            <div className="fb">{f.verdict ? <strong>Correct</strong> : <><strong>Not quite</strong><span>Answer: <code>{answerText(f.current)}</code></span></>}</div>
          )}
          {f.verdict === null
            ? <button className="btn primary" disabled={f.value === null || (Array.isArray(f.value) && !f.value.length)} onClick={f.check}>Check</button>
            : <button className={"btn " + (f.verdict ? "primary" : "danger")} onClick={f.next} autoFocus>Continue</button>}
        </motion.div></MotionConfig>
      </footer>
      {confirmExit && (
        <div className="scrim" role="dialog" aria-modal="true" aria-label="Quit lesson?">
          <div className="sheet"><div className="big"><Heart s={72} /></div>
            <h2>Wait, don’t go! You’ll lose your progress if you quit now</h2>
            <button className="btn blue" onClick={() => setConfirmExit(false)} autoFocus>KEEP LEARNING</button>
            <button className="btn ghost red" onClick={() => nav("/")}>END LESSON</button></div>
        </div>)}
    </div>
  );
}
