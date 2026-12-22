import type { ReactNode } from "react";

/**
 * Marks a non-Turkish word (Huginn, Junior, load balancer...). The page is lang="tr",
 * so uppercase text turns i into İ; inside lang="en" it stays I: HUGINN, not HUGİNN.
 */
export function En({ children }: { children: ReactNode }) {
  return <span lang="en">{children}</span>;
}
