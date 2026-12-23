"use client";

import { ExhibitWaiting } from "@/components/exhibit/ExhibitWaiting";

export default function ExhibitError({ reset }: { reset: () => void }) {
  return <ExhibitWaiting retry={reset} />;
}
