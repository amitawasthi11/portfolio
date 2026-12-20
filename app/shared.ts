export const sections = [
  ["about", "About"],
  ["projects", "Projects"],
  ["career", "Career"],
  ["articles", "Articles"],
  ["travel", "Travel journals"],
  ["sports", "Sports & hobbies"],
  ["photography", "Photography"],
  ["thoughts", "Personal thoughts"],
];
const image =
  '{alt,"url":asset->url,"w":asset->metadata.dimensions.width,"h":asset->metadata.dimensions.height}';
export const fields =
  '...,"slug":slug.current,"section":coalesce(custom->slug.current,section),"cover":cover' +
  image +
  ',"photos":photos[]' +
  image +
  ',"resume":resume.asset->url,"body":body[]{...,_type=="image"=>' +
  image +
  "}";

