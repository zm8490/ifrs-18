"use client"; // needed because ticks are saved in this browser

import { useSyncExternalStore } from "react";

// The eight transition tasks. Edit the wording here.
// "id" is used to remember the tick; change it only if you want old ticks forgotten.
const TASKS = [
  { id: "dates", text: "Confirm our first IFRS 18 year and the comparative year to restate (see Your dates)." },
  { id: "categories", text: "Map every profit or loss line item to one of the five categories: operating, investing, financing, income taxes, discontinued operations." },
  { id: "subtotals", text: "Draft the new profit or loss layout with operating profit and profit before financing and income taxes." },
  { id: "mpms", text: "List the performance measures (e.g. adjusted profit, EBITDA) we use in press releases, investor presentations and management commentary, and decide which are MPMs." },
  { id: "mpm-note", text: "Prepare the MPM note, including reconciliations with tax and non-controlling interest effects." },
  { id: "grouping", text: "Review how items are grouped in the statements and notes, including anything labelled 'other'." },
  { id: "expenses", text: "Decide how to present operating expenses (nature, function or mix) and, if by function, collect the nature disclosures (depreciation, amortisation, employee benefits, impairments, inventory write-downs)." },
  { id: "cash-flows", text: "Update the statement of cash flows: start from operating profit and reclassify interest and dividends." },
];

// ---- Saving ticks in this browser only (nothing is sent anywhere) ----
// The ticked task ids are stored in the browser's "localStorage" under this name.
const STORAGE_KEY = "ifrs18-checklist-ticks";
const CHANGE_EVENT = "ifrs18-checklist-changed";

function readTicks(): string {
  return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
}

function saveTicks(ids: string[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event(CHANGE_EVENT)); // tells the page to redraw
}

// Lets React redraw when the saved ticks change.
function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange); // another tab changed the ticks
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export default function Checklist() {
  // While the page is being prepared on the server there is no browser storage,
  // so it starts with nothing ticked ("[]") and fills in once it opens in the browser.
  const saved = useSyncExternalStore(subscribe, readTicks, () => "[]");
  const ticked: string[] = JSON.parse(saved);
  const completed = TASKS.filter((task) => ticked.includes(task.id)).length;

  function toggle(id: string) {
    if (ticked.includes(id)) {
      saveTicks(ticked.filter((t) => t !== id));
    } else {
      saveTicks([...ticked, id]);
    }
  }

  return (
    <>
      <p className="count" aria-live="polite">
        {completed} of {TASKS.length} completed
      </p>

      <ul className="checklist">
        {TASKS.map((task) => {
          const isDone = ticked.includes(task.id);
          return (
            <li className="card" key={task.id}>
              <label>
                <input type="checkbox" checked={isDone} onChange={() => toggle(task.id)} />
                <span className={isDone ? "done-text" : undefined}>{task.text}</span>
              </label>
            </li>
          );
        })}
      </ul>

      <button type="button" onClick={() => saveTicks([])}>
        Clear all ticks
      </button>
    </>
  );
}
