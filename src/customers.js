// Customers and their payment retries.
export const customers = [
  { id: "globex", name: "Globex", failedPayments: 3, retriesPaused: false },
  { id: "initech", name: "Initech", failedPayments: 1, retriesPaused: false },
];

/** Customers → Payment retries: pause (or resume) retrying a customer's failed payments. */
export function setRetriesPaused(customerId, paused) {
  const c = customers.find((x) => x.id === customerId);
  if (!c) throw new Error(`no customer ${customerId}`);
  c.retriesPaused = paused;
  return c;
}
