export type RevenueStream = {
  id: string;
  name: string;
  price: number;
  unit: "monthly" | "daily" | "hourly";
  quantity: number;
  quantityLabel?: string;
};

export type AppState = {
  targetRevenue: number;
  streams: RevenueStream[];
};

export const DEFAULT_STREAMS: RevenueStream[] = [
  {
    id: "coworking-monthly",
    name: "Coworking (Monthly)",
    price: 200,
    unit: "monthly",
    quantity: 10,
  },
  {
    id: "coworking-daily",
    name: "Coworking (Daily)",
    price: 25,
    unit: "daily",
    quantity: 40,
  },
  {
    id: "offices",
    name: "Offices",
    price: 500,
    unit: "monthly",
    quantity: 3,
    quantityLabel: "Offices",
  },
  {
    id: "membership-monthly",
    name: "Membership (Monthly)",
    price: 50,
    unit: "monthly",
    quantity: 20,
  },
  {
    id: "member-events",
    name: "Member Events",
    price: 50,
    unit: "hourly",
    quantity: 20,
  },
  {
    id: "major-events",
    name: "Major Events",
    price: 150,
    unit: "hourly",
    quantity: 10,
  },
];

export const DEFAULT_TARGET = 8000;

export function calcRevenue(stream: RevenueStream): number {
  return stream.price * stream.quantity;
}

export const UNIT_LABELS: Record<RevenueStream["unit"], { price: string; quantity: string }> = {
  monthly: { price: "Price / month", quantity: "Members" },
  daily: { price: "Price / day", quantity: "Visits / month" },
  hourly: { price: "Price / hour", quantity: "Hours / month" },
};
