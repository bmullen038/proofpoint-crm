"use client";

import { useState } from "react";
import {
  Landmark,
  DollarSign,
  TrendingUp,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import Badge from "@/components/Badge";
import Modal from "@/components/Modal";
import {
  funds,
  investors,
  investments,
  formatCurrency,
  formatPercent,
  formatMultiple,
  Fund,
} from "@/data/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const statusVariant: Record<string, "green" | "blue" | "amber" | "slate"> = {
  Investing: "blue",
  Harvesting: "green",
  Fundraising: "amber",
  Closed: "slate",
};

export default function FundsPage() {
  const [selected, setSelected] = useState<Fund | null>(null);

  const totalAUM = funds.reduce((s, f) => s + f.nav, 0);
  const totalCommitted = funds.reduce((s, f) => s + f.totalCommitted, 0);
  const avgIRR =
    funds.filter((f) => f.irr > 0).reduce((s, f) => s + f.irr, 0) /
    funds.filter((f) => f.irr > 0).length;

  const chartData = funds.map((f) => ({
    name: f.name.replace("Proofpoint ", ""),
    committed: f.totalCommitted / 1_000_000,
    called: f.totalCalled / 1_000_000,
    distributed: f.totalDistributed / 1_000_000,
    nav: f.nav / 1_000_000,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Funds</h1>
        <p className="text-sm text-slate-500">
          Manage fund performance, capital, and LP allocations
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total AUM (NAV)"
          value={formatCurrency(totalAUM, true)}
          icon={DollarSign}
          color="blue"
        />
        <StatCard
          title="Total Committed"
          value={formatCurrency(totalCommitted, true)}
          icon={Landmark}
          color="green"
        />
        <StatCard
          title="Avg IRR"
          value={`${avgIRR.toFixed(1)}%`}
          subtitle="Across active funds"
          icon={TrendingUp}
          color="purple"
        />
        <StatCard
          title="Active Funds"
          value={String(funds.filter((f) => f.status !== "Closed").length)}
          subtitle={`${funds.length} total`}
          icon={BarChart3}
          color="amber"
        />
      </div>

      {/* Capital Overview Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-slate-900">
          Capital Overview by Fund ($M)
        </h3>
        <p className="mb-4 text-xs text-slate-500">
          Committed, called, distributed, and current NAV
        </p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} />
            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
            <Tooltip
              contentStyle={{
                fontSize: 12,
                borderRadius: 8,
                border: "1px solid #e2e8f0",
              }}
              formatter={(value) => `$${Number(value).toFixed(0)}M`}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="committed" name="Committed" fill="#93c5fd" radius={[4, 4, 0, 0]} />
            <Bar dataKey="called" name="Called" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="nav" name="NAV" fill="#22c55e" radius={[4, 4, 0, 0]} />
            <Bar dataKey="distributed" name="Distributed" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Fund cards */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {funds.map((fund) => {
          const fundInvestors = investors.filter((i) =>
            i.fundIds.includes(fund.id)
          );
          const fundInvestments = investments.filter(
            (i) => i.fundId === fund.id
          );
          return (
            <div
              key={fund.id}
              onClick={() => setSelected(fund)}
              className="cursor-pointer rounded-xl border border-slate-200 bg-white p-6 hover:border-slate-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{fund.name}</h3>
                  <p className="text-sm text-slate-500">Vintage {fund.vintage}</p>
                </div>
                <Badge label={fund.status} variant={statusVariant[fund.status]} />
              </div>

              {/* Key metrics */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                <div className="rounded-lg bg-slate-50 p-3 text-center">
                  <p className="text-xs text-slate-500">IRR</p>
                  <p className="text-lg font-bold text-slate-900">
                    {fund.irr > 0 ? `${fund.irr}%` : "—"}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 text-center">
                  <p className="text-xs text-slate-500">TVPI</p>
                  <p className="text-lg font-bold text-slate-900">
                    {fund.tvpi > 0 ? `${fund.tvpi}x` : "—"}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 text-center">
                  <p className="text-xs text-slate-500">DPI</p>
                  <p className="text-lg font-bold text-slate-900">
                    {fund.dpi > 0 ? `${fund.dpi}x` : "—"}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 text-center">
                  <p className="text-xs text-slate-500">NAV</p>
                  <p className="text-lg font-bold text-slate-900">
                    {formatCurrency(fund.nav, true)}
                  </p>
                </div>
              </div>

              {/* Capital progress */}
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>
                      Fundraising: {formatCurrency(fund.totalCommitted, true)} /{" "}
                      {formatCurrency(fund.targetSize, true)} target
                    </span>
                    <span>
                      {((fund.totalCommitted / fund.targetSize) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100">
                    <div
                      className="h-1.5 rounded-full bg-primary-400"
                      style={{
                        width: `${Math.min(
                          (fund.totalCommitted / fund.targetSize) * 100,
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>
                      Capital Called: {formatCurrency(fund.totalCalled, true)} /{" "}
                      {formatCurrency(fund.totalCommitted, true)}
                    </span>
                    <span>
                      {fund.totalCommitted > 0
                        ? ((fund.totalCalled / fund.totalCommitted) * 100).toFixed(0)
                        : 0}
                      %
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100">
                    <div
                      className="h-1.5 rounded-full bg-emerald-400"
                      style={{
                        width: `${
                          fund.totalCommitted > 0
                            ? (fund.totalCalled / fund.totalCommitted) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom line */}
              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span>{fundInvestors.length} LPs</span>
                <span>{fundInvestments.length} investments</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fund Detail Modal */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name || ""}
        wide
      >
        {selected && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Badge label={selected.status} variant={statusVariant[selected.status]} />
              <span className="text-sm text-slate-500">Vintage {selected.vintage}</span>
            </div>

            {/* Performance metrics */}
            <div className="rounded-lg border border-slate-200 p-4">
              <h4 className="text-sm font-semibold text-slate-900 mb-3">Performance</h4>
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Net IRR</p>
                  <p className="text-xl font-bold text-emerald-600">
                    {selected.irr > 0 ? `${selected.irr}%` : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">TVPI</p>
                  <p className="text-xl font-bold text-slate-900">
                    {selected.tvpi > 0 ? formatMultiple(selected.tvpi) : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">DPI</p>
                  <p className="text-xl font-bold text-slate-900">
                    {selected.dpi > 0 ? formatMultiple(selected.dpi) : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">NAV</p>
                  <p className="text-xl font-bold text-slate-900">
                    {formatCurrency(selected.nav, true)}
                  </p>
                </div>
              </div>
            </div>

            {/* Capital summary */}
            <div className="rounded-lg border border-slate-200 p-4">
              <h4 className="text-sm font-semibold text-slate-900 mb-3">Capital</h4>
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Target Size</p>
                  <p className="text-lg font-bold text-slate-900">
                    {formatCurrency(selected.targetSize, true)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Committed</p>
                  <p className="text-lg font-bold text-slate-900">
                    {formatCurrency(selected.totalCommitted, true)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Called</p>
                  <p className="text-lg font-bold text-slate-900">
                    {formatCurrency(selected.totalCalled, true)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Distributed</p>
                  <p className="text-lg font-bold text-slate-900">
                    {formatCurrency(selected.totalDistributed, true)}
                  </p>
                </div>
              </div>
            </div>

            {/* LPs */}
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">
                Limited Partners ({investors.filter((i) => i.fundIds.includes(selected.id)).length})
              </h4>
              <div className="space-y-2">
                {investors
                  .filter((i) => i.fundIds.includes(selected.id))
                  .map((inv) => (
                    <div
                      key={inv.id}
                      className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-2.5"
                    >
                      <div>
                        <span className="text-sm font-medium text-slate-900">
                          {inv.name}
                        </span>
                        <span className="ml-2 text-xs text-slate-500">{inv.type}</span>
                      </div>
                      <span className="text-sm font-medium text-slate-700">
                        {formatCurrency(inv.committedCapital, true)}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Portfolio Companies */}
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">
                Portfolio Companies ({investments.filter((i) => i.fundId === selected.id).length})
              </h4>
              <div className="space-y-2">
                {investments
                  .filter((i) => i.fundId === selected.id)
                  .map((inv) => (
                    <div
                      key={inv.id}
                      className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-slate-900">
                          {inv.companyName}
                        </span>
                        <Badge
                          label={inv.status}
                          variant={
                            inv.status === "Active"
                              ? "green"
                              : inv.status === "Exited"
                              ? "blue"
                              : "red"
                          }
                        />
                      </div>
                      <span className="text-sm text-slate-600">
                        {formatCurrency(inv.totalInvested, true)} invested
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
