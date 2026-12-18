"use client"; // needed because this part reacts when the user picks a month

import { useState } from "react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// IFRS 18 applies to annual periods beginning on or after 1 January 2027.
const EFFECTIVE_YEAR = 2027;

// Turns a date into text like "30 June 2028".
function formatDate(date: Date): string {
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

// Works out the first IFRS 18 year and the comparative year.
// "endMonth" is 0 for January up to 11 for December.
//
// How it works, in words:
// - The year starts on the 1st of the month after the year-end month.
// - The first IFRS 18 year is the first such year starting on or after 1 January 2027.
//   December year-end: starts 1 January 2027, ends 31 December 2027.
//   Any other year-end (e.g. June): starts 1 July 2027, ends 30 June 2028.
// - The comparative year is the 12 months just before it.
function workOutYears(endMonth: number) {
  const startMonth = (endMonth + 1) % 12; // month after the year-end
  const firstStart = new Date(EFFECTIVE_YEAR, startMonth, 1);
  // "Day 0" of a month means the last day of the month before,
  // so this also handles 29 February 2028 (a leap year) correctly.
  const firstEnd = new Date(EFFECTIVE_YEAR + 1, startMonth, 0);
  const compStart = new Date(EFFECTIVE_YEAR - 1, startMonth, 1);
  const compEnd = new Date(EFFECTIVE_YEAR, startMonth, 0);
  return { firstStart, firstEnd, compStart, compEnd };
}

export default function DatePicker() {
  const [endMonth, setEndMonth] = useState(5); // 5 = June, a common year-end in Pakistan
  const years = workOutYears(endMonth);

  return (
    <>
      <div className="card">
        <label htmlFor="year-end">
          <strong>Our financial year ends in: </strong>
        </label>
        <select
          id="year-end"
          value={endMonth}
          onChange={(event) => setEndMonth(Number(event.target.value))}
        >
          {MONTHS.map((month, index) => (
            <option key={month} value={index}>
              {month}
            </option>
          ))}
        </select>
      </div>

      <div className="grid">
        <div className="card">
          <h2>First IFRS 18 year</h2>
          <p className="fact-value" data-testid="first-year">
            {formatDate(years.firstStart)} to {formatDate(years.firstEnd)}
          </p>
          <p>The first annual financial statements prepared under IFRS 18.</p>
        </div>
        <div className="card">
          <h2>Comparative year to restate</h2>
          <p className="fact-value" data-testid="comparative-year">
            {formatDate(years.compStart)} to {formatDate(years.compEnd)}
          </p>
          <p>Shown again in the first IFRS 18 statements, restated on the IFRS 18 basis.</p>
        </div>
      </div>
    </>
  );
}
