import { doc, heading, schema, table, tr } from "../test/editor";
import { ProsemirrorHelper } from "./ProsemirrorHelper";
import { HeadingPrefixStyle } from "../types";
import {
  tableOfContentsHeadings,
  tableOfContentsPrefixLabels,
} from "./tableOfContents";

describe("tableOfContentsHeadings", () => {
  it("lists top-level, notice, and table cell headings in document order", () => {
    const document = doc([
      heading("Top", 1),
      schema.nodes.container_notice.create(
        { style: "info" },
        heading("Notice heading", 2)
      ),
      table([
        tr([schema.nodes.td.create(null, heading("Cell heading", 2))]),
      ]),
      heading("After", 2),
    ]);

    const headings = ProsemirrorHelper.getHeadings(document);

    expect(tableOfContentsHeadings(headings).map((heading) => heading.title)).toEqual(
      ["Top", "Notice heading", "Cell heading", "After"]
    );
  });

  it("does not number headings inside tables in prefix labels", () => {
    const headings = ProsemirrorHelper.getHeadings(
      doc([
        heading("One", 1),
        table([tr([schema.nodes.td.create(null, heading("Cell", 2))])]),
        heading("Two", 2),
      ])
    );

    expect(tableOfContentsPrefixLabels(headings, HeadingPrefixStyle.Numeric)).toEqual(
      ["1.", undefined, "1.1"]
    );
  });
});