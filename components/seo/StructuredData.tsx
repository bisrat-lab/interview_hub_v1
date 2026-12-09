import React from "react";
import { serializeJsonLd } from "@/lib/seo/jsonLd";

interface StructuredDataProps {
  data: object | object[];
}

/**
 * Component to inject JSON-LD structured data into the page
 * Supports both single schema objects and arrays of schemas
 */
export default function StructuredData({ data }: StructuredDataProps) {
  const schemas = Array.isArray(data) ? data : [data];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            // Escapes <, > and & so text such as "</script>" cannot end the tag.
            __html: serializeJsonLd(schema),
          }}
        />
      ))}
    </>
  );
}
