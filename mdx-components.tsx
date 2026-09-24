import type { MDXComponents } from "mdx/types";
import { QA, Callout, Takeaways } from "@/components/mdx";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    QA,
    Callout,
    Takeaways,
  };
}
