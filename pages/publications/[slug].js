import Head from "next/head";
import Link from "next/link";
import Layout from "../../components/Layout";
import ArticleBody from "../../components/ArticleBody";
import { publications } from "../../src/data/publications";

const withText = publications.filter((publication) => publication.document);

export async function getStaticPaths() {
  return {
    paths: withText.map((publication) => ({ params: { slug: publication.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const publication = withText.find((item) => item.slug === params.slug);
  const { body } = (await import(`../../src/data/publications/${params.slug}.json`)).default;
  return { props: { publication, body } };
}

export default function PublicationPage({ publication, body }) {
  return (
    <Layout>
      <Head>
        <title>{`${publication.title} | Amas & Rhod Law`}</title>
        <meta name="description" content={publication.summary} />
      </Head>

      <article className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/publications" className="text-sm font-semibold text-blue-800 hover:underline">
          ← All publications
        </Link>

        <header className="mt-6 mb-8 border-b border-gray-200 pb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">
            {publication.practiceArea}
          </p>
          <h1 className="mt-3 text-3xl md:text-4xl font-garamond font-bold text-blue-950 leading-tight">
            {publication.title}
          </h1>
          <a
            href={publication.document}
            download
            className="mt-6 inline-flex items-center rounded-md border border-blue-950 px-5 py-2.5 text-sm font-semibold text-blue-950 hover:bg-blue-50"
          >
            Download Word document
          </a>
        </header>

        <ArticleBody value={body} />
      </article>
    </Layout>
  );
}
