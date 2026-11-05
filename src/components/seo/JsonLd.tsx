type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[] | null | undefined;
};

/** Server-safe JSON-LD script tag. Skips render when data is empty. */
export function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
