export type DepositStep = {
  label: string;
  amount: number;
};

export type DepositSchedule = {
  id: string;
  name: string;
  steps: readonly DepositStep[];
  payee: string;
  payment: string;
};

export const deposits = {
  eyebrow: "Deposit structure · sample",
  title: "Sample deposits, spread over 120 days",
  description:
    "These figures are placeholders so the schedule layout is ready. Replace them with the vendor’s deposit structure, payee and payment instructions before launch.",
  reserveLabel: "Reserve your place",
  schedules: [
    {
      id: "one-bed",
      name: "One bedroom",
      payee: "Vendor named in the agreement of purchase and sale",
      payment:
        "Bank draft payable to the vendor named in the agreement of purchase and sale.",
      steps: [
        { label: "On signing", amount: 5000 },
        { label: "30 days", amount: 5000 },
        { label: "60 days", amount: 5000 },
        { label: "120 days", amount: 5000 },
      ],
    },
    {
      id: "two-bed",
      name: "Two bedroom",
      payee: "Vendor named in the agreement of purchase and sale",
      payment:
        "Bank draft payable to the vendor named in the agreement of purchase and sale.",
      steps: [
        { label: "On signing", amount: 10000 },
        { label: "30 days", amount: 10000 },
        { label: "60 days", amount: 10000 },
        { label: "90 days", amount: 10000 },
        { label: "120 days", amount: 10000 },
      ],
    },
    {
      id: "three-bed",
      name: "Three bedroom",
      payee: "Vendor named in the agreement of purchase and sale",
      payment:
        "Bank draft payable to the vendor named in the agreement of purchase and sale.",
      steps: [
        { label: "On signing", amount: 15000 },
        { label: "30 days", amount: 15000 },
        { label: "60 days", amount: 15000 },
        { label: "90 days", amount: 15000 },
        { label: "120 days", amount: 15000 },
      ],
    },
  ] satisfies DepositSchedule[],
  note: "Sample figures for this layout only. Amounts, timing and payees are set by the vendor and must be confirmed in the agreement of purchase and sale. E. & O.E.",
} as const;

export function depositTotal(schedule: DepositSchedule) {
  return schedule.steps.reduce((sum, step) => sum + step.amount, 0);
}

export function formatDeposit(amount: number) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(amount);
}
