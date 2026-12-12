import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Layout from "../../components/Layout";
import { publications, getPublicationHref } from "../../src/data/publications";

export default function Publications() {
  return (
    <Layout>
      <Head>
        <title>Amas &amp; Rhod Law | Publications</title>
        <meta
          name="description"
          content="Publications by Amas & Rhod Law: scholarly articles and legal commentary on maritime, entertainment and Nigerian law."
        />
      </Head>

      <div className="bg-gray-50 min-h-screen py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <header className="text-center mb-14">
            <h1 className="text-4xl md:text-5xl font-bold font-garamond text-blue-950">
              Publications
            </h1>
            <p className="mt-5 text-lg text-gray-700 max-w-2xl mx-auto">
              Scholarly articles and legal commentary authored by our attorneys.
            </p>
          </header>

          <div className="space-y-8">
            {publications.map((publication) => {
              const href = getPublicationHref(publication);
              return (
                <article
                  key={publication.slug}
                  className="bg-white rounded-lg shadow-md overflow-hidden md:flex"
                >
                  <Link
                    href={href}
                    className="relative block md:w-64 shrink-0 aspect-[16/10] md:aspect-auto bg-gray-100"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <Image
                      src={publication.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 256px"
                    />
                  </Link>
                  <div className="p-6 md:p-8 flex flex-col gap-4">
                    <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">
                      {publication.practiceArea}
                    </p>
                    <h2 className="text-2xl font-garamond font-bold text-blue-950 leading-snug">
                      <Link href={href} className="hover:underline">
                        {publication.title}
                      </Link>
                    </h2>
                    <p className="text-gray-700 leading-relaxed">{publication.summary}</p>
                    <div className="flex flex-wrap gap-3 mt-auto">
                      <Link
                        href={href}
                        className="inline-flex items-center rounded-md bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-900"
                      >
                        Read publication
                      </Link>
                      {publication.document && (
                        <a
                          href={publication.document}
                          download
                          className="inline-flex items-center rounded-md border border-blue-950 px-5 py-2.5 text-sm font-semibold text-blue-950 hover:bg-blue-50"
                        >
                          Download Word document
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}
