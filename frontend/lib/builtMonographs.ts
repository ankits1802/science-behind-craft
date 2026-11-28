export function builtMonographFolder(slug: string): string {
  return slug.toLowerCase();
}

export function hasBuiltMonograph(slug: string, built: string = process.env.NEXT_PUBLIC_BUILT_MONOGRAPHS ?? ""): boolean {
  return built.split(",").includes(builtMonographFolder(slug));
}
