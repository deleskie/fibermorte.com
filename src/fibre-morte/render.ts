import { writeFileSync, readFileSync } from "node:fs";
import { format } from "prettier";
import { foundry, gateFilm, routeStudy, sampleRecord } from "./founder";
import {
  pieces,
  passage,
  media,
  imagePath,
  warning,
  type Piece,
  type View,
} from "./catalog";
const base = "fibre-morte/";
const url = "https://fibermorte.com/";
const logo = `<img width="29" height="28" alt="" src="images/spine.svg"/>FIBRE MORTE`;
const cross = `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12h16M12 4v16"/></svg>`;
const read = `<a class="thread" href="#archives"><i></i><img src="images/spine.svg" width="30" height="29" alt=""/><i></i><span>Read the story</span></a>`;
const head = (home: boolean, terms: boolean) => `
<a class="skip" href="${home ? "#collection" : terms ? "#terms" : "#piece"}">Skip to ${home ? "collection" : terms ? "exchange terms" : "piece"}</a>
<header id="top"><a class="wordmark" href="${home ? "#top" : "./"}">${logo}</a>
<nav aria-label="Main"><a href="${home ? "" : "./"}#collection">Collection</a><a href="${home ? "" : "./"}#editions">Editions</a><a href="${home ? "" : "./"}#jewellery">Jewellery</a><a href="${home ? "" : "./"}#sanctuary">Sanctuary</a><a href="${home ? "" : "./"}#archives"><span>The&nbsp;</span>Archives</a></nav>
<a class="studio" href="fit/"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 16 16 2l6 6L8 22zM6 12l3 3m1-7 3 3m1-7 3 3"/></svg>Fit Studio</a></header>`;
const footer = `<footer><a class="wordmark" href="./">${logo}</a><a class="under" href="exchanges.html">Exchange terms</a><a href="#top">Back to top</a></footer>`;
const chain = "Sterling silver box chain included";
const foundersPromise = `<p class="prose verse"><em>The last hand to touch every numbered piece belongs to one of the founders.</em></p>`;
const passagePrice = `<p class="passage-price"><strong>${passage.price} USD</strong><span>${chain}</span></p>`;
const synopsis = (p: Piece) =>
  [
    p === passage && `${p.price} USD. ${chain}.`,
    p.text,
    (p.campaign ?? p.edition)?.refrain,
    p.campaign && "Three pieces. One melt. One owner.",
  ]
    .filter(Boolean)
    .join(" ");
const page = (
  body: string,
  p?: Piece,
  terms = false,
) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><meta name="robots" content="noindex,nofollow"/>
<title>${terms ? "Exchange terms — Fibre Morte" : p ? p.title + " — Fibre Morte" : "Fibre Morte — The collection"}</title>
<meta name="description" content="${terms ? "Proposed US exchange terms for Fibre Morte." : p?.study ? warning : p ? synopsis(p) : "Explore the first collection, limited editions, jewellery and design studies from Fibre Morte."}"/>
<meta property="og:title" content="Fibre Morte · ${terms ? "Exchange terms" : p?.title || "Collection 01"}"/><meta property="og:image" content="${url}${p ? imagePath(p.campaign?.hero ?? p.views[0]) : "images/passage.webp"}"/>
<meta property="og:description" content="${p?.study ? warning : p && (p.edition || p.campaign || p.chapter === "Jewellery") ? synopsis(p) : "Collection preview. Discover the pieces and their story."}"/>
<meta name="theme-color" content="#101113"/><link rel="icon" href="images/spine.svg" type="image/svg+xml"/><link rel="stylesheet" href="collection.css?v=13"/><script src="collection.js?v=13" defer></script></head>
<body>${head(!p && !terms, terms)}<main>${body}</main>${footer}</body></html>`;
const img = (v: View, preload = false, alt = v.alt) =>
  `<img src="${imagePath(v)}" alt="${alt}" ${preload ? 'fetchpriority="high"' : 'loading="lazy"'} style="--magnify:${v.scale ?? 1};--origin:${v.pos ?? "50% 50%"}"/>`;
const link = (p: Piece, n = 0) => `${p.id}.html${n ? "?view=" + n : ""}`;
function buttons(p: Piece, views: View[]) {
  const all = media(p);
  const options = p.additional ? [...views, p.additional] : views;
  return `<div class="views" role="group" aria-label="${p.title} view">${options.map((v, i) => `<button type="button" data-view="${all.indexOf(v)}" aria-label="${v.name}" aria-pressed="${!i}"><span>${img(v, false, "")}</span>${p.chapter === "Jewellery" ? v.name : ""}</button>`).join("")}</div>`;
}
function description(p: Piece, teaser = false) {
  const line = (p.campaign ?? p.edition)?.refrain;
  if (!line) return `<p class="prose">${p.text}</p>`;
  const verse = `<p class="prose verse"><span>${p.text}</span> <em>${line}</em></p>`;
  return p.edition && !teaser
    ? verse +
        `<p class="edition">${p.edition.finish}<br/>${p.edition.run}, each with a matching archive card.</p>`
    : verse;
}
const share = `<button class="share" type="button"><svg width="16" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7H1v10h14V7h-3M8 12V1M4 5l4-4 4 4"/></svg> Share this piece</button><span class="feedback" role="status"></span>`;
const openers = pieces.filter((p) => p.chapter === "Collection 01");
function card(p: Piece) {
  return `<article id="${p.id}">
   <div class="style"><h3><a href="${link(p)}">${p.title}</a></h3><span>${p.price}</span></div>
   <a class="plate" href="${link(p)}" aria-label="Explore ${p.title}">${img(p.views[0])}<span class="plus">${cross}</span></a>
   <div class="tools"><p class="kind">${p.type}</p>${p.cut ? `<a href="fit/?cut=${p.cut}">Compare fit</a>` : `<a href="${link(p)}">View piece</a>`}</div>
  </article>`;
}
function album(p: Piece, label: string) {
  return `<article id="${p.id}" class="album ${p.id}"><a class="plate" href="${link(p)}" aria-label="Inspect ${p.title}">${img(p.views[0])}<span class="plus">${cross}</span></a><div class="album-copy"><p class="over">${label}</p><h2>${p.title}</h2>
 <p class="edition-price">${p.price} USD &nbsp; / &nbsp; ${p.campaign ? "Washed charcoal" : (p.edition?.run ?? p.type)}</p>${description(p, true)}
 <a class="under" href="${link(p)}">Explore ${p.title}</a></div></article>`;
}
function home() {
  return `<section class="hero" aria-labelledby="title"><div class="photo">
<img alt="A silver Spine at the hem of a black hoodie in the passage beneath the city" width="1122" height="1402" fetchpriority="high" src="images/passage.webp"/></div>
<div class="hero-text"><p class="over">Collection 01 &nbsp; / &nbsp; Preview</p><h1 id="title">Follow the<br/><em>silver thread.</em></h1>
<div class="cta"><a href="#collection">Explore the collection</a><a href="#editions">Limited edition</a></div></div></section>
<section id="collection" aria-labelledby="collection-title"><div class="heading"><h2 id="collection-title">One price. <em>Every size.</em></h2>
<p>XS to 5XL · USD preview · Orders closed</p></div>
<div class="pieces">${openers.map(card).join("")}</div><noscript>Open a piece to see more views and details.</noscript>
${read}</section>
<section id="editions" aria-label="First limited edition">${album(pieces[3], "Sacrament 001 &nbsp; / &nbsp; Limited edition")}</section>
<section id="jewellery" class="album" aria-label="Jewellery">
  <a class="plate" href="${link(passage)}" aria-label="Inspect Passage">${img(passage.views[2])}<span class="plus">${cross}</span></a>
  <div class="album-copy">
    <p class="over">Jewellery &nbsp; / &nbsp; Sterling silver</p>
    <h2><em>${passage.title}</em></h2>
    ${passagePrice}
    <p class="prose">When they left the city, they wore the way out against their skin.</p>
    <a class="under" href="${link(passage)}">Discover Passage</a>
  </div>
</section>
<section id="sanctuary" aria-labelledby="research"><div class="research-top"><div><p class="over">Design studies &nbsp; / &nbsp; 06</p><h2 id="research">Sanctuary</h2></div>
<p class="note">Five studies · One private commission · USD</p></div>
<div class="studies">${pieces
    .slice(4, 9)
    .map(
      (p, i) =>
        `<a class="study" id="${p.id}" href="${link(p)}"><small>0${i + 1}</small><span class="plate">${img(p.views[0])}</span><span class="study-title">${p.title}</span><span class="study-kind">${p.study}</span><span class="amount">${p.price}</span><span class="arrow" aria-hidden="true">↗</span></a>`,
    )
    .join("")}</div>
${album(pieces[9], "Sanctuary 06 &nbsp; / &nbsp; Private commission")}</section>
<section class="story" id="archives" aria-labelledby="archive-title">
<div class="sky"><img src="images/city.webp" alt="A railway follows the river beyond the city wall" width="1923" height="818" loading="lazy"/></div>
<div class="chapter"><div><p class="over">The Archives &nbsp; / &nbsp; Founding myth</p><h2 id="archive-title">The First Coat</h2></div>
<div class="copy"><p>When the city sealed the last gate, a handful of network engineers remembered the old fibre tunnels beneath the railway.</p><p>One of them commissioned a black coat. Under a strip of tape on the back, a tailor stitched a map in silver thread.</p><p>Three bars marked the river, the railway and the wall. A line cut through the last bar. It showed the way out.</p>
<div class="sign"><img src="images/spine.svg" alt="The Spine symbol" width="34" height="32"/>The Spine</div>
<div class="story-actions" data-id="offset"><a class="under" data-return href="offset.html?view=2">See OFFSET</a>${share}</div></div></div></section>
<section id="sizing" class="chapter help"><div><p class="over">Fit and exchanges</p><h2>Before you choose</h2></div>
<div><a href="fit/" class="under">Compare your hoodie in Fit Studio <span aria-hidden="true">↗</span></a>
<p id="exchanges">Proposed US terms · No change-of-mind returns. One free size exchange within 21 days of delivery, subject to stock. Custom commissions are final for fit.</p>
<a href="exchanges.html" class="under">Read the full exchange terms <span aria-hidden="true">↗</span></a></div></section>`;
}
function exchangeTerms() {
  return `<section id="terms" class="terms"><a class="trail" href="./#sizing">← &nbsp; Fit and exchanges</a>
  <p class="over">United States &nbsp; / &nbsp; Preview</p><h1>Proposed exchange terms</h1>
  <div class="copy"><h2>Size exchanges</h2><h3 id="exchanges">Proposed US exchange policy</h3><p>Sales are final for changes of mind and fit preferences. We plan to offer one free exchange for another size of the same piece, subject to stock. Request it within 21 days of delivery. Try it on indoors and keep it unworn, unwashed and tagged.</p>
<h2>Availability and commissions</h2><p>If the size is sold out, we can’t guarantee a swap. A stockout alone won’t qualify for a fit refund or store credit. Custom commissions are final for preference or fit.</p>
<h2>Problems with your order</h2><p>If we send the wrong piece, it arrives damaged, it’s defective or it differs materially from our description or measurements, we’ll cover return shipping and offer a refund or replacement. Your legal rights remain intact.</p>
<p class="fine">Final terms will appear before checkout when orders open.</p></div></section>`;
}
function viewer(p: Piece) {
  const all = media(p);
  return ` <noscript>${all
    .filter((v) => !v.illustration)
    .slice(1)
    .map((v) => `<a href="${imagePath(v)}">${v.name}</a>`)
    .join(" · ")}</noscript>
 <dialog class="viewer" aria-labelledby="viewer-name"><div class="viewer-bar"><h2 id="viewer-name">${p.title}</h2><button class="zoom" type="button">Zoom in</button><button type="button" class="close" aria-label="Close viewer">✕</button></div><div class="pan" tabindex="0" aria-label="Image"><img alt=""/></div><div class="viewer-bar"><button type="button" class="prev" aria-label="Previous view">←</button><span aria-live="polite" class="count"></span><button type="button" class="next" aria-label="Next view">→</button></div></dialog>`;
}

function foundersPage(
  p: Piece,
  campaign: NonNullable<Piece["campaign"]>,
  gallery: string,
) {
  return `<div id="piece" data-id="${p.id}" class="commission">
  <section class="gate" aria-labelledby="founders-title">
    <div class="gate-photo">${img(campaign.hero, true)}</div>
    <div class="gate-copy">
      <p class="over">Sanctuary 06 &nbsp; / &nbsp; Private commission</p>
      <h1 id="founders-title">Founder’s <em>Edition</em></h1>
      ${description(p)}
      <div class="gate-links">
        ${gateFilm}
        <a class="gate-link" href="#key">The Key <span aria-hidden="true">↓</span></a>
        <a class="gate-link" href="#flash">Try the flash <span aria-hidden="true">↓</span></a>
        <a class="gate-link" href="#commission">Commission <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>
  ${foundry}
  <section id="key" class="keepers" aria-labelledby="key-title">
    <div class="key-story">
      <p class="over">The Archives &nbsp; / &nbsp; The Key</p>
      <h2 id="key-title">Two strangers.<br/><em>One gesture.</em></h2>
      <p>After the evacuation, the keepers of the underground exchanges cast the metal from their keys into a mark they could wear.</p>
      <p>Years later, a woman on the far platform touched the silver at her collar. Across the tracks, a man she’d never met did the same.</p>
    </div>
    ${gallery}
  </section>
  ${routeStudy}
  <section id="details" class="inside" aria-label="Inside the Founder’s Edition">
    ${campaign.details
      .map(
        (
          detail,
          i,
        ) => `<article id="${detail.id}"${detail.feature ? ' class="feature"' : ""}>
      <a href="${imagePath(detail)}" class="plate" data-detail="${i}" aria-label="Enlarge ${detail.name.toLowerCase()}" aria-haspopup="dialog">
        ${img(detail)}<span class="plus">${cross}</span>
      </a>
      <div><p class="over">${detail.name} &nbsp; / &nbsp; ${detail.label}</p>
      ${detail.title ? `<h2>${detail.title}</h2>` : ""}
      <p class="detail-copy">${detail.text}</p>
      ${detail.id === "hem" ? '<button type="button" class="under" aria-haspopup="dialog" aria-controls="record" hidden>Open the sample record <span aria-hidden="true">↗</span></button>' : ""}
      </div>
    </article>`,
      )
      .join("")}
  </section>
  <section class="register" id="commission" aria-labelledby="register-title">
    <div>
      <p class="over">Private commission &nbsp; / &nbsp; Preview</p>
      <h2 id="register-title">Made for <em>one.</em></h2>
      <p class="commission-price">${p.price} USD</p>
    </div>
    <div class="register-copy">
      ${foundersPromise}
      <p class="finish">Washed charcoal, fitted to you and finished by hand. The Key, the Spine and the Token share one engraved number. The Token comes in its case with your signed archive card.</p>
      <p class="serials">FM-0001 · FM-0002 <span>Reserved for the founders</span></p>
      <div class="product-links">${share}<a class="under" href="./#archives">The First Coat</a><a class="under" href="./#founder">All pieces</a></div>
    </div>
  </section>
  ${sampleRecord}
  ${viewer(p)}
  </div>`;
}

function passagePage(p: Piece, gallery: string) {
  return `<div id="piece" data-id="${p.id}" class="product-page pendant">
    <a class="trail" href="./#jewellery">← &nbsp; Jewellery</a>
    <div class="product-body">
      <div class="product-heading"><div><p class="over">Jewellery &nbsp; / &nbsp; Preview</p><h1><em>${p.title}</em></h1></div>${passagePrice}</div>
      ${gallery}
      <div class="product-text">
        <p class="kind">${p.type}</p>
        ${description(p)}
        <p class="finish">The Spine marks the entrance on the brushed face. On the reverse, fine contours wrap around the route and the number engraved for the Passage series.</p>
        ${foundersPromise}
        <div class="product-links">${share}<a class="under" href="founder.html#flash">Reveal the route on the coat <span aria-hidden="true">↗</span></a></div>
      </div>
    </div>
    ${viewer(p)}
  </div>`;
}

function product(p: Piece) {
  const all = media(p);
  const gallery = `<div class="gallery">
 <button type="button" class="plate enlarge" aria-label="Enlarge image">${img(p.views[0], !p.campaign)}<span class="plus">${cross}</span></button>
 ${buttons(p, p.views)}
 <div class="gallery-note" role="status" aria-atomic="true"></div></div>`;
  if (p.campaign) return foundersPage(p, p.campaign, gallery);
  if (p.chapter === "Jewellery") return passagePage(p, gallery);
  return `<div id="piece" data-id="${p.id}" class="product-page${p.cut ? " hoodie" : ""}">
 <a class="trail" href="./#${p.id}">← &nbsp; ${p.chapter}</a>
 <div class="product-body">
 <div class="product-heading"><div><p class="over">${p.study ?? `${p.chapter} &nbsp; / &nbsp; Preview`}</p><h1>${p.title}</h1></div><span>${p.price} USD</span></div>
 ${gallery}
 ${p.cut ? `<a class="primary" data-fit href="fit/?cut=${p.cut}">Compare a hoodie you own <span aria-hidden="true">↗</span></a>` : ""}
 <div class="product-text">${p.study ? "" : `<p class="kind">${p.type}</p>`}
 ${p.study ? `<p class="safety">${warning} Orders and commissions are closed.</p>` : ""}
 ${description(p)}
 ${
   all.length > p.views.length
     ? `<details class="fit-views"><summary>See illustrated sizes and poses</summary><div role="group" aria-label="Illustrated sizes and poses" class="size-views">${["S", "L", "3XL", "5XL"].map((s, i) => `<button data-size="${i}" type="button" aria-pressed="false">${s}</button>`).join("")}</div><div class="poses" role="group" aria-label="Pose">${["Standing", "Seated"].map((s, i) => `<button data-pose="${i}" type="button" aria-pressed="${!i}">${s}</button>`).join("")}</div>
 <p class="note">The fit is illustrated. Measurements will follow the first fitting.</p></details>`
     : ""
 }
 ${!p.study ? '<p class="note">Orders are closed.</p>' : ""}
 <div class="product-links">${share}<a class="under" href="./#archives">Read the story</a>${!p.study ? '<a class="under" href="exchanges.html">Exchange terms</a>' : ""}</div></div></div>
 ${viewer(p)}</div>`;
}
export async function render() {
  const back = readFileSync(base + "images/offset-1.webp").toString("base64");
  const mark = readFileSync(base + "images/spine.svg", "utf8").match(
    /<path d="([^"]+)"/,
  )![1];
  writeFileSync(
    base + "images/offset-back.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="768" height="1024" viewBox="0 0 768 1024"><image width="768" height="1024" xlink:href="data:image/webp;base64,${back}"/><path transform="translate(288.77 745.98) scale(.2752)" fill="#ebebeb" d="${mark}"/></svg>`,
  );
  // The Founder's shoulder yoke and tape end at different positions from standard OFFSET.
  const charcoal = readFileSync("src/fibre-morte/founder-rear.webp").toString(
    "base64",
  );
  writeFileSync(
    base + "images/founder-back.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1086" height="1448" viewBox="0 0 1086 1448"><image width="1086" height="1448" xlink:href="data:image/webp;base64,${charcoal}"/><path transform="translate(527.5 1072) scale(.30)" d="${mark}" fill="#d9d2c4"/></svg>`,
  );
  writeFileSync(
    base + "exchanges.html",
    await format(page(exchangeTerms(), undefined, true), {
      parser: "html",
      printWidth: 86,
    }),
  );
  for (const p of [undefined, ...pieces]) {
    writeFileSync(
      base + (p?.id ?? "index") + ".html",
      await format(page(p ? product(p) : home(), p), {
        parser: "html",
        printWidth: 86,
      }),
    );
  }
}
