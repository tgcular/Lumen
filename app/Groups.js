"use client";
import { useState } from "react";
import IconButton from "./Icon";
import { ArrowLeft, Send, Plus } from "lucide-react";

export default function Groups({ groups, setGroups }) {
  const [open, setOpen] = useState(null);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const group = groups.find((g) => g.id === open);

  const create = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const id = Date.now();
    setGroups([...groups, { id, name: name.trim(), messages: [] }]);
    setName(""); setOpen(id);
  };
  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setGroups(groups.map((g) => g.id === open ? { ...g, messages: [...g.messages, { who: "You", text }] } : g));
    setText("");
  };
  const input = "min-w-0 flex-1 rounded-full bg-panel px-4 py-2";

  if (group)
    return (
      <div className="flex h-[70dvh] flex-col overflow-hidden rounded-3xl border border-white/5 bg-night">
        <header className="flex items-center gap-3 border-b border-white/10 p-2">
          <IconButton icon={ArrowLeft} label="Back" onClick={() => setOpen(null)} />
          <b>{group.name}</b>
        </header>
        <div className="flex flex-1 flex-col-reverse overflow-y-auto p-4">
          <div className="space-y-2">
            {group.messages.length === 0 && <p className="text-center opacity-60">Send the first message.</p>}
            {group.messages.map((m, i) => (
              <div key={i} className={`w-fit max-w-[80%] break-words rounded-2xl px-4 py-2 ${m.who === "You" ? "ml-auto bg-flame text-night" : "bg-panel"}`}>
                {m.who !== "You" && <b className="block text-xs text-flame">{m.who}</b>}
                {m.text}
              </div>
            ))}
          </div>
        </div>
        <form onSubmit={send} className="flex gap-2 p-3">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Message" className={input} />
          <IconButton type="submit" icon={Send} label="Send" className="!bg-flame !text-night" />
        </form>
      </div>
    );

  return (
    <>
      <h2 className="serif text-xl">Prayer groups</h2>
      {groups.map((g) => (
        <button key={g.id} onClick={() => setOpen(g.id)} className="block w-full rounded-2xl bg-panel p-4 text-left">
          <b>{g.name}</b>
          <span className="block truncate text-sm opacity-60">{g.messages.at(-1)?.text ?? "No messages yet"}</span>
        </button>
      ))}
      <form onSubmit={create} className="flex gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New group name" className={input} />
        <IconButton type="submit" icon={Plus} label="Create group" />
      </form>
    </>
  );
}
