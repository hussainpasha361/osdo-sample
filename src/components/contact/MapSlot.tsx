"use client";

import { useState } from "react";

/**
 * Google Map, loaded only when the visitor asks for it: no third-party
 * requests or cookies until then. Renders nothing until OSDO's verified map
 * embed URL is set in content/site.ts.
 */
export default function MapSlot({ embed, link, label }: { embed: string | null; link: string | null; label: string }) {
  const [on, setOn] = useState(false);
  if (!embed) return null;
  return (
    <div className="map-slot">
      {on ? (
        <iframe src={embed} title={`Map: ${label}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <button type="button" className="map-slot-btn" onClick={() => setOn(true)}>
          <span className="t-small">Show map</span>
          <span className="t-note opacity-70">Loads Google Maps</span>
        </button>
      )}
      {link ? (
        <a href={link} target="_blank" rel="noreferrer" className="u-line t-note mt-3 inline-block">
          Open in Google Maps
        </a>
      ) : null}
    </div>
  );
}
