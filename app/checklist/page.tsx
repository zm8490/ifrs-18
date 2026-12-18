import Link from "next/link";
import Checklist from "./Checklist";

export default function ChecklistPage() {
  return (
    <>
      <h1>Transition checklist</h1>
      <p>
        Tick each task as your team completes it. Ticks are saved only in this browser on this
        device. Nothing is sent anywhere, so a colleague will not see your ticks.
      </p>

      <Checklist />

      <p className="note">
        These are suggested tasks drawn from the changes described on the{" "}
        <Link href="/changes">What changes</Link> page. They are not a list issued by the IFRS
        Foundation.
      </p>
    </>
  );
}
