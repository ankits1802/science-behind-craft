"use client";

import { useEffect } from "react";

import { leavingAddress } from "@/lib/scansLeaving";

export function LeaveAsDocument() {
  useEffect(() => {
    const leave = (event: MouseEvent) => {
      const address = leavingAddress(event, window.location);
      if (!address) return;
      event.preventDefault();
      window.location.assign(address);
    };
    document.addEventListener("click", leave, true);
    return () => document.removeEventListener("click", leave, true);
  }, []);
  return null;
}
