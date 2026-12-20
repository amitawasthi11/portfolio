import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, FileText, Mail } from "lucide-react";
import { notFound } from "next/navigation";
import { Header, Gallery, Reveal } from "../ui";
import { load, Entry, sections } from "../data";
import { Story } from "../story";

type Props = { params: Promise<{ path?: string[] }> };
async function resolve({ params }: Props) {
  const { path = [] } = await params;
  const [key, slug] = path;
  const { profile: p, entries, extra } = await load();
  const links = [...sections, ...extra.map((x) => [x.slug, x.title])];
  const items = entries.filter((e) => e.section === key);
  const item = items.find((e) => e.slug === slug);
  const title =
    item?.title ||
    links.find((x) => x[0] === key)?.[1] ||
    (key === "contact" ? "Contact" : "");
  if (path.length > 2 || (key && !title) || (slug && !item)) notFound();
  return { key, item, title, p, links, items, entries };
}
export async function generateMetadata(props: Props) {
  const { title, p, item } = await resolve(props);
  return {
    title: [title, p.name].filter(Boolean).join(" — "),
    description: item?.summary || p.summary,
    openGraph: { images: item?.cover ? [item.cover.url] : [] },
  };
}
function Cards({ items }: { items: Entry[] }) {
  if (!items.length) return <p>Nothing published here yet.</p>;
  return (
    <div className="grid sm:grid-cols-2 gap-x-7 gap-y-12">
      {items.map((e) => (
        <Link key={e.slug} href={"/" + e.section + "/" + e.slug}>
          {e.cover && (
            <div className="cover">
              <Image
                fill
                sizes="(max-width:640px) 100vw,550px"
                src={e.cover.url}
                alt={e.cover.alt}
              />
            </div>
          )}
          <h3>
            {e.title}
            <ArrowUpRight />
          </h3>
          <small>
            {[e.sample ? "Sample" : null, e.category, e.date, ...(e.tags || [])]
              .filter(Boolean)
              .join(" · ")}
          </small>
          <p>{e.summary}</p>
        </Link>
      ))}
    </div>
  );
}
function Timeline({ items }: { items: Entry[] }) {
  return (
    <>
      {items.map((e) => (
        <Link className="row" href={"/career/" + e.slug} key={e.slug}>
          <small>{e.period || e.date}</small>
          <div>
            <h3>{e.title}</h3>
            <p>{e.summary}</p>
          </div>
          <ArrowUpRight />
        </Link>
      ))}
      {!items.length && <p>No milestones published yet.</p>}
    </>
  );
}
export default async function Page(props: Props) {
  const { key, item, title, p, links, items, entries } = await resolve(props);
  const social = (
    <div className="flex flex-wrap items-center gap-5 my-7">
      {p.resume && (
        <a href={p.resume} className="resume">
          <FileText size={17} /> Résumé <ArrowUpRight size={15} />
        </a>
      )}
      {p.socials?.map((s) => (
        <a key={s.url} href={s.url}>
          {s.label} ↗
        </a>
      ))}
      {p.email && (
        <a aria-label="Email" href={"mailto:" + p.email}>
          <Mail size={21} />
        </a>
      )}
    </div>
  );
  function block(id: string, label: string) {
    const list = entries.filter((e) =>
      id === "travel"
        ? ["travel", "sports", "photography", "thoughts"].includes(e.section)
        : e.section === id,
    );
    return (
      <section>
        <div className="heading">
          <h2>{label}</h2>
          <Link href={"/" + id}>
            View {id === "travel" ? "journals" : "all " + id}{" "}
            <ArrowRight size={17} />
          </Link>
        </div>
        {id === "career" ? (
          <Timeline items={list.slice(0, 3)} />
        ) : (
          <Cards items={list.slice(0, 2)} />
        )}
      </section>
    );
  }
  return (
    <>
      <Header name={p.name} links={links} />
      <Reveal>
        {!key ? (
          <>
            <div className="hero">
              <div>
                <small>
                  <i /> {p.role}
                  {p.sample ? " · Sample profile" : ""}
                </small>
                <h1>
                  Hi, I’m <em>{p.name.split(" ")[0]}.</em>
                </h1>
                <p>{p.summary}</p>
                {social}
              </div>
              {p.cover && (
                <figure>
                  <Image
                    priority
                    src={p.cover.url}
                    alt={p.cover.alt}
                    width={640}
                    height={600}
                  />
                  <figcaption>{p.caption}</figcaption>
                </figure>
              )}
            </div>
            {block("projects", "Featured projects")}
            {block("career", "Career & education")}
            {!!p.tags?.length && (
              <section>
                <h2>Technical skills</h2>
                <div className="flex flex-wrap gap-3 mt-6">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </section>
            )}
            {block("articles", "Latest articles")}
            {block("travel", "Beyond the screen")}
          </>
        ) : (
          <article>
            {item && (
              <Link href={"/" + key}>
                ← {links.find((x) => x[0] === key)?.[1]}
              </Link>
            )}
            <h1>{title}</h1>
            {item ? (
              <>
                <Story entry={item} />
                <Gallery photos={item.photos || []} />
              </>
            ) : key === "about" ? (
              <>
                <Story entry={{ ...p, title: p.name }} />
                {social}
              </>
            ) : key === "contact" ? (
              <>
                <p>
                  {p.email ? (
                    <a href={"mailto:" + p.email}>{p.email}</a>
                  ) : (
                    "Contact details have not been published yet."
                  )}
                </p>
                {social}
              </>
            ) : key === "career" ? (
              <Timeline items={items} />
            ) : (
              <>
                {key === "photography" && (
                  <Gallery photos={items.flatMap((e) => e.photos || [])} />
                )}
                <Cards items={items} />
              </>
            )}
          </article>
        )}
      </Reveal>
      <footer className="flex justify-between">
        © {p.name}
        <Link href="/contact">Get in touch ↗</Link>
      </footer>
    </>
  );
}
export const dynamic = "force-dynamic";
