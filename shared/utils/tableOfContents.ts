import { HeadingPrefixHelper } from "../editor/extensions/HeadingPrefix";
import { HeadingPrefixStyle } from "../types";
import type { Heading } from "./ProsemirrorHelper";

/**
 * Returns the headings to list in the document table of contents, in document
 * order.
 */
export function tableOfContentsHeadings(headings: Heading[]): Heading[] {
  return headings;
}

/**
 * Prefix labels for table of contents entries, aligned with heading numbering
 * in the document. Headings inside tables carry no number.
 */
export function tableOfContentsPrefixLabels(
  headings: Heading[],
  style: HeadingPrefixStyle,
  options?: { indented?: boolean }
): string[] | undefined {
  if (style === HeadingPrefixStyle.None) {
    return undefined;
  }

  const labels = HeadingPrefixHelper.labels(
    headings
      .filter((heading) => !heading.inTable)
      .map((heading) => heading.level),
    style,
    options
  );

  let labelIndex = 0;
  return headings.map((heading) =>
    heading.inTable ? undefined : labels[labelIndex++]
  );
}