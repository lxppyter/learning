import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import Link from "next/link";
import { Baslik, Gezinti } from "@/components/lesson-head";
import { Senaryo, Zihin, NedenOnemli, Takas, Hesap, Tuzak, Ozet, Mulakat, KendiniSina, Derin } from "@/components/blocks";
import { En } from "@/components/en";
import { Diyagram } from "@/components/diyagram";

// Links inside the site go through next/link; outside links stay plain <a>.
function MdxLink({ href = "", ...rest }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  return <a href={href} {...rest} />;
}

// Everything here can be used in any .mdx page without an import.
const components: MDXComponents = {
  a: MdxLink,
  Baslik,
  Gezinti,
  Senaryo,
  Zihin,
  NedenOnemli,
  Takas,
  Hesap,
  Tuzak,
  Ozet,
  Mulakat,
  KendiniSina,
  Derin,
  En,
  Diyagram,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
