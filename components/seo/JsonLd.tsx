interface WebsiteJsonLdProps {
  name: string;
  url: string;
  description: string;
}

export function WebsiteJsonLd({ name, url, description }: WebsiteJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url,
    description,
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${url}/search?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

interface ArticleJsonLdProps {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
  image?: string;
}

export function ArticleJsonLd({ title, description, url, datePublished, dateModified, authorName, image }: ArticleJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    datePublished,
    dateModified: dateModified || datePublished,
    author: { "@type": "Person", name: authorName || "DesiKitchen Team" },
    publisher: { "@type": "Organization", name: "DesiKitchen", url },
    ...(image && { image }),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

interface ProductJsonLdProps {
  name: string;
  description: string;
  image?: string;
  rating: number;
  reviewCount?: number;
  price: number;
  asin: string;
}

export function ProductJsonLd({ name, description, image, rating, reviewCount, price, asin }: ProductJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    ...(image && { image }),
    offers: {
      "@type": "Offer",
      price: price.toString(),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `https://www.amazon.in/dp/${asin}`,
      seller: { "@type": "Organization", name: "Amazon.in" },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: rating.toString(),
      bestRating: "5",
      worstRating: "1",
      reviewCount: (reviewCount || 1).toString(),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

interface FAQJsonLdProps {
  faqs: { question: string; answer: string }[];
}

export function FAQJsonLd({ faqs }: FAQJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
