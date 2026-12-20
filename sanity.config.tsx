import {
  defineConfig,
  defineType,
  useClient,
  type Rule,
  type SanityDocument,
} from "sanity";
import { structureTool } from "sanity/structure";
import { useEffect, useState } from "react";
import { fields, sections } from "./app/shared";
import type { Entry } from "./app/data";
import { Story } from "./app/story";
function Preview({ document }: { document: { displayed: SanityDocument } }) {
  const client = useClient({ apiVersion: "2025-02-19" });
  const [entry, set] = useState<Entry>();
  useEffect(() => {
    let active = true;
    client
      .withConfig({ useCdn: false, perspective: "raw" })
      .fetch<Entry>("*[_id==$id][0]{" + fields + "}", {
        id: document.displayed._id,
      })
      .then((value) => {
        if (active) set(value);
      });
    return () => {
      active = false;
    };
  }, [client, document.displayed]);
  return (
    <div style={{ padding: 32, overflow: "auto", height: "100%" }}>
      <style>
        {".story img{max-width:100%}.story pre{white-space:pre-wrap}"}
      </style>
      {entry ? (
        <>
          <h1>{entry.title}</h1>
          <Story entry={entry} />
          {entry.photos?.map((p) => (
            <img
              key={p.url}
              style={{ maxWidth: "100%" }}
              src={p.url}
              alt={p.alt}
            />
          ))}
        </>
      ) : (
        "Waiting for saved draft…"
      )}
    </div>
  );
}
const required = (r: Rule) => r.required();
const field = (name: string, type = "string") => ({ name, type });
const must = (name: string, type = "string") => ({
  ...field(name, type),
  validation: required,
});
const picture = { type: "image", fields: [must("alt")], validation: required };
const shared = [
  must("summary", "text"),
  { name: "cover", type: "image", fields: picture.fields },
  {
    name: "tags",
    title: "Tags / technical stack",
    type: "array",
    of: [{ type: "string" }],
  },
  {
    name: "body",
    type: "array",
    of: [
      { type: "block" },
      picture,
      { name: "snippet", type: "object", fields: [must("code", "text")] },
    ],
  },
];
const identity = [
  must("title"),
  {
    ...field("slug", "slug"),
    options: { source: "title" },
    validation: (r: Rule) =>
      r
        .required()
        .custom(
          (v: any) =>
            !v?.current ||
            (/^[a-z0-9-]+$/.test(v.current) &&
              !["contact", ...sections.map((s) => s[0])].includes(v.current)) ||
            "Use a unique lowercase URL without reserved page names",
        ),
  },
];
const profile = defineType({
  name: "profile",
  type: "document",
  fields: [
    must("name"),
    must("role"),
    ...shared,
    field("caption"),
    field("email", "email"),
    field("resume", "file"),
    {
      name: "socials",
      type: "array",
      of: [{ type: "object", fields: [must("label"), must("url", "url")] }],
    },
  ],
});
const section = defineType({
  name: "section",
  type: "document",
  fields: identity,
});
const entry = defineType({
  name: "entry",
  type: "document",
  fields: [
    ...identity,
    {
      ...field("section"),
      options: {
        list: sections.slice(1).map(([value, title]) => ({ title, value })),
      },
      validation: (r: Rule) =>
        r.custom((v, c) =>
          v || c.document?.custom
            ? true
            : "Choose a built-in or custom section",
        ),
    },
    {
      name: "custom",
      title: "Custom section (overrides built-in)",
      type: "reference",
      to: [{ type: "section" }],
    },
    field("priority", "number"),
    field("category"),
    field("date", "date"),
    field("period"),
    ...shared,
    { name: "photos", type: "array", of: [picture] },
    ...["github", "demo", "map"].map((k) => field(k, "url")),
  ],
});
export default defineConfig({
  name: "home",
  title: "Personal desk",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  schema: { types: [profile, section, entry] },
  plugins: [
    structureTool({
      defaultDocumentNode: (S, { schemaType }) =>
        schemaType === "entry"
          ? S.document().views([
              S.view.form(),
              S.view.component(Preview).title("Content preview"),
            ])
          : S.document(),
    }),
  ],
});

