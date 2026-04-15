"use client";

import { RevenueStream, calcRevenue, UNIT_LABELS } from "@/app/types";

type StreamCardProps = {
  stream: RevenueStream;
  onChange: (id: string, field: "price" | "quantity", value: number) => void;
};

export default function StreamCard({ stream, onChange }: StreamCardProps) {
  const revenue = calcRevenue(stream);
  const labels = UNIT_LABELS[stream.unit];
  const quantityLabel = stream.quantityLabel ?? labels.quantity;

  function handleChange(field: "price" | "quantity", raw: string) {
    const val = parseFloat(raw);
    onChange(stream.id, field, isNaN(val) || val < 0 ? 0 : val);
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-4">
        {stream.name}
      </h3>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <label className="flex flex-col gap-1">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">{labels.price}</span>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">$</span>
            <input
              type="number"
              min={0}
              value={stream.price || ""}
              onChange={(e) => handleChange("price", e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-7 pr-3 text-sm dark:border-zinc-700 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">{quantityLabel}</span>
          <input
            type="number"
            min={0}
            value={stream.quantity || ""}
            onChange={(e) => handleChange("quantity", e.target.value)}
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>
      </div>

      <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-4 py-2.5 dark:bg-zinc-800">
        <span className="text-xs text-zinc-500 dark:text-zinc-400">Monthly Revenue</span>
        <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          ${revenue.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
