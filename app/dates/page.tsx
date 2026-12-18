import SourceLine from "../components/SourceLine";
import { SOURCES } from "../sources";
import DatePicker from "./DatePicker";

export default function DatesPage() {
  return (
    <>
      <h1>Your dates</h1>
      <p>
        Pick the month your financial year ends. The site shows your first IFRS 18 year and the
        comparative year you will need to restate.
      </p>

      <DatePicker />

      <h2>The rules behind these dates</h2>
      <ul>
        <li>
          IFRS 18 is effective for annual reporting periods beginning on or after 1 January 2027.
          <SourceLine source={SOURCES.standardPage} />
        </li>
        <li>
          It is applied retrospectively: comparative information for the prior year is restated
          in accordance with IAS 8. The new requirements also apply to interim financial
          statements in the first year.
          <SourceLine source={SOURCES.projectSummary} detail="page 15" />
        </li>
      </ul>

      <p className="note">
        Assumptions: 12-month financial years starting on the 1st of a month, and no early
        application. If you choose to apply IFRS 18 early, or have a short or long period, your
        dates will differ. Check local adoption with SECP and ICAP.
      </p>
    </>
  );
}
