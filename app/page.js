"use client";
import { useEffect, useState } from "react";
import Candle from "./Candle";
import Groups from "./Groups";
import IconButton from "./Icon";
import { House, BookOpen, Flame, Users, Sparkles, User, Plus, X, Hand, Send, RotateCcw } from "lucide-react";

const TABS = [["Home", House], ["The Word", BookOpen], ["Prayers", Flame], ["Community", Users], ["Testimonies", Sparkles], ["Profile", User]];
const INTRO = [
  "Lumen, carry the light into every prayer.",
  "“For where there are two or three gathered together in my name, there am I in the midst of them.” (Matthew 18:20)",
  "Double-tap to light a candle for someone.",
  "Share, pray, and give thanks, together.",
];
// Verse text is added later from an imported Bible, per the build file.
const FEELINGS = { Tired: "Matthew 11:28", Anxious: "1 Peter 5:7", Afraid: "Isaias 41:10", Lonely: "Deuteronomy 31:8", Grateful: "1 Thessalonians 5:18", Hopeless: "Romans 15:13" };
const SEED = [
  { id: 1, kind: "Prayer", who: "Maria", text: "Board exams are next week. Please pray for calm and a clear mind.", vis: "Public" },
  { id: 2, kind: "Prayer", who: "Anonymous", text: "My father is in the hospital. We are hoping for good news.", vis: "Public" },
  { id: 3, kind: "Testimony", who: "Josh", text: "I got the scholarship. Thank you to everyone who prayed with me.", vis: "Public" },
];
const GROUPS = [{ id: 1, name: "Finals Week Circle", messages: [{ who: "Maria", text: "Can we pray for tomorrow’s exam?" }] }];
const btn = "rounded-full bg-flame px-5 py-2 font-semibold text-night active:scale-95 transition";
const card = "rounded-3xl border border-white/5 bg-panel p-5";

export default function App() {
  const [intro, setIntro] = useState(0);
  const [tab, setTab] = useState("Home");
  const [posts, setPosts] = useState(SEED);
  const [lit, setLit] = useState([]);
  const [burst, setBurst] = useState(null);
  const [ready, setReady] = useState(false);
  const [draft, setDraft] = useState("");
  const [vis, setVis] = useState("Companions only");
  const [anon, setAnon] = useState(false);
  const [feeling, setFeeling] = useState("");
  const [typed, setTyped] = useState("");
  const [bumped, setBumped] = useState([]);
  const [groups, setGroups] = useState(GROUPS);
  const [composing, setComposing] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("lumen"));
      if (s) { setPosts(s.posts); setLit(s.lit); setIntro(s.intro); if (s.groups) setGroups(s.groups); }
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("lumen", JSON.stringify({ posts, lit, intro, groups }));
  }, [ready, posts, lit, intro, groups]);

  const light = (id) => { setLit((l) => (l.includes(id) ? l : [...l, id])); setBurst(id); setTimeout(() => setBurst(null), 1000); };
  const share = () => {
    if (!draft.trim()) return;
    setPosts([{ id: Date.now(), kind: "Prayer", who: anon ? "Anonymous" : "You", mine: true, text: draft, vis }, ...posts]);
    setDraft(""); setComposing(false); setTab(vis === "Private" ? "Profile" : "Prayers");
  };
  const crisis = /suicid|kill myself|end my life|want to die|hurt myself|self.?harm/i.test(typed + " " + draft);
  const Help = crisis && (
    <div role="alert" className="rounded-2xl border border-flame p-4 text-sm">
      <b>It’s okay to ask for help.</b>
      <p>NCMH (24/7): 1553 or 0917-899-8727. Tawag Paglaum: 0939-937-5433. In immediate danger, call 911.</p>
    </div>
  );

  if (intro < INTRO.length)
    return (
      <main className="mx-auto flex h-dvh max-w-md flex-col items-center justify-center gap-10 bg-night p-8 text-center">
        <Candle />
        <p className="serif text-2xl">{INTRO[intro]}</p>
        <button className={btn} onClick={() => setIntro(intro + 1)}>{intro === INTRO.length - 1 ? "Enter Lumen" : "Next"}</button>
        <button className="text-sm opacity-60" onClick={() => setIntro(INTRO.length)}>Skip</button>
      </main>
    );

  const feed = posts.filter((p) => p.kind === "Prayer" && p.vis !== "Private");
  return (
    <div className="flex h-dvh flex-col-reverse md:flex-row">
      <nav className="z-10 flex items-center justify-around border-white/5 bg-night p-2 md:w-20 md:flex-col md:justify-start md:gap-3 md:border-r md:py-6">
        <Flame className="mb-6 hidden text-flame md:block" size={32} />
        {TABS.map(([t, I]) => <IconButton key={t} icon={I} label={t} tip="right" active={tab === t} onClick={() => setTab(t)} />)}
        <IconButton icon={Plus} label="Share a prayer" tip="right" onClick={() => setComposing(true)} className="!bg-flame !text-night md:mt-auto" />
      </nav>

      <main className="flex min-h-0 flex-1 justify-center gap-8 px-4 lg:px-8">
      <section className={`no-bar min-w-0 max-w-2xl flex-1 space-y-4 overflow-y-auto py-6 ${tab === "Prayers" ? "snap-y snap-mandatory" : ""}`}>
        {tab !== "Prayers" && <h1 className="serif text-3xl">{tab === "Home" ? "Carry the light" : tab}</h1>}
        {tab === "Home" && (<>
          <div className={card + " flex justify-center bg-gradient-to-b from-panel to-[#261d0d]"}><Candle /></div>
          <h2 className="serif text-xl">Your candles</h2>
          {lit.length === 0 && <p className="opacity-60">Double-tap a prayer to keep it here.</p>}
          {posts.filter((p) => lit.includes(p.id)).map((p) => <div key={p.id} className={card}>🕯️ <b>{p.who}</b>: {p.text}</div>)}
        </>)}

        {tab === "Prayers" && feed.map((p) => (
          <article key={p.id} onDoubleClick={() => light(p.id)} className="relative flex h-full snap-start select-none flex-col justify-center gap-4 rounded-3xl bg-gradient-to-b from-panel to-[#2a2113] p-8">
            <p className="serif text-2xl">{p.text}</p>
            <p className="text-sm opacity-70">{p.who}, {p.vis}</p>
            <IconButton icon={Flame} label={lit.includes(p.id) ? "Candle lit" : "Light a candle"} active={lit.includes(p.id)} onClick={() => light(p.id)} className="!h-14 !w-14 self-end border border-flame/30" />
            {burst === p.id && <div className="burst pointer-events-none absolute inset-0 flex items-center justify-center"><Candle /></div>}
          </article>
        ))}

        {tab === "The Word" && (<>
          <div className={card}><h2 className="serif text-xl">Daily verse</h2><p>Matthew 18:20</p></div>
          <div className={card}>Continue where you left off: John 1</div>
          <div className={card}>The Bible (73 books, coming with the imported text)</div>
          <h2 className="serif text-xl">How are you feeling?</h2>
          <div className="flex flex-wrap gap-2">
            {Object.keys(FEELINGS).map((f) => <button key={f} onClick={() => setFeeling(f)} className={`rounded-full px-4 py-1 ${feeling === f ? "bg-flame text-night" : "bg-panel"}`}>{f}</button>)}
          </div>
          <textarea value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Or write it in your own words" className={card + " w-full"} />
          {Help}
          {feeling && <div className={card}>For feeling {feeling.toLowerCase()}, read <b>{FEELINGS[feeling]}</b>.</div>}
        </>)}

        {tab === "Community" && (<>
          <h2 className="serif text-xl">Companions</h2>
          {["Maria", "Josh", "Ana"].map((n) => (
            <div key={n} className={card + " flex items-center justify-between !py-2"}><span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-flame/20 text-flame">{n[0]}</span>{n}</span>
              <IconButton icon={Hand} label={bumped.includes(n) ? "Bumped" : `Bump ${n}`} disabled={bumped.includes(n)} onClick={() => setBumped([...bumped, n])} />
            </div>))}
          <Groups groups={groups} setGroups={setGroups} />
        </>)}

        {tab === "Testimonies" && posts.filter((p) => p.kind === "Testimony").map((p) => (
          <article key={p.id} className={card}><b>{p.who}</b><p className="py-2">{p.text}</p>
            <IconButton icon={Flame} label={lit.includes(p.id) ? "Candle of thanks lit" : "Light a candle of thanks"} active={lit.includes(p.id)} onClick={() => light(p.id)} />
          </article>))}

        {tab === "Profile" && (<>
          <div className="h-28 rounded-2xl bg-gradient-to-r from-[#3a2a0c] to-flame" />
          <h2 className="serif text-2xl">You</h2>
          <div className={card}>My Verse: Matthew 18:20</div>
          <textarea placeholder="My Story (200 words)" className={card + " w-full"} />
          {posts.filter((p) => p.mine || p.who === "You").map((p) => <div key={p.id} className={card}>{p.text} ({p.vis})</div>)}
          <IconButton icon={RotateCcw} label="Reset sample data" onClick={() => { localStorage.removeItem("lumen"); location.reload(); }} />
        </>)}
      </section>

      <aside className="hidden w-72 shrink-0 space-y-4 py-6 xl:block">
        <div className={card}><h2 className="serif text-lg">Daily verse</h2><p className="text-flame">Matthew 18:20</p></div>
        <div className={card}><h2 className="serif text-lg">Your candles</h2><p className="text-sm opacity-60">{lit.length} burning</p></div>
      </aside>
      </main>

      {composing && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg space-y-3 rounded-3xl border border-white/10 bg-night p-6">
            <div className="flex justify-between"><h2 className="serif text-xl">Share a prayer</h2><IconButton icon={X} label="Close" onClick={() => setComposing(false)} /></div>
            <textarea autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="What should we pray for?" className={card + " w-full"} />
            {Help}
            <select value={vis} onChange={(e) => setVis(e.target.value)} className="rounded-xl bg-panel p-2">
              {["Public", "Companions only", "Private"].map((v) => <option key={v}>{v}</option>)}
            </select>
            <label className="mx-3"><input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} /> Anonymous</label>
            <IconButton icon={Send} label="Share" onClick={share} className="!bg-flame !text-night float-right" />
          </div>
        </div>
      )}
    </div>
  );
}
