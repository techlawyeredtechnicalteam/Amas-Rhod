// Publications listed on /publications.
// Articles with `body` data are shown on /publications/[slug]; their full text
// lives in the JSON file of the same slug in this folder, generated from the
// Word document in public/publications/documents.

export const publications = [
  {
    slug: "cargo-damage-and-delay-in-international-sea-carriage",
    title:
      "Cargo Damage and Delay in International Sea Carriage: Examining Carrier Liability, Applicable Law and Remedies Under Nigerian Maritime Law",
    practiceArea: "Maritime Law",
    image: "/images/maritime-shipping.webp",
    imageAlt: "Container ship at a working seaport",
    summary:
      "This article examines the legal framework governing cargo damage and delay in international sea carriage, with particular reference to Nigerian maritime law. It considers the obligations imposed on carriers, the circumstances giving rise to liability, the applicable international conventions and domestic legislation, as well as the remedies available to affected parties.",
    document: "/publications/documents/cargo-damage-and-delay-in-international-sea-carriage.docx",
  },
  {
    slug: "copyright-implications-of-music-sampling-in-nigeria",
    title:
      "Copyright Implications of Music Sampling in Nigeria: Ownership, Authorisation and Commercial Exploitation",
    practiceArea: "Entertainment Law",
    image: "/images/entertainment-law.webp",
    imageAlt: "Portable radio and music equipment",
    summary:
      "This article examines the copyright implications of music sampling under Nigerian law, with particular attention to copyright ownership, the requirement for authorisation and the legal consequences of commercial exploitation.",
    document: "/publications/documents/copyright-implications-of-music-sampling-in-nigeria.docx",
  },
  {
    slug: "songwriters-recording-artists-and-record-labels-in-nigeria",
    title:
      "Songwriters, Recording Artists and Record Labels in Nigeria: Distinguishing Authorship of Musical Compositions from Ownership of Master Recordings Under the Copyright Act 2022",
    practiceArea: "Entertainment Law",
    image: "/gallery/gallery-12.webp",
    imageAlt: "The Business of Music: Ownership, Rights and Revenue Streams",
    summary:
      "This article examines the distinction between authorship of musical compositions and ownership of master recordings under Nigerian copyright law, with particular reference to the Copyright Act 2022. It considers the respective rights of songwriters, recording artists, music producers and record labels, the legal requirements governing the transfer and licensing of copyright, and the implications of competing claims over music rights.",
    document: "/publications/documents/songwriters-recording-artists-and-record-labels-in-nigeria.docx",
  },
  {
    slug: "goodwill-vs-registration",
    title: "Goodwill vs. Registration: Who Owns a Brand Identity Under Nigerian Trademark Law?",
    practiceArea: "Lagos Bar 2026 Journal",
    image: "/publications/journal-cover.jpg",
    imageAlt: "Emerging Frontiers in Contemporary Law – Lagos Bar 2026 Journal cover",
    summary:
      "Published in Emerging Frontiers in Contemporary Law, Lagos Bar 2026 Journal & Legal Series (Nigerian Bar Association, Lagos Branch).",
    href: "/blog/goodwill-vs-registration-who-owns-a-brand-identity-under-nigerian-trademark-law",
  },
];

export function getPublicationHref(publication) {
  return publication.href || `/publications/${publication.slug}`;
}
