export function buildPageMetadata({ title, description, path }) {
  const siteUrl = process.env.SITE_URL;

  return {
    title: `${title} | Thinkly Tutor`,
    description,
    ...(siteUrl && {
      alternates: { canonical: new URL(path, siteUrl).href },
    }),
  };
}
