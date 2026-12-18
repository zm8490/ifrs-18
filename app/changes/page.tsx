import SourceLine from "../components/SourceLine";
import { SOURCES } from "../sources";

// The five main changes. Each has a title, two or three plain sentences,
// and the IFRS Foundation page it comes from. Edit the wording here.
const CHANGES = [
  {
    title: "1. Five categories and two new subtotals in profit or loss",
    text: [
      "Income and expenses are classified into five categories: operating, investing, financing, income taxes and discontinued operations.",
      "Two new subtotals must be presented: operating profit, and profit before financing and income taxes.",
      "Operating is the default category, and companies such as banks and insurers apply the categories differently.",
    ],
    detail: "pages 5 to 8",
  },
  {
    title: "2. Management-defined performance measures (MPMs)",
    text: [
      "MPMs are subtotals of income and expenses, such as adjusted profit, that a company uses in public communications outside the financial statements to show management's view of performance.",
      "They must be explained in a single note, including a reconciliation to the most directly comparable IFRS subtotal, with the tax and non-controlling interest effect of each item.",
    ],
    detail: "pages 9 to 11",
  },
  {
    title: "3. Stronger rules on grouping information",
    text: [
      "Items that share characteristics are aggregated, and items with different characteristics are disaggregated.",
      "Information must not be grouped in a way that obscures material information, and items labelled 'other' need further explanation.",
    ],
    detail: "pages 4 and 13",
  },
  {
    title: "4. Presenting operating expenses",
    text: [
      "Operating expenses are presented by nature (such as salaries or raw materials), by function (such as cost of sales), or a mix, whichever gives the most useful summary.",
      "Companies presenting by function must disclose in the notes the depreciation, amortisation, employee benefits, impairment losses and inventory write-downs included in each line item.",
    ],
    detail: "page 13",
  },
  {
    title: "5. Limited changes to the statement of cash flows",
    text: [
      "Under the indirect method, operating cash flows now start from the operating profit subtotal.",
      "For most companies, interest and dividends paid are generally financing cash flows, and interest and dividends received are generally investing cash flows.",
    ],
    detail: "page 14",
  },
];

export default function ChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p>The five main changes when moving from IAS 1 to IFRS 18, in plain words.</p>

      {CHANGES.map((change) => (
        <div className="card" key={change.title}>
          <h2>{change.title}</h2>
          <p>{change.text.join(" ")}</p>
          <SourceLine source={SOURCES.projectSummary} detail={change.detail} />
        </div>
      ))}

      <p className="note">
        A one-page overview is also available: <a href={SOURCES.onePage.url} target="_blank" rel="noopener noreferrer">{SOURCES.onePage.name}</a>.
      </p>
    </>
  );
}
