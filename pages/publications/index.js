"use client";
import Head from "next/head";
import Image from "next/image";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Layout from "../../components/Layout";

const publication = {
  title: "Goodwill vs. Registration: Who Owns a Brand Identity Under Nigerian Trademark Law?",
  journal: "Emerging Frontiers in Contemporary Law",
  series: "Lagos Bar 2026 Journal & Legal Series",
  publisher: "Nigerian Bar Association, Lagos Branch",
  authors: [
    { name: "Nancy C. Muojekwu, Esq." },
    { name: "Temilorun F. Komolafe, Esq.", credentials: "LL.M, ACIARB, MIMA (Cert) (UK)" },
  ],
  description:
    "This article explores the tension between goodwill and trademark registration in determining ownership of brand identity under Nigerian law. While many entrepreneurs assume that long-standing use or incorporation with the Corporate Affairs Commission secures their rights, the statutory framework under the Trade Marks Act establishes registration as the decisive factor. The analysis highlights how registration confers exclusive statutory rights, while goodwill is protected only through passing-off actions that demand proof of reputation, misrepresentation, and damage. The article concludes that goodwill sustains recognition and customer loyalty, but registration guarantees legal control — urging entrepreneurs to treat trademark registration as a compliance priority.",
  images: [
    {
      src: "/publications/journal-cover.jpg",
      alt: "Emerging Frontiers in Contemporary Law – Lagos Bar 2026 Journal cover",
    },
    {
      src: "/publications/authors-page.jpg",
      alt: "Authors page – Nancy C. Muojekwu and Temilorun F. Komolafe",
    },
    {
      src: "/publications/article-abstract.jpg",
      alt: "Goodwill vs. Registration article abstract and opening",
    },
    {
      src: "/publications/journal-inner-cover.jpg",
      alt: "Emerging Frontiers in Contemporary Law – inner journal cover",
    },
  ],
};

export default function Publications() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goToPrev = () =>
    setLightboxIndex((prev) =>
      (prev - 1 + publication.images.length) % publication.images.length
    );

  const goToNext = () =>
    setLightboxIndex((prev) => (prev + 1) % publication.images.length);

  return (
    <Layout>
      <Head>
        <title>Amas &amp; Rhod Law | Publications</title>
        <meta
          name="description"
          content="Publications by Amas & Rhod Law — featuring articles and legal commentary by our attorneys."
        />
      </Head>

      <div className="bg-gray-50 min-h-screen py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-16">

          {/* Page heading */}
          <section className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700 mb-3">
              Legal Research &amp; Writing
            </p>
            <h1 className="text-4xl md:text-5xl font-bold font-garamond text-gray-900">
              Publications
            </h1>
            <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
              Scholarly articles and legal commentary authored by our attorneys and published in leading legal journals.
            </p>
          </section>

          {/* Publication card */}
          <article className="bg-white rounded-2xl shadow-lg overflow-hidden">

            {/* Top accent bar */}
            <div className="h-1.5 bg-blue-950" />

            <div className="p-8 md:p-12 space-y-8">

              {/* Badge */}
              <div className="flex items-center gap-3 flex-wrap">
                <span className="bg-blue-950 text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                  Published
                </span>
                <span className="text-sm text-gray-500">{publication.series}</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-3xl font-bold font-garamond text-gray-900 leading-snug">
                {publication.title}
              </h2>

              {/* Journal & Publisher */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-600 border-l-4 border-blue-200 pl-4">
                <span className="font-semibold text-blue-900">{publication.journal}</span>
                <span className="hidden sm:block text-gray-300">|</span>
                <span>{publication.publisher}</span>
              </div>

              {/* Authors */}
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">
                  Written by
                </p>
                <div className="flex flex-wrap gap-4">
                  {publication.authors.map((author) => (
                    <div
                      key={author.name}
                      className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-3"
                    >
                      <p className="font-semibold text-blue-950 text-sm">{author.name}</p>
                      {author.credentials && (
                        <p className="text-xs text-gray-500 mt-0.5">{author.credentials}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">
                  Abstract
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  {publication.description}
                </p>
              </div>

              {/* Images */}
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-4">
                  Publication Preview
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {publication.images.map((img, index) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => openLightbox(index)}
                      className="group relative rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 aspect-[3/4] bg-gray-100"
                      aria-label={`View image ${index + 1} – ${img.alt}`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs text-gray-400 text-center">
                  Click any image to view in full
                </p>
              </div>

            </div>
          </article>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Close */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); goToPrev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image */}
          <div
            className="relative max-w-2xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={publication.images[lightboxIndex].src}
              alt={publication.images[lightboxIndex].alt}
              width={800}
              height={1067}
              className="object-contain w-full h-full max-h-[85vh] rounded-lg"
              priority
            />
            <p className="text-white/70 text-center text-sm mt-3">
              {lightboxIndex + 1} / {publication.images.length}
            </p>
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </Layout>
  );
}
