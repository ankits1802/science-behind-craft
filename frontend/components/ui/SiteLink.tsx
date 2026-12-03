import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { opensAsDocument } from "@/lib/builtMonographs";

export type SiteLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

export function SiteLink({ href, ...anchor }: SiteLinkProps) {
  if (opensAsDocument(href)) return <a href={href} {...anchor} />;
  return <Link href={href} {...anchor} />;
}
