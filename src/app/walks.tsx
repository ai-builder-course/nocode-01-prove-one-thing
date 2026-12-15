"use client";

import { useState } from "react";

type Walk = { id: string; name: string; when: string; price: string; full: boolean };

const WALKS: Walk[] = [
  { id: "morning-loop", name: "Morning loop", when: "Monday to Friday, 7:30 to 8:30", price: "£12", full: false },
  { id: "lunch-trot", name: "Lunchtime trot", when: "Monday to Friday, 12:15 to 13:00", price: "£10", full: true },
  { id: "park-hour", name: "Park hour", when: "Saturday, 10:00 to 11:00", price: "£14", full: true },
];

export default function Walks() {
  const [hideFull, setHideFull] = useState(false);
  const shown = hideFull ? WALKS.filter((w) => !w.full) : WALKS;
  return (
    <section>
      <h2 className="mt-10 font-heading text-2xl font-bold">My walks</h2>
      <button
        type="button"
        className="mt-3 rounded-kit bg-accent px-4 py-2 text-on-accent"
        aria-pressed={hideFull}
        onClick={() => setHideFull(!hideFull)}
      >
        {hideFull ? "Show full walks" : "Hide full walks"}
      </button>
      <ul className="mt-4 grid gap-4 sm:grid-cols-3" data-walks>
        {shown.map((w) => (
          <li key={w.id} data-walk={w.id} className="rounded-kit border border-line bg-surface p-4">
            <h3 className="font-heading text-xl font-bold">{w.name}</h3>
            <p className="text-muted">{w.when}</p>
            <p className="mt-2 text-lg">{w.price} per dog</p>
            {w.full && <p className="mt-2 font-bold">Full</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
