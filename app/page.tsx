import SourceLine from "./components/SourceLine";
import { SOURCES } from "./sources";

// The four key facts on the Home page. Edit the wording here.
const FACTS = [
  {
    label: "When issued",
    value: "9 April 2024",
    text: "Issued by the International Accounting Standards Board (IASB).",
    source: SOURCES.supportingMaterial,
    detail: undefined,
  },
  {
    label: "Effective date",
    value: "Annual periods beginning on or after 1 January 2027",
    text: "Earlier application is permitted.",
    source: SOURCES.standardPage,
    detail: undefined,
  },
  {
    label: "What it replaces",
    value: "IAS 1 Presentation of Financial Statements",
    text: "Requirements in IAS 1 that are unchanged have been transferred to IFRS 18 and other Standards (IAS 8 and IFRS 7).",
    source: SOURCES.projectSummary,
    detail: "pages 2 and 14",
  },
  {
    label: "How it is applied",
    value: "Retrospectively",
    text: "Comparative information for the prior year is restated in accordance with IAS 8, and the new requirements also apply to interim financial statements in the first year of application.",
    source: SOURCES.projectSummary,
    detail: "page 15",
  },
];

export default function HomePage() {
  return (
    <>
      <h1>Moving from IAS 1 to IFRS 18</h1>

      <p>
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is the new IFRS
        Accounting Standard on how financial statements are presented. It aims to improve how
        companies communicate in their financial statements, with a focus on information about
        financial performance in the statement of profit or loss.
      </p>
      <p>
        It will affect all companies in all industries. It does not change how companies{" "}
        <strong>measure</strong> financial performance, but it does change how they{" "}
        <strong>present and disclose</strong> it.
      </p>
      <SourceLine source={SOURCES.projectSummary} detail="page 2 (At a glance)" />

      <h2>Four key facts</h2>
      <div className="grid">
        {FACTS.map((fact) => (
          <div className="card" key={fact.label}>
            <h3>{fact.label}</h3>
            <p className="fact-value">{fact.value}</p>
            <p>{fact.text}</p>
            <SourceLine source={fact.source} detail={fact.detail} />
          </div>
        ))}
      </div>

      <p className="note">
        For Pakistan: this site does not cover when IFRS 18 is adopted locally. Check the current
        SECP and ICAP notifications for your company.
      </p>
    </>
  );
}
