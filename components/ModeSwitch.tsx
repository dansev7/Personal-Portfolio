"use client";

import { useEffect, useState } from "react";

type Mode = "hiring" | "client";
const KEY = "portfolio-mode";

// Switches the page between the view for hiring managers and the view for
// clients. The choice lives on <body data-mode>, and CSS shows or hides the
// .only-hiring and .only-client elements.
export default function ModeSwitch() {
  const [mode, setMode] = useState<Mode>("hiring");

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "client") choose("client");
    } catch {
      // Storage can be unavailable; the default view still works.
    }
  }, []);

  function choose(next: Mode) {
    setMode(next);
    document.body.dataset.mode = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Ignore: the choice just won't be remembered.
    }
  }

  return (
    <div className="mode-switch">
      <span>I AM HERE TO</span>
      <div role="group" aria-label="Choose what you are here for">
        <button
          aria-pressed={mode === "hiring"}
          onClick={() => choose("hiring")}
        >
          Hire an engineer
        </button>
        <button
          aria-pressed={mode === "client"}
          onClick={() => choose("client")}
        >
          Get something built
        </button>
      </div>
    </div>
  );
}
