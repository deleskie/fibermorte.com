export type View = {
  name: string;
  file: string;
  alt: string;
  scale?: number;
  pos?: string;
  illustration?: boolean;
};
export type Piece = {
  id: string;
  title: string;
  price: string | null;
  type: string;
  text: string;
  campaign?: {
    hero: View;
    refrain: string;
    details: (View & {
      label: string;
      title: string;
      text: string;
      id: string;
      feature?: boolean;
    })[];
  };
  edition?: { refrain: string; finish: string; run: string };
  views: View[];
  additional?: View;
  chapter: "Collection 01" | "Sacrament 001" | "Sanctuary" | "Jewellery";
  cut?: "offset" | "relay";
  study?: string;
};
const front: View = {
  name: "Front",
  file: "offset-0.webp",
  alt: "Black zip hoodie with a diagonal metal zipper and high folded collar",
};
const back: View = {
  name: "Back",
  file: "offset-back.svg",
  alt: "A strip of black tape meets the silver Spine above the back hem",
};
const collar: View = {
  ...front,
  name: "Collar",
  scale: 1.78,
  pos: "49% 32%",
  alt: "The diagonal collar and off-centre zipper",
};
const shell: View = {
  name: "Shell",
  file: "shell.webp",
  alt: "The shared black OFFSET silhouette laid flat",
};
const silver: View = {
  name: "Hardware",
  file: "silver.webp",
  alt: "A faceted silver pull on a black zip",
};
const key: View = {
  name: "The Key",
  file: "founder-key.webp",
  alt: "The openwork sterling pull at the turn of the diagonal zip, just above the raw charcoal seam",
};
const opening = "Collection 01",
  archive = "Sanctuary";
export const passage: Piece = {
  id: "passage",
  title: "Passage",
  chapter: "Jewellery",
  type: "Pendant in .925 sterling silver",
  price: null,
  text: "On the first coat, the route lay hidden beneath a strip of black tape. On Passage, it cuts all the way through the silver.",
  views: [
    {
      name: "Front",
      file: "passage-front.webp",
      alt: "The Spine above a narrow route cut through the brushed silver face of Passage.",
    },
    {
      name: "Reverse",
      file: "passage-reverse.webp",
      alt: "Fine contour lines surround the route on the dark reverse, engraved FM-0001 and 925.",
    },
    {
      name: "Worn",
      file: "passage-worn.webp",
      alt: "Passage on a box chain against a black crew neck, just below the collarbone.",
    },
  ],
};
export const pieces: Piece[] = [
  {
    id: "offset",
    title: "OFFSET",
    price: "$425",
    chapter: opening,
    cut: "offset",
    additional: {
      name: "Funnel collar",
      file: "offset-passage.webp",
      alt: "A woman in OFFSET with the silver zip running from the folded collar to the hem",
    },
    type: "Asymmetric zip-up",
    text: "A silver zip cuts across the chest into a high, folded collar. At the back, the silver Spine sits just below a single line of black tape.",
    views: [
      collar,
      front,
      back,
      {
        name: "Open",
        file: "offset-open.webp",
        alt: "Study of the raised collar, partly unzipped over a black tee",
      },
    ],
  },
  {
    id: "relay",
    title: "RELAY Carbon",
    price: "$395",
    chapter: opening,
    cut: "relay",
    additional: {
      name: "Hood up",
      file: "relay-passage.webp",
      alt: "A woman wearing RELAY Carbon with the hood up and the silver pull at her sleeve",
    },
    type: "Raw-edge pullover",
    text: "Washed charcoal with a fine raw edge across the shoulders. Two orange stitches frame the pocket. A silver pull catches the light at the sleeve.",
    views: [
      {
        name: "Sleeve",
        file: "relay-study-1.webp",
        alt: "An aged silver pull on the charcoal sleeve zip",
      },
      {
        name: "Front",
        file: "relay-0.webp",
        alt: "Charcoal pullover with a shallow V seam and a kangaroo pocket",
      },
      {
        name: "Back",
        file: "relay-1.webp",
        alt: "The copper Spine below the raw shoulder seam",
      },
      {
        name: "Seam",
        file: "relay-study-0.webp",
        alt: "Close study of the raw pocket seam in the lighter sample wash",
      },
    ],
  },
  {
    id: "map",
    title: "The Way Back",
    price: "$145",
    chapter: opening,
    type: "RELAY map T-shirt",
    additional: {
      name: "Full map",
      file: "map-1.webp",
      alt: "Studio view of the map and copper Spine on the back of The Way Back",
    },
    text: "An orange thread slips through the street grid on the back. Follow it around the left hip to the front hem.",
    views: [
      {
        name: "Back",
        file: "map-passage.webp",
        alt: "A woman looks over her shoulder, the orange route tracing the map on her back",
      },
      {
        name: "Front",
        file: "map-0.webp",
        alt: "The route reappears around the left hip below the small copper Spine",
      },
      {
        name: "Route",
        file: "map-1.webp",
        alt: "Street grid and orange route near the hip",
        scale: 2.1,
        pos: "37% 62%",
      },
    ],
  },
  {
    id: "smoke",
    title: "Dead Reckoning",
    price: "$295",
    chapter: "Sacrament 001",
    type: "Black cotton T-shirt",
    text: "They searched the living for the map.",
    edition: {
      refrain: "We gave it to the dead.",
      finish: "Clear, smoke and amber crystal.",
      run: "50 numbered pieces, each with a matching archive card.",
    },
    views: [
      {
        name: "Tattooed sleeve",
        file: "smoke-tour.webp",
        alt: "A long-haired man with a full raven and rose tattoo sleeve wears the crystal skull tee",
      },
      {
        name: "Platinum hair",
        file: "smoke-passage.webp",
        alt: "A woman with platinum hair wearing the loose black tee with its smoke and amber crystal skull",
      },
      {
        name: "Front",
        file: "smoke.webp",
        alt: "Sparse smoke and amber crystal lines trace a skull in profile on black cotton",
      },
      {
        name: "Amber line",
        file: "smoke.webp",
        alt: "An amber line runs beside the skull in clear and smoke crystal",
        scale: 1.98,
        pos: "51% 42%",
      },
    ],
  },
  {
    id: "tonal",
    title: "Tonal T-shirt",
    price: "$295",
    type: "Tonal tee",
    chapter: archive,
    study: "Point puncture study",
    text: "Black thread on black cotton. A single diagonal seam runs from collar to hem.",
    views: [
      {
        name: "Silhouette",
        file: "tonal.webp",
        alt: "A flat study of the tonal black T-shirt with a diagonal seam",
      },
      {
        name: "Detail",
        file: "tonal.webp",
        alt: "A black-on-black line across the chest",
        scale: 1.6,
        pos: "56% 35%",
      },
    ],
  },
  {
    id: "point",
    title: "OFFSET / Point",
    price: "$695",
    type: "OFFSET zip-up",
    chapter: archive,
    study: "Point puncture study",
    text: "The diagonal collar and clean back of OFFSET, cut to allow for a more structured lining.",
    views: [shell, front, back],
  },
  {
    id: "edge",
    title: "OFFSET / Edge",
    price: "$995",
    type: "OFFSET zip-up",
    chapter: archive,
    study: "Stab resistance study",
    text: "A diagonal opening at the throat. The cut leaves room across the shoulders to reach forward.",
    views: [collar, shell, back],
  },
  {
    id: "core",
    title: "OFFSET / Core",
    price: "$1,495",
    type: "OFFSET zip-up",
    chapter: archive,
    study: "Ballistic study",
    text: "A heavier inner layer under the soft drape of OFFSET. The outer silhouette stays the same.",
    views: [back, front, shell],
  },
  {
    id: "custom",
    title: "OFFSET / Atelier",
    price: "$2,495",
    type: "Custom hardware",
    chapter: archive,
    study: "Ballistic study · Custom finish",
    text: "Faceted silver against a matte black zip. An individual finish for each commission.",
    views: [silver, front, back],
  },
  {
    id: "founder",
    title: "Founder’s Edition",
    price: "$5,000",
    type: "Private commission",
    chapter: archive,
    text: "We melted down the keys.",
    campaign: {
      refrain: "We still had to find each other.",
      hero: {
        name: "At the gate",
        file: "founder-gate.webp",
        alt: "A man at the station gates in washed charcoal with a diagonal silver zip and fine raw seams",
      },
      details: [
        {
          id: "vent",
          name: "Back yoke",
          label: "Vent",
          file: "founder-vent.webp",
          alt: "A fine black mesh vent beneath the lifted raw shoulder seam, held with a single amber stitch",
          title: "Just beneath the seam.",
          text: "Reach forward and the raw edge across the shoulders lifts. A strip of black mesh beneath it gives warm air a way out.",
        },
        {
          id: "hem",
          name: "Inside hem",
          label: "NFC",
          file: "founder-hem.webp",
          alt: "The number FM-0001 woven in ivory on a black label above the ribbed hem",
          title: "A number with a past.",
          text: "Turn over the silver pull. The same number is woven into the hem. Tap the label with your phone to see how the piece was made and every time it came back to us.",
        },
        {
          id: "pocket",
          name: "Inside pocket",
          label: "RF shielding",
          file: "founder-pocket.webp",
          alt: "A removable black roll-top phone sleeve in the charcoal inner pocket, marked by a single amber stitch",
          title: "What you keep.",
          text: "A removable Faraday sleeve sits inside the right panel. When the sleeve is folded shut, its conductive lining is designed to limit signals to and from your phone. Lift it out before washing.",
        },
        {
          id: "cuff",
          name: "Left cuff",
          label: "NFC",
          file: "founder-cuff.webp",
          alt: "A slim circular NFC tag partly withdrawn from a small woven pocket inside the ribbed cuff",
          title: "What you share.",
          text: "Your contact card tonight, your latest work tomorrow. A programmable NFC tag in the left cuff shares your chosen link with a tap from a compatible phone.",
        },
        {
          name: "Front panels",
          label: "Interlining",
          id: "weave",
          feature: true,
          file: "founder-weave.webp",
          alt: "Black jersey folded back beside the silver zip to reveal a golden para-aramid weave over washed charcoal",
          title: "The last seam.",
          text: "We’ve specified an inner layer made of ballistic fibre for both front panels. The last seam closes the black jersey over the golden weave of para-aramid.",
        },
      ],
    },
    views: [
      {
        name: "At the station",
        file: "founder-front.webp",
        alt: "A woman wearing the Founder’s Edition beneath the railway arch, the silver pull at her collar",
      },
      key,
      {
        name: "Back",
        file: "founder-back.svg",
        alt: "The raw shoulder seam runs into a band of black tape above the silver Spine on washed charcoal.",
      },
    ],
  },
  passage,
];
export const warning =
  "Untested concept. No protective rating. Do not rely on this design for protection.";
export const imagePath = (v: View) => "images/" + v.file;
export function media(p: Piece): View[] {
  if (p.chapter !== opening) return p.views;
  return [
    ...p.views,
    ...["S", "L", "3XL", "5XL"].flatMap((size, i) =>
      ["Standing", "Seated"].map((pose, j) => ({
        name: size + " · " + pose,
        alt: `${p.title} fit illustration, ${size}, ${pose.toLowerCase()}`,
        file: `${p.id}-study-fit-${(2 * i + j + 4) % 8}.webp`,
        illustration: true,
      })),
    ),
    // Keep the original standing and seated view links stable.
    ...(p.additional ? [p.additional] : []),
  ];
}
