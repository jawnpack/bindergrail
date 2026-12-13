// Renders schema.org structured data. Pass a single object or an array; each
// item gets its own tag, because some browser extensions and Safari features
// read "@context" off the top level and throw on a bare array.
export default function JsonLd({ data }: { data: object | object[] }) {
  return (Array.isArray(data) ? data : [data]).map((item, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
    />
  ));
}
