"use client";
import Image from "next/image";
import Link from "next/link";
// import BlogList from "./BlogList";
import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { StarIcon } from "@heroicons/react/24/solid";
import { testimonials } from "../src/data/testimonial";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { X } from "lucide-react";
import { getStaticProps } from "../src/services/BlogStaticProps";
// import TwitterFeed from "../components/TwitterFeed";
import latestWebinarFlyer from "../public/latest_webinar_flyer.jpg";
import pastWebinarFlyer from "../public/webinar.png";
import recentWebinarFlyer from "../public/images/entertainment-law-music-business-webinar.webp";
import LinkedInFeed from "../components/LinkedInFeed";
import GalleryMarquee from "../components/GalleryMarquee";
import HomeHero from "../components/HomeHero";
import PracticeAreasSection from "../components/PracticeAreasSection";
import BlogPostGrid from "./BlogPostSlider";
import TwitterFeed from "../components/TwitterFeed";

export { getStaticProps };

const pastWebinars = [
  {
    image: recentWebinarFlyer,
    alt: "Entertainment Law and the Music Business webinar flyer",
    title: "Entertainment Law & The Music Business",
    description:
      "Our entertainment law webinar examined the legal and commercial sides of the creative industry and music business.",
  },
  {
    image: pastWebinarFlyer,
    alt: "Entertainment Law Webinar: Your Rights as a Creative",
    title: "Your Rights as a Creative",
    description:
      "Our entertainment law webinar explored contracts, split sheets, royalties, advances, and recoupment for creatives and music industry stakeholders.",
  },
  {
    image: latestWebinarFlyer,
    alt: "Family Law Webinar Vol. 1",
    title: "Dissolution of Marriage and the Welfare of Children",
    description:
      "Our family law webinar examined divorce under Nigerian law, including child custody, maintenance, child arrangements, and parental access.",
  },
];

export default function Home({ posts }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentWebinarIndex, setCurrentWebinarIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const publicationImages = [
    { src: "/publications/journal-cover.jpg", alt: "Emerging Frontiers in Contemporary Law – Lagos Bar 2026 Journal cover" },
    { src: "/publications/authors-page.jpg", alt: "Authors page – Nancy C. Muojekwu and Temilorun F. Komolafe" },
    { src: "/publications/article-abstract.jpg", alt: "Goodwill vs. Registration article abstract" },
    { src: "/publications/journal-inner-cover.jpg", alt: "Emerging Frontiers in Contemporary Law – inner journal cover" },
  ];

  // Auto testimonials every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const goToPrevious = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  useEffect(() => {
    if (pastWebinars.length < 2) return undefined;

    const timer = setInterval(() => {
      setCurrentWebinarIndex((prev) => (prev + 1) % pastWebinars.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToPreviousWebinar = () => {
    setCurrentWebinarIndex(
      (prev) => (prev - 1 + pastWebinars.length) % pastWebinars.length
    );
  };

  const goToNextWebinar = () => {
    setCurrentWebinarIndex((prev) => (prev + 1) % pastWebinars.length);
  };

  return (
    <Layout>
      <div className="font-sans text-gray-800 w-full">
        <main className="">
          {/* Hero Section */}
          <HomeHero />

          {/* About Section */}
          <section id="about" className="py-12 md:py-16 bg-gray-50 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="hidden md:flex items-start">
                <Image
                  src="/logo.png"
                  alt="Amas & Rhod Law Logo"
                  width={200}
                  height={200}
                />
              </div>
              <div>
                <h2 className="text-4xl font-garamond font-bold mb-4">
                  About Us
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  At Amas & Rhod Law, we are known for our professionalism,
                  proactiveness, in time responsiveness, and aﬀordability, we
                  remain committed to protecting our clients&apos; interests
                  with clarity and eﬃciency.
                </p>
              </div>
            </div>
          </section>

          <PracticeAreasSection />

          {/* Testimonials */}
          <section className="bg-blue-950 py-24 px-6 md:px-16 text-center overflow-hidden">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-garamond md:text-5xl font-bold mb-6 text-white">
                Client Feedbacks
              </h2>
              <p className="text-lg text-gray-400 mb-16">
                Hear directly from those we've helped achieve success.
              </p>

              {/* Testimonials slider */}
              <div className="relative">
                {/* Testimonial Cards Container */}
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                  >
                    {testimonials.map((testimonial, index) => (
                      <div key={index} className="w-full flex-shrink-0 px-4">
                        <div className="bg-white p-8 md:p-12 rounded-lg shadow-md mx-auto max-w-3xl">
                          <div className="text-5xl text-blue-950 mb-4">"</div>
                          <p className="text-black text-base md:text-lg leading-relaxed mb-8">
                            {testimonial.quote}
                          </p>

                          {/* Star Rating */}
                          <div className="flex items-center justify-center space-x-1 mb-6">
                            {[...Array(5)].map((_, i) => (
                              <StarIcon
                                key={i}
                                className="w-5 h-5 text-yellow-400 fill-yellow-400"
                              />
                            ))}
                          </div>

                          <hr className="border-t border-gray-300 my-6" />
                          <p className="italic text-black font-medium">
                            - {testimonial.name}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={goToPrevious}
                  className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all z-10"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-6 h-6 text-black" />
                </button>
                <button
                  onClick={goToNext}
                  className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all z-10"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-6 h-6 text-black" />
                </button>
              </div>
            </div>
          </section>

          {/* Blog */}
          <BlogPostGrid posts={posts} showAll={false} maxPosts={3} />

          {/* Publications */}
          <section className="py-24 px-6 bg-gray-50">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-garamond md:text-5xl font-bold mb-6 text-blue-950">
                  Publications
                </h2>
                <p className="text-lg text-gray-700">
                  Scholarly articles and legal commentary authored by our attorneys.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-8 md:p-10 space-y-6">
                  <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">
                    Published Article
                  </p>
                  <h3 className="text-2xl md:text-3xl font-garamond font-bold text-blue-950 leading-snug">
                    Goodwill vs. Registration: Who Owns a Brand Identity Under Nigerian Trademark Law?
                  </h3>
                  <p className="text-sm text-gray-500 border-l-4 border-blue-200 pl-4">
                    Emerging Frontiers in Contemporary Law &nbsp;|&nbsp; Lagos Bar 2026 Journal &amp; Legal Series &nbsp;|&nbsp; Nigerian Bar Association, Lagos Branch
                  </p>

                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-2">Written by</p>
                    <div className="flex flex-wrap gap-3">
                      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-2">
                        <p className="font-semibold text-blue-950 text-sm">Nancy C. Muojekwu, Esq.</p>
                      </div>
                      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-2">
                        <p className="font-semibold text-blue-950 text-sm">Temilorun F. Komolafe, Esq.</p>
                        <p className="text-xs text-gray-500">LL.M, ACIARB, MIMA (Cert) (UK)</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 leading-relaxed text-justify">
                    This article explores the tension between goodwill and trademark registration in determining ownership of brand identity under Nigerian law. While many entrepreneurs assume that long-standing use or incorporation with the Corporate Affairs Commission secures their rights, the statutory framework under the Trade Marks Act establishes registration as the decisive factor. The article concludes that goodwill sustains recognition and customer loyalty, but registration guarantees legal control — urging entrepreneurs to treat trademark registration as a compliance priority.
                  </p>

                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-4">Publication Preview</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {publicationImages.map((img, index) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setLightboxIndex(index)}
                          className="group relative rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 aspect-[3/4] bg-gray-100"
                          aria-label={`View image ${index + 1}`}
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
                    <p className="mt-3 text-xs text-gray-400 text-center">Click any image to view in full</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 text-center">
                <Link
                  href="/publications"
                  className="inline-flex items-center rounded-md bg-blue-950 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-900"
                >
                  View all publications
                </Link>
              </div>
            </div>
          </section>

          {/* Publication Lightbox */}
          {lightboxIndex !== null && (
            <div
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={() => setLightboxIndex(null)}
              role="dialog"
              aria-modal="true"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors z-10"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev - 1 + publicationImages.length) % publicationImages.length); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-10"
                aria-label="Previous"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
                <Image
                  src={publicationImages[lightboxIndex].src}
                  alt={publicationImages[lightboxIndex].alt}
                  width={800}
                  height={1067}
                  className="object-contain w-full max-h-[85vh] rounded-lg"
                  priority
                />
                <p className="text-white/70 text-center text-sm mt-3">
                  {lightboxIndex + 1} / {publicationImages.length}
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev + 1) % publicationImages.length); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-10"
                aria-label="Next"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          )}

          <GalleryMarquee />

          {/* Past Webinars */}
          <section className="py-24 px-6 bg-gray-200 overflow-hidden">
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-4xl font-garamond md:text-5xl font-bold mb-6 text-blue-950">
                Our Past Webinars
              </h2>
              <p className="text-lg text-gray-700 mb-12">
                A look back at conversations and practical legal insights from
                our previous events.
              </p>

              <div className="relative">
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{
                      transform: `translateX(-${currentWebinarIndex * 100}%)`,
                    }}
                  >
                    {pastWebinars.map((pastWebinar) => (
                      <article
                        key={pastWebinar.title}
                        className="w-full flex-shrink-0 px-4"
                      >
                        <div className="bg-white rounded-lg shadow-md overflow-hidden mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 items-center">
                          <div className="bg-gray-100 p-4 md:p-6 flex items-center justify-center">
                            <Image
                              src={pastWebinar.image}
                              alt={pastWebinar.alt}
                              className="w-full h-auto max-h-[680px] object-contain"
                              unoptimized
                            />
                          </div>
                          <div className="p-8 md:p-10 text-center md:text-left">
                            <p className="text-sm font-semibold uppercase tracking-wide text-blue-800 mb-3">
                              Past Webinar
                            </p>
                            <h3 className="text-3xl font-garamond font-bold text-blue-950 mb-4">
                              {pastWebinar.title}
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                              {pastWebinar.description}
                            </p>
                            <p className="mt-6 font-semibold text-gray-500">
                              Registration closed
                            </p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                {pastWebinars.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goToPreviousWebinar}
                      className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all z-10"
                      aria-label="Previous webinar"
                    >
                      <ChevronLeft className="w-6 h-6 text-black" />
                    </button>
                    <button
                      type="button"
                      onClick={goToNextWebinar}
                      className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all z-10"
                      aria-label="Next webinar"
                    >
                      <ChevronRight className="w-6 h-6 text-black" />
                    </button>
                  </>
                )}
              </div>

              {pastWebinars.length > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  {pastWebinars.map((pastWebinar, index) => (
                    <button
                      key={pastWebinar.title}
                      type="button"
                      onClick={() => setCurrentWebinarIndex(index)}
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        index === currentWebinarIndex
                          ? "bg-blue-950"
                          : "bg-gray-400 hover:bg-gray-500"
                      }`}
                      aria-label={`Show webinar ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* LinkedIn Feed */}
          {/* <LinkedInFeed companyId="amasandrhodlaw" />           */}
          {/* Twitter Feed */}
          {/* <TwitterFeed username="amasandrhodlaw" /> */}
        </main>
      </div>
    </Layout>
  );
}
