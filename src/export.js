// Invoices → Export: download the invoices list as a CSV file.
export function invoicesCsv(invoices) {
  const rows = [["Number", "Customer", "Amount", "Status"], ...invoices.map((i) => [i.number, i.customer, i.amount, i.status])];
  return rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
}
