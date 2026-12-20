import { PortableText, toPlainText } from "@portabletext/react";
import type { Entry } from "./data";
export function Story({ entry: e }: { entry: Entry }) {
  const words = (e.summary + " " + toPlainText(e.body || []))
    .trim()
    .split(/\s+/).length;
  return (
    <div className="story">
      <small>
        {[
          e.sample ? "Sample" : null,
          e.date,
          e.category,
          ...(e.tags || []),
          Math.ceil(words / 210) + " min read",
        ]
          .filter(Boolean)
          .join(" · ")}
      </small>
      <p>{e.summary}</p>
      {e.cover?.url && <img src={e.cover.url} alt={e.cover.alt} />}
      <PortableText
        value={e.body || []}
        components={{
          types: {
            image: ({ value }) => <img src={value.url} alt={value.alt} />,
            snippet: ({ value }) => (
              <pre>
                <code>{value.code}</code>
              </pre>
            ),
          },
        }}
      />
      {[
        [e.github, "GitHub"],
        [e.demo, "Live demo"],
        [e.map, "Open map"],
      ].map(
        ([url, label]) =>
          url && (
            <a key={label} href={url}>
              {label} ↗{" "}
            </a>
          ),
      )}
    </div>
  );
}
