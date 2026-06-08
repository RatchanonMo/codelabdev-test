import { products, brands } from "@/lib/mock-data";

export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TechHub",
    url: "https://techhub.example.com",
    logo: "https://techhub.example.com/logo.png",
    description: "ร้านค้าอุปกรณ์ไอทีที่เชื่อถือได้ สินค้าแท้ 100%",
    address: {
      "@type": "PostalAddress",
      addressCountry: "TH",
      addressLocality: "Bangkok",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+66-2-XXX-XXXX",
      contactType: "customer service",
    },
    sameAs: [
      "https://facebook.com/techhub",
      "https://instagram.com/techhub",
      "https://line.me/ti/p/@techhub",
    ],
  };

  const productSchema = products.slice(0, 3).map((product) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.image,
    description: `${product.brand} ${product.name} - สินค้าแท้ 100% รับประกันศูนย์ไทย`,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "THB",
      availability: product.stock > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `https://techhub.example.com/product/${product.id}`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
  }));

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "หน้าแรก",
        item: "https://techhub.example.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "สินค้าทั้งหมด",
        item: "https://techhub.example.com/products",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      {productSchema.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
