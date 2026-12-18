import type { Source } from "../sources";

// Small grey "Source: ..." line shown under each fact.
// "detail" is optional, e.g. "page 15" of a PDF.
export default function SourceLine({ source, detail }: { source: Source; detail?: string }) {
  return (
    <p className="source">
      Source:{" "}
      <a href={source.url} target="_blank" rel="noopener noreferrer">
        {source.name}
      </a>
      {detail ? `, ${detail}` : ""}
    </p>
  );
}
