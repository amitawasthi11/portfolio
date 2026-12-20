import {fields} from "./shared"; export {sections} from "./shared";
import { cache } from "react";
import { createClient } from "@sanity/client";
import type { Photo } from "./ui";
import type { PortableTextBlock } from "@portabletext/react";
export type Entry = {
  title: string;
  slug: string;
  section: string;
  summary: string;
  cover?: Photo;
  photos?: Photo[];
  tags?: string[];
  body?: PortableTextBlock[];
  sample?: boolean;
  date?: string;
  category?: string;
  period?: string;
  github?: string;
  demo?: string;
  map?: string;
};
type Data = {
  entries: Entry[];
  profile: Entry & {
    name: string;
    role: string;
    caption?: string;
    email?: string;
    resume?: string;
    socials?: { url: string; label: string }[];
  };
  extra: Entry[];
};
function photo(id: string, alt: string, w = 1200, h = 900) {
  return {
    url:
      "https://images.unsplash.com/photo-" +
      id +
      "?w=" +
      w +
      "&h=" +
      h +
      "&fit=crop&q=85",
    alt,
    w,
    h,
  };
}
const peak = photo(
  "1464822759023-fed622ff2c3b",
  "Sunlit mountain peak",
  900,
  850,
);
const lake = photo(
  "1470770841072-f978cf4d019e",
  "A cabin beside an alpine lake",
);
const road = photo("1473448912268-2022ce9509d8", "Forest canopy", 800, 1100);
function sample(
  section: string,
  slug: string,
  title: string,
  summary: string,
  cover?: Photo,
): Entry {
  return { section, slug, title, summary, cover, sample: true };
}
const demo: Data = {
  extra: [],
  profile: {
    ...sample(
      "",
      "",
      "",
      "I’m a software engineer drawn to data, thoughtful interfaces, and the stories tucked between trips.",
      peak,
    ),
    name: "Alex Morgan",
    role: "Software engineer",
    caption: "A moment in the Alps · Sample",
    tags: ["Python", "Data analysis", "PCA", "Random Matrix Theory"],
    resume: "/sample-resume.txt",
    socials: [
      { label: "GitHub", url: "https://github.com/" },
      { label: "LinkedIn", url: "https://www.linkedin.com/" },
    ],
  },
  entries: [
    {
      section: "projects",
      slug: "alphamatrix",
      title: "AlphaMatrix",
      summary:
        "A Python project exploring stock correlations through PCA and Random Matrix Theory.",
      cover: {
        url: "/matrix.svg",
        w: 960,
        h: 600,
        alt: "Concept illustration of a matrix, not project output",
      },
      tags: ["Python", "Data analysis"],
      body: [
        "The question",
        "When many stocks move together, how much structure is shared across the market?",
        "Two ways to read a matrix",
        "Principal component analysis identifies directions that explain the most variation in a set of returns. Random Matrix Theory offers a reference for how much apparent structure could arise in random data.",
        "The graphic is illustrative. No empirical results or software screenshots are shown.",
      ].map((text, i) => ({
        _type: "block",
        _key: String(i),
        style: i === 0 || i === 2 ? "h2" : "normal",
        children: [{ _type: "span", text }],
      })),
    },
    sample(
      "projects",
      "atlas",
      "Field Atlas",
      "A sample concept for a photo journal organized by place.",
      lake,
    ),
    sample(
      "career",
      "study",
      "Independent study",
      "Sample education entry for a course in applied statistics.",
    ),
    sample(
      "articles",
      "components",
      "Reading a principal component",
      "A principal component is a weighted combination of variables. Look at the weights first. Do they point in the same direction, or split the variables into groups?",
    ),
    sample(
      "travel",
      "lake",
      "A morning by the lake",
      "Before the boats left, the far shore had a second shoreline in the water.",
      lake,
    ),
    {
      ...sample(
        "photography",
        "quiet",
        "Quiet places",
        "A study in greens and blues. Sample images from Unsplash.",
        road,
      ),
      photos: [road, lake, peak],
    },
    sample(
      "thoughts",
      "space",
      "Leaving space",
      "A margin gives the reader a place to pause. I want the same thing in a calendar.",
    ),
    sample(
      "sports",
      "walk",
      "The long loop",
      "A sample walking journal. Take the wooded path out and follow the river home.",
    ),
  ],
};
export const load = cache(async (): Promise<Data> => {
  const projectId = process.env.SANITY_PROJECT_ID;
  if (!projectId) return demo;
  const client = createClient({
    projectId,
    dataset: process.env.SANITY_DATASET || "production",
    token: process.env.SANITY_READ_TOKEN,
    useCdn: false,
    apiVersion: "2025-02-19",
    perspective: "published",
  });
  const data = await client.fetch<Data>(
    '{"profile":*[_type=="profile"]|order(_updatedAt desc)[0]{' +
      fields +
      '},"entries":*[_type=="entry"]|order(priority desc,date desc,_createdAt desc){' +
      fields +
      '},"extra":*[_type=="section"]{' +
      fields +
      "}}",
    {},

  );
  return {
    ...data,
    profile: data.profile || {
      name: "Portfolio",
      role: "",
      summary: "Profile coming soon.",
      title: "",
      slug: "",
      section: "",
    },
  };
});


