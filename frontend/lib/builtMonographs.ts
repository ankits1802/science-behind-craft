const CRAFT_ADDRESS = /^\/crafts\/([^/]+)\/?$/;
const SITE = "https://site.invalid";

export function builtMonographFolder(slug: string): string {
  return slug.toLowerCase();
}

export function builtMonographNames(built: string = process.env.NEXT_PUBLIC_BUILT_MONOGRAPHS ?? ""): string[] {
  return built.split(",").filter((name) => name !== "");
}

export function hasBuiltMonograph(slug: string, built: string = process.env.NEXT_PUBLIC_BUILT_MONOGRAPHS ?? ""): boolean {
  return built.split(",").includes(builtMonographFolder(slug));
}

export function opensAsDocument(href: string, built: string = process.env.NEXT_PUBLIC_BUILT_MONOGRAPHS ?? ""): boolean {
  if (!href.startsWith("/") || href.startsWith("//")) return false;
  const craft = CRAFT_ADDRESS.exec(new URL(href, SITE).pathname);
  return craft !== null && hasBuiltMonograph(decodeURIComponent(craft[1]), built);
}
