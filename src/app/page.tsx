"use client";

import {
  DollarSign,
  TrendingUp,
  Users,
  Briefcase,
  GitBranch,
  Landmark,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import Badge from "@/components/Badge";
import { funds, investors, investments, deals, formatCurrency } from "@/data/mock-data";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

// Computed metrics
const totalAUM =
  funds.reduce((s, f) => s + f.nav, 0) +
  funds.reduce((s, f) => s + (f.totalCommitted - f.totalCalled), 0);

const totalCommitted = funds.reduce((s, f) => s + f.totalCommitted, 0);
const activeInvestments = investments.filter((i) => i.status === "Active").length;
const activeDeals = deals.filter((d) => !["Passed", "Closed"].includes(d.stage)).length;
const weightedIRR =
  funds
    .filter((f) => f.irr > 0)
    .reduce((s, f) => s + f.irr * f.nav, 0) /
  funds.filter((f) => f.irr > 0).reduce((s, f) => s + f.nav, 0);

// Chart data
const portfolioOverTime = [
  { quarter: "Q1 '23", nav: 180, invested: 250 },
  { quarter: "Q2 '23", nav: 210, invested: 270 },
  { quarter: "Q3 '23", nav: 260, invested: 300 },
  { quarter: "Q4 '23", nav: 310, invested: 330 },
  { quarter: "Q1 '24", nav: 350, invested: 350 },
  { quarter: "Q2 '24", nav: 390, invested: 370 },
  { quarter: "Q3 '24", nav: 430, invested: 380 },
  { quarter: "Q4 '24", nav: 470, invested: 387 },
  { quarter: "Q1 '25", nav: 510, invested: 387 },
  { quarter: "Q2 '25", nav: 540, invested: 387 },
  { quarter: "Q3 '25", nav: 555, invested: 387 },
  { quarter: "Q4 '25", nav: 583, invested: 387 },
];

const sectorData = (() => {
  const sectors: Record<string, number> = {};
  investments
    .filter((i) => i.status === "Active")
    .forEach((i) => {
      sectors[i.sector] = (sectors[i.sector] || 0) + i.currentValuation;
    });
  return Object.entries(sectors).map(([name, value]) => ({ name, value }));
})();

const COLORS = ["#3b82f6", "#8b5cf6", "#06b6d4", "#f59e0b", "#22c55e", "#ec4899", "#6366f1", "#14b8a6"];

const fundPerformance = funds
  .filter((f) => f.status !== "Fundraising")
  .map((f) => ({
    name: f.name.replace("Proofpoint ", ""),
    irr: f.irr,
    tvpi: f.tvpi,
  }));

const stageMap: Record<string, number> = {};
deals.forEach((d) => {
  if (d.stage !== "Passed" && d.stage !== "Closed") {
    stageMap[d.stage] = (stageMap[d.stage] || 0) + 1;
  }
});

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">
          Overview of Proofpoint&apos;s venture portfolio and activity
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Assets Under Management"
          value={formatCurrency(totalAUM, true)}
          subtitle={`${formatCurrency(totalCommitted, true)} committed`}
          icon={DollarSign}
          trend={{ value: "12.3% YoY", positive: true }}
          color="blue"
        />
        <StatCard
          title="Weighted IRR"
          value={`${weightedIRR.toFixed(1)}%`}
          subtitle="Across active funds"
          icon={TrendingUp}
          trend={{ value: "3.2pp vs prior quarter", positive: true }}
          color="green"
        />
        <StatCard
          title="Active Portfolio"
          value={String(activeInvestments)}
          subtitle={`${investments.length} total investments`}
          icon={Briefcase}
          color="purple"
        />
        <StatCard
          title="Deal Pipeline"
          value={String(activeDeals)}
          subtitle={`${deals.length} total deals tracked`}
          icon={GitBranch}
          color="amber"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* NAV Chart */}
        <div className="col-span-2 rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">
            Portfolio Value vs. Capital Deployed ($M)
          </h3>
          <p className="mb-4 text-xs text-slate-500">
            Quarterly NAV and cumulative invested capital
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={portfolioOverTime}>
              <defs>
                <linearGradient id="navGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <Tooltip
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                }}
              />
              <Area
                type="monotone"
                dataKey="nav"
                stroke="#3b82f6"
                strokeWidth={2}
                fill="url(#navGrad)"
                name="NAV"
              />
              <Area
                type="monotone"
                dataKey="invested"
                stroke="#8b5cf6"
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="none"
                name="Invested"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Sector allocation */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">
            Sector Allocation
          </h3>
          <p className="mb-2 text-xs text-slate-500">
            By current valuation of active holdings
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={sectorData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {sectorData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => formatCurrency(Number(value), true)}
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 grid grid-cols-2 gap-1">
            {sectorData.map((s, i) => (
              <div key={s.name} className="flex items-center gap-2 text-xs text-slate-600">
                <div
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: COLORS[i % COLORS.length] }}
                />
                {s.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Fund performance */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">
            Fund Performance
          </h3>
          <p className="mb-4 text-xs text-slate-500">IRR % by fund</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={fundPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} unit="%" />
              <Tooltip
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                }}
              />
              <Bar dataKey="irr" name="IRR %" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pipeline summary + recent activity */}
        <div className="space-y-6">
          {/* Pipeline summary */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-semibold text-slate-900">
              Deal Pipeline Summary
            </h3>
            <div className="mt-4 space-y-3">
              {Object.entries(stageMap).map(([stage, count]) => (
                <div key={stage} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-2.5 w-2.5 rounded-full ${
                        stage === "Sourcing"
                          ? "bg-slate-400"
                          : stage === "Screening"
                          ? "bg-amber-400"
                          : stage === "Due Diligence"
                          ? "bg-blue-500"
                          : "bg-emerald-500"
                      }`}
                    />
                    <span className="text-sm text-slate-700">{stage}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-semibold text-slate-900">
              Recent Activity
            </h3>
            <div className="mt-3 space-y-3">
              {[
                {
                  action: "Term Sheet sent",
                  company: "SynthOS",
                  time: "2 days ago",
                  positive: true,
                },
                {
                  action: "Board meeting completed",
                  company: "NeuralPath AI",
                  time: "4 days ago",
                  positive: true,
                },
                {
                  action: "Due diligence started",
                  company: "AgroAI",
                  time: "1 week ago",
                  positive: true,
                },
                {
                  action: "Capital call issued",
                  company: "Fund II",
                  time: "1 week ago",
                  positive: false,
                },
                {
                  action: "New LP commitment",
                  company: "Nordic Sovereign Fund",
                  time: "2 weeks ago",
                  positive: true,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    {item.positive ? (
                      <ArrowUpRight size={14} className="text-emerald-500" />
                    ) : (
                      <ArrowDownRight size={14} className="text-amber-500" />
                    )}
                    <span className="text-slate-700">
                      {item.action} —{" "}
                      <span className="font-medium">{item.company}</span>
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fund overview cards */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-slate-900">
          Fund Overview
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {funds.map((fund) => (
            <div
              key={fund.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900">
                  {fund.name}
                </h4>
                <Badge
                  label={fund.status}
                  variant={
                    fund.status === "Investing"
                      ? "blue"
                      : fund.status === "Harvesting"
                      ? "green"
                      : fund.status === "Fundraising"
                      ? "amber"
                      : "slate"
                  }
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Vintage {fund.vintage}
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">NAV</span>
                  <span className="font-medium text-slate-800">
                    {formatCurrency(fund.nav, true)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">IRR</span>
                  <span className="font-medium text-slate-800">
                    {fund.irr > 0 ? `${fund.irr}%` : "—"}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">TVPI</span>
                  <span className="font-medium text-slate-800">
                    {fund.tvpi > 0 ? `${fund.tvpi}x` : "—"}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">DPI</span>
                  <span className="font-medium text-slate-800">
                    {fund.dpi > 0 ? `${fund.dpi}x` : "—"}
                  </span>
                </div>
              </div>
              {/* Progress bar: called / committed */}
              {fund.totalCommitted > 0 && (
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>Capital Called</span>
                    <span>
                      {((fund.totalCalled / fund.totalCommitted) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100">
                    <div
                      className="h-1.5 rounded-full bg-primary-500"
                      style={{
                        width: `${(fund.totalCalled / fund.totalCommitted) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
