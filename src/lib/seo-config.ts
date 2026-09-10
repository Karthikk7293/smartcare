type Environment = Record<string, string | undefined>;

export function getSeoDeployment(env: Environment) {
  let url = "http://localhost:3000";
  let publicDomain = false;
  try {
    const parsed = new URL(env.SITE_URL || "");
    if (
      ["http:", "https:"].includes(parsed.protocol) &&
      !parsed.username &&
      !parsed.password
    ) {
      url = parsed.origin;
      const host = parsed.hostname.toLowerCase();
      publicDomain =
        parsed.protocol === "https:" &&
        parsed.pathname === "/" &&
        !parsed.search &&
        !parsed.hash &&
        !parsed.port &&
        host.includes(".") &&
        !/^[\d.]+$/.test(host) &&
        !host.includes(":") &&
        !/(^|\.)(localhost|local|internal|test|invalid|example)$/.test(host) &&
        !/(^|\.)example\.(com|net|org)$/.test(host);
    }
  } catch {
    /* Keep a predictable, non-indexable local preview. */
  }
  const previewDeployment = Boolean(
    (env.VERCEL_ENV && env.VERCEL_ENV !== "production") ||
    (env.CONTEXT && env.CONTEXT !== "production"),
  );
  return {
    url,
    publicDomain,
    previewDeployment,
    indexable:
      publicDomain && env.ALLOW_INDEXING === "true" && !previewDeployment,
  };
}
