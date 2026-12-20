const APP = "RuneScape Banner Studio";

export function pageTitle(page?: string) {
  return page ? `${page} · ${APP}` : APP;
}

/** Title and description for a page, including the social cards. */
export function pageMeta(page: string, description: string) {
  const title = pageTitle(page);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  };
}
