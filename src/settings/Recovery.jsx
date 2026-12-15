import { plans, setRetryWindow } from "../billing.js";

/** Settings → Recovery: a retry window for each plan. */
export function Recovery() {
  return (
    <section>
      <h2>Recovery</h2>
      {plans.map((p) => (
        <label key={p.id}>
          {p.name}: retry failed payments for
          <input type="number" min={1} max={30} defaultValue={p.retryWindowDays} onChange={(e) => setRetryWindow(p.id, Number(e.target.value))} />
          days
        </label>
      ))}
    </section>
  );
}
