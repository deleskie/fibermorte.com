// Both reflective paths use the coordinates of the 1086 × 1448 back photograph.
// Keeping them in the same SVG as the photograph keeps the route on the garment at every crop.
export const routeStudy = `
<section id="flash" class="way-out" aria-labelledby="way-title">
  <div class="way-copy">
    <p class="over">The Archives &nbsp; / &nbsp; The map</p>
    <h2 id="way-title">The way <em>out.</em></h2>
    <p class="prose verse">You see the coat.<br/>The camera sees the way out.</p>
    <p class="way-story">The first map was sewn beneath a strip of black tape. A trace of it remains. In a flash photograph, the route comes back in silver.</p>
    <div class="way-actions" hidden>
      <button type="button" class="fire" aria-controls="reflection">
        <svg width="16" height="19" viewBox="0 0 20 24" aria-hidden="true"><path d="M11.5 1 3 14h6L8 23 17 9h-6z" fill="currentColor"/></svg>
        <span>Fire flash</span>
      </button>
      <div class="placements" role="group" aria-label="Route placement">
        <button type="button" data-route="hip" aria-pressed="true" aria-controls="reflection">To hip</button>
        <button type="button" data-route="tape" aria-pressed="false" aria-controls="reflection">On tape</button>
      </div>
      <p class="note">Try both routes under simulated flash.</p>
    </div>
  </div>
  <figure id="reflection" data-placement="hip">
    <svg viewBox="66 415 956 744" preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby="route-title">
      <title id="route-title">A subtle black route runs from the centre tape to the left hip of the charcoal hoodie.</title>
      <defs>
        <linearGradient id="silver-thread" x1="0" x2=".32" y1="0" y2="1">
          <stop stop-color="#dce0e4"/><stop offset=".35" stop-color="#fffefa"/>
          <stop offset=".67" stop-color="#d0d7de"/><stop offset="1" stop-color="#f9f9f7"/>
        </linearGradient>
        <radialGradient id="reflected-light">
          <stop stop-color="#e2ebf7" stop-opacity=".18"/>
          <stop offset=".68" stop-color="#e0eafa" stop-opacity=".07"/>
          <stop offset="1" stop-color="#d3e6ff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <image width="1086" height="1448" href="images/founder-back.svg"/>
      <ellipse class="reflected" fill="url(#reflected-light)" cx="488" cy="811" rx="510" ry="558"/>
      <g class="trace to-hip">
        <path d="M546 710V740L537 749M527 754 501 774 488 827 445 855 449 908 431 943 430 978 424 992 400 1010 388 1025 383 1057 364 1070 364 1084"/>
        <path d="M534 701H557M534 709H557M534 717H541M551 717H557" stroke-width="2.4"/>
        <circle cx="364" cy="1089" r="4.5"/>
      </g>
      <g class="trace on-tape">
        <path d="M546 699V726L538 734V788L553 803V842L545 850V886L539 892V919L553 933V979L546 986V1045" stroke-width="3"/>
        <path d="M534 691H557M534 699H557M534 707H542M550 707H557" stroke-width="2.4"/>
        <circle cx="546" cy="1050" r="4.5"/>
      </g>
    </svg>
    <figcaption class="kind" aria-live="polite" aria-atomic="true">Ambient / To hip</figcaption>
  </figure>
</section>`;

export const sampleRecord = `
<dialog id="record" aria-labelledby="record-number">
  <div class="record-head">
    <span class="kind">Sample record</span>
    <form method="dialog"><button type="submit" aria-label="Close record" autofocus>✕</button></form>
  </div>
  <img src="images/founder-key.webp" alt="The silver pull at the turn of the diagonal zip" loading="lazy"/>
  <div class="record-body">
    <h2 id="record-number">FM-0001</h2>
    <dl>
      <div><dt>Series</dt><dd>Founder’s Edition</dd></div>
      <div><dt>Finish</dt><dd>Washed charcoal</dd></div>
      <div><dt>Interlining</dt><dd>Woven para-aramid</dd></div>
      <div><dt>The Key</dt><dd>.925 sterling silver</dd></div>
      <div><dt>First fitting</dt><dd>Awaiting sample</dd></div>
      <div><dt>Repairs</dt><dd>No entries yet</dd></div>
    </dl>
  </div>
</dialog>`;
