import { subjectHrefs } from "@/lib/site-data";
import { classPath } from "@/lib/learning/catalog";
import { classCatalog } from "@/lib/learning/class-directory";
import { regionLinks } from "@/lib/regions/catalog";

export default function sitemap() {
  const siteUrl = process.env.SITE_URL;
  if (!siteUrl) return [];

  const classUrls = classCatalog.flatMap((entry) => [
    classPath(entry),
    ...entry.subjectGroups.flatMap(({ subjects }) =>
      subjects.map(({ slug }) => classPath(entry, slug)),
    ),
  ]);
  const paths = [
    "/",
    "/contact",
    "/tutors",
    "/how-it-works",
    "/blog",
    "/classes",
    "/subjects",
    "/regions",
    ...regionLinks.map(({ href }) => href),
    ...Object.values(subjectHrefs),
    ...classUrls,
  ];

  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
