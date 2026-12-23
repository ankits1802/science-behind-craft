"use client";

import { ExhibitWaiting } from "@/components/exhibit/ExhibitWaiting";

export default function ExhibitNotFound() {
  return <ExhibitWaiting retry={() => window.location.reload()} />;
}
