"use client";

import { useState } from "react";

const sketchfabModelUrl =
  "https://sketchfab.com/models/5eb3cb9628c146eeb3992eb4f77c3d88/embed?ui_theme=dark&ui_infos=0&ui_stop=0&ui_watermark=0&ui_watermark_link=0&dnt=1";

export default function ServiceModelViewer() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="service-model-viewer" aria-label="Interactive realistic 3D architectural model">
      {(!loaded || !shouldLoad) && (
        <button className="service-model-loading" type="button" onClick={() => setShouldLoad(true)}>
          <span />
          <b>{shouldLoad ? "Loading real 3D model" : "Load interactive 3D model"}</b>
        </button>
      )}
      {shouldLoad && (
        <iframe
          className="service-model-iframe"
          src={sketchfabModelUrl}
          title="Interactive architectural 3D building model"
          loading="lazy"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          allowFullScreen
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  );
}
