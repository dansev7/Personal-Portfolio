"use client";

import { useState } from "react";

const desks = [
  "Registration",
  "Triage",
  "Consultation",
  "Laboratory",
  "Radiology",
  "Pharmacy",
  "Cashier",
];

export function PatientJourney() {
  return (
    <div className="demo">
      <p className="demo-cap">One patient record, seven desks</p>
      <ol
        className="journey"
        aria-label="A patient record moving through hospital departments"
      >
        {desks.map((d, i) => (
          <li key={d} style={{ "--n": i } as React.CSSProperties}>
            {d}
          </li>
        ))}
      </ol>
    </div>
  );
}

// Wording taken from the clinic site's own translation files.
const words = {
  en: {
    label: "English",
    slogan: "Your Health, Your Way",
    nav: ["Services", "Doctors", "Special Offers"],
    book: "Book Appointment",
  },
  am: {
    label: "አማርኛ",
    slogan: "ጤናዎ ለስኬቶ",
    nav: ["አገልግሎቶች", "ሐኪሞች", "ልዩ ቅናሾች"],
    book: "ቀጠሮ ያስይዙ",
  },
  so: {
    label: "Soomaali",
    slogan: "Caafimaadkaaga Habkaaga",
    nav: ["Adeegyada", "Dhakhaatiirta", "Dalabyo Gaar ah"],
    book: "Ballan Qabso",
  },
};
type Lang = keyof typeof words;

export function LanguageDemo() {
  const [lang, setLang] = useState<Lang>("en");
  const w = words[lang];
  return (
    <div className="demo fidel">
      <p className="demo-cap">The site&rsquo;s own wording, in each language</p>
      <div className="pill-row" role="group" aria-label="Choose a language">
        {(Object.keys(words) as Lang[]).map((k) => (
          <button key={k} aria-pressed={lang === k} onClick={() => setLang(k)}>
            {words[k].label}
          </button>
        ))}
      </div>
      <p className="lang-slogan" aria-live="polite">
        {w.slogan}
      </p>
      <p className="lang-nav">
        {w.nav.join(" · ")} · <b>{w.book}</b>
      </p>
    </div>
  );
}

const apps = [
  "Website",
  "Customer app",
  "Rider app",
  "Restaurant dashboard",
  "Office dashboard",
  "API",
];

export function SixApps() {
  return (
    <div className="demo">
      <p className="demo-cap">Six apps on one API</p>
      <ul className="pill-row" style={{ margin: 0, padding: 0 }}>
        {apps.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </div>
  );
}

const cards: [string, string][] = [
  ["ሀ", "ha, the first fidel letter"],
  ["ለ", "le"],
  ["መ", "me"],
  ["A", "the letter A"],
  ["7", "the number seven"],
];
const pace = [
  "in every session",
  "a little less often",
  "less often",
  "rarely",
  "very rarely, because it is nearly learned",
];

// The review rule Tibeb Kids uses: a right answer moves a card up one box,
// a wrong answer sends it back to the first.
export function LeitnerDemo() {
  const [box, setBox] = useState(0);
  const [card, setCard] = useState(0);
  const [note, setNote] = useState("");

  function right() {
    if (box === 4) {
      setCard((card + 1) % cards.length);
      setBox(0);
      setNote("Learned. Here is a new card.");
    } else {
      setBox(box + 1);
      setNote("Correct, so it moves up.");
    }
  }
  function wrong() {
    setBox(0);
    setNote("Wrong, so it goes back to the start.");
  }

  return (
    <div className="demo">
      <p className="demo-cap">Try the review system</p>
      <div className="leitner-card">
        <span className="fidel">{cards[card][0]}</span>
        <small>{cards[card][1]}</small>
      </div>
      <ol className="boxes" aria-label="Review boxes">
        {[1, 2, 3, 4, 5].map((n, i) => (
          <li key={n} className={i === box ? "on" : undefined}>
            {n}
          </li>
        ))}
      </ol>
      <p className="leitner-status" aria-live="polite">
        {note} Box {box + 1}: reviewed {pace[box]}.
      </p>
      <div className="pill-row">
        <button onClick={right} aria-pressed="true">
          Got it right
        </button>
        <button onClick={wrong}>Got it wrong</button>
      </div>
    </div>
  );
}

const movements: [string, string][] = [
  ["Purchase", "adds stock"],
  ["Stock in", "adds stock"],
  ["Sale", "removes stock"],
  ["Stock out", "removes stock"],
];

// JOTUN Paint: the four kinds of stock movement the system records.
// An illustration of the data model, not a screenshot.
export function StockMovements() {
  return (
    <div className="demo">
      <p className="demo-cap">Every stock movement is one transaction</p>
      <ul className="movements">
        {movements.map(([name, effect]) => (
          <li key={name}>
            <b>{name}</b>
            <span>{effect}</span>
          </li>
        ))}
      </ul>
      <p className="lang-nav">
        Each one is pending, then completed or cancelled. Stock changes when it
        is completed.
      </p>
    </div>
  );
}
