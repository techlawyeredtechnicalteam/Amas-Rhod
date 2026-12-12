import { PortableText } from "@portabletext/react";

// Renders a publication's text: section headings, superscript footnote
// numbers and the numbered Notes list at the end.
const components = {
  block: {
    h2: ({ children }) => (
      <h2 className="text-3xl font-garamond font-bold text-blue-950 mt-12 mb-4">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl font-garamond font-semibold text-blue-950 mt-8 mb-3">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-xl font-garamond font-semibold text-gray-900 mt-6 mb-2">{children}</h4>
    ),
    normal: ({ children }) => (
      <p className="my-4 text-gray-700 leading-relaxed text-justify">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="my-4 list-disc pl-6 text-gray-700">{children}</ul>,
    number: ({ children }) => (
      <ol className="my-4 list-decimal pl-6 text-sm text-gray-600 break-words">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="my-1 leading-relaxed">{children}</li>,
    number: ({ children }) => <li className="my-1.5 leading-relaxed">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    sup: ({ children }) => <sup className="text-xs ml-px">{children}</sup>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        className="text-blue-700 underline break-all"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
  },
};

export default function ArticleBody({ value }) {
  return <PortableText value={value} components={components} />;
}
