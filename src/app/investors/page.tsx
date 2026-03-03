"use client";

import { useState } from "react";
import { Plus, Users, DollarSign, TrendingUp, Building2 } from "lucide-react";
import StatCard from "@/components/StatCard";
import DataTable, { Column } from "@/components/DataTable";
import Badge from "@/components/Badge";
import Modal from "@/components/Modal";
import {
  investors,
  funds,
  formatCurrency,
  Investor,
  InvestorType,
  InvestorStatus,
} from "@/data/mock-data";

const statusVariant: Record<InvestorStatus, "green" | "blue" | "slate"> = {
  Active: "green",
  Prospective: "blue",
  Inactive: "slate",
};

const typeVariant: Record<string, "purple" | "amber" | "cyan" | "blue" | "emerald" | "slate"> = {
  Individual: "purple",
  "Family Office": "amber",
  Institutional: "cyan",
  Endowment: "blue",
  "Pension Fund": "emerald",
  "Fund of Funds": "slate",
};

export default function InvestorsPage() {
  const [selected, setSelected] = useState<Investor | null>(null);

  const totalCommitted = investors.reduce((s, i) => s + i.committedCapital, 0);
  const totalCalled = investors.reduce((s, i) => s + i.calledCapital, 0);
  const totalDistributed = investors.reduce((s, i) => s + i.distributedCapital, 0);
  const activeCount = investors.filter((i) => i.status === "Active").length;

  const columns: Column<Investor>[] = [
    {
      key: "name",
      header: "Investor",
      sortValue: (r) => r.name,
      render: (r) => (
        <div>
          <div className="font-medium text-slate-900">{r.name}</div>
          <div className="text-xs text-slate-400">{r.location}</div>
        </div>
      ),
    },
    {
      key: "type",
      header: "Type",
      sortValue: (r) => r.type,
      render: (r) => <Badge label={r.type} variant={typeVariant[r.type] || "slate"} />,
    },
    {
      key: "status",
      header: "Status",
      sortValue: (r) => r.status,
      render: (r) => <Badge label={r.status} variant={statusVariant[r.status]} />,
    },
    {
      key: "committed",
      header: "Committed",
      sortValue: (r) => r.committedCapital,
      render: (r) => (
        <span className="font-medium">{formatCurrency(r.committedCapital, true)}</span>
      ),
    },
    {
      key: "called",
      header: "Called",
      sortValue: (r) => r.calledCapital,
      render: (r) => formatCurrency(r.calledCapital, true),
    },
    {
      key: "distributed",
      header: "Distributed",
      sortValue: (r) => r.distributedCapital,
      render: (r) => formatCurrency(r.distributedCapital, true),
    },
    {
      key: "funds",
      header: "Funds",
      render: (r) => (
        <div className="flex flex-wrap gap-1">
          {r.fundIds.map((fid) => {
            const fund = funds.find((f) => f.id === fid);
            return fund ? (
              <Badge
                key={fid}
                label={fund.name.replace("Proofpoint ", "")}
                variant="blue"
              />
            ) : null;
          })}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Investors (LPs)</h1>
          <p className="text-sm text-slate-500">
            Manage limited partner relationships and capital commitments
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-primary-700 transition-colors">
          <Plus size={16} />
          Add Investor
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Committed"
          value={formatCurrency(totalCommitted, true)}
          icon={DollarSign}
          color="blue"
        />
        <StatCard
          title="Capital Called"
          value={formatCurrency(totalCalled, true)}
          subtitle={`${((totalCalled / totalCommitted) * 100).toFixed(0)}% of committed`}
          icon={TrendingUp}
          color="green"
        />
        <StatCard
          title="Distributions"
          value={formatCurrency(totalDistributed, true)}
          icon={DollarSign}
          color="purple"
        />
        <StatCard
          title="Active LPs"
          value={String(activeCount)}
          subtitle={`${investors.length} total`}
          icon={Users}
          color="amber"
        />
      </div>

      {/* Table */}
      <DataTable
        data={investors}
        columns={columns}
        searchPlaceholder="Search investors..."
        searchFilter={(row, q) =>
          row.name.toLowerCase().includes(q.toLowerCase()) ||
          row.type.toLowerCase().includes(q.toLowerCase()) ||
          row.location.toLowerCase().includes(q.toLowerCase())
        }
        onRowClick={setSelected}
      />

      {/* Detail modal */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name || ""}
        wide
      >
        {selected && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-slate-500">Type</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.type}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Status</label>
                <div className="mt-0.5">
                  <Badge label={selected.status} variant={statusVariant[selected.status]} />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Location</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.location}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Member Since</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.joinDate}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Email</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.email}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Phone</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.phone}</p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 p-4">
              <h4 className="text-sm font-semibold text-slate-900 mb-3">Capital Summary</h4>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Committed</p>
                  <p className="text-lg font-bold text-slate-900">
                    {formatCurrency(selected.committedCapital, true)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Called</p>
                  <p className="text-lg font-bold text-slate-900">
                    {formatCurrency(selected.calledCapital, true)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Distributed</p>
                  <p className="text-lg font-bold text-slate-900">
                    {formatCurrency(selected.distributedCapital, true)}
                  </p>
                </div>
              </div>
              {/* Progress bar */}
              <div className="mt-3">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Capital Called Progress</span>
                  <span>
                    {((selected.calledCapital / selected.committedCapital) * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-primary-500"
                    style={{
                      width: `${(selected.calledCapital / selected.committedCapital) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">Fund Participation</h4>
              <div className="flex flex-wrap gap-2">
                {selected.fundIds.map((fid) => {
                  const fund = funds.find((f) => f.id === fid);
                  return fund ? (
                    <div
                      key={fid}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                    >
                      <span className="font-medium text-slate-900">{fund.name}</span>
                      <span className="ml-2 text-xs text-slate-500">
                        Vintage {fund.vintage}
                      </span>
                    </div>
                  ) : null;
                })}
              </div>
            </div>

            {selected.notes && (
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-1">Notes</h4>
                <p className="text-sm text-slate-600">{selected.notes}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
