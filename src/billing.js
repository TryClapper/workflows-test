// Billing settings for a plan.
export const plans = [
  { id: "starter", name: "Starter", retries: 3, retryWindowDays: 7 },
  { id: "pro", name: "Pro", retries: 3, retryWindowDays: 14 },
];

/** Settings → Recovery: pick how many days failed payments are retried for each plan. */
export function setRetryWindow(planId, days) {
  const plan = plans.find((p) => p.id === planId);
  if (!plan) throw new Error(`no plan ${planId}`);
  if (days < 1 || days > 30) throw new Error("the retry window is 1 to 30 days");
  plan.retryWindowDays = days;
  return plan;
}
