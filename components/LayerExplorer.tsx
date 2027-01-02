"use client";

import { useState } from "react";
import { layers } from "@/lib/content";

// A system cut into four layers. Picking one shows the tools used there and
// where the work is proven.
export default function LayerExplorer() {
  const [active, setActive] = useState(0);
  const layer = layers[active];

  return (
    <div className="explorer">
      <p className="explorer-cap">A system, cut open. Pick a layer.</p>
      <div className="plates">
        {layers.map((l, i) => (
          <button
            key={l.name}
            className="plate"
            style={{ "--i": i } as React.CSSProperties}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            <i className="plate-face" aria-hidden="true" />
            <span>{l.name}</span>
          </button>
        ))}
      </div>
      <div className="layer-info" aria-live="polite">
        <h2>{layer.name}</h2>
        <b>{layer.tech}</b>
        <p>{layer.proof}</p>
      </div>
      <div className="layer-tabs" role="group" aria-label="Layers">
        {layers.map((l, i) => (
          <button
            key={l.name}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            {l.name}
          </button>
        ))}
      </div>
    </div>
  );
}
