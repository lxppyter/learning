import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import Link from "next/link";

// Links inside the site go through next/link; outside links stay plain <a>.
function MdxLink({ href = "", ...rest }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  return <a href={href} {...rest} />;
}

// Everything here can be used in any .mdx page without an import.
const components: MDXComponents = {
  a: MdxLink,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
