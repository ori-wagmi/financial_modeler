"use client";

import { useState, useEffect, useCallback } from "react";
import {
  RevenueStream,
  AppState,
  DEFAULT_STREAMS,
  DEFAULT_TARGET,
  calcRevenue,
} from "@/app/types";
import StreamCard from "@/app/components/StreamCard";
import { RevenueBarChart, RevenuePieChart } from "@/app/components/Charts";

const STORAGE_KEY = "financial-projections";

function loadState(): AppState {
  if (typeof window === "undefined") {
    return { targetRevenue: DEFAULT_TARGET, streams: DEFAULT_STREAMS };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed.streams?.length === DEFAULT_STREAMS.length) return parsed;
    }
  } catch {
    // ignore
  }
  return { targetRevenue: DEFAULT_TARGET, streams: DEFAULT_STREAMS };
}

export default function Home() {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const handleStreamChange = useCallback(
    (id: string, field: "price" | "quantity", value: number) => {
      setState((prev) => ({
        ...prev,
        streams: prev.streams.map((s) =>
          s.id === id ? { ...s, [field]: value } : s
        ),
      }));
    },
    []
  );

  const totalRevenue = state.streams.reduce((sum, s) => sum + calcRevenue(s), 0);
  const delta = totalRevenue - state.targetRevenue;
  const deltaPercent =
    state.targetRevenue > 0
      ? ((delta / state.targetRevenue) * 100).toFixed(1)
      : "0";
  const progress = state.targetRevenue > 0 ? Math.min((totalRevenue / state.targetRevenue) * 100, 100) : 0;

  const chartData = state.streams.map((s) => ({
    name: s.name,
    revenue: calcRevenue(s),
  }));

  return (
    <div className="min-h-full bg-zinc-50 font-sans dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header / Summary */}
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
            Financial Projections
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Target Revenue */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <label className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide font-semibold">
                Target Revenue
              </label>
              <div className="relative mt-2">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-lg">$</span>
                <input
                  type="number"
                  min={0}
                  value={state.targetRevenue || ""}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setState((prev) => ({
                      ...prev,
                      targetRevenue: isNaN(val) || val < 0 ? 0 : val,
                    }));
                  }}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-8 pr-3 text-2xl font-bold dark:border-zinc-700 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Total Revenue */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide font-semibold">
                Total Revenue
              </p>
              <p className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                ${totalRevenue.toLocaleString()}
              </p>
              {/* Progress bar */}
              <div className="mt-3 h-2 rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: delta >= 0 ? "#22c55e" : "#3b82f6",
                  }}
                />
              </div>
            </div>

            {/* Delta */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide font-semibold">
                vs. Target
              </p>
              <p
                className={`mt-2 text-2xl font-bold ${
                  delta >= 0
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {delta >= 0 ? "+" : ""}${delta.toLocaleString()}
              </p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {delta >= 0 ? "+" : ""}
                {deltaPercent}% of target
              </p>
            </div>
          </div>
        </header>

        {/* Revenue Stream Cards */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-4">
            Revenue Streams
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.streams.map((stream) => (
              <StreamCard
                key={stream.id}
                stream={stream}
                onChange={handleStreamChange}
              />
            ))}
          </div>
        </section>

        {/* Charts */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <RevenueBarChart data={chartData} />
          <RevenuePieChart data={chartData} />
        </section>
      </div>
    </div>
  );
}
