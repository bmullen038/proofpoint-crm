"use client";

import { useState } from "react";
import {
  Plus,
  Briefcase,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import DataTable, { Column } from "@/components/DataTable";
import Badge from "@/components/Badge";
import Modal from "@/components/Modal";
import {
  investments,
  funds,
  contacts,
  formatCurrency,
  formatPercent,
  Investment,
  InvestmentStatus,
} from "@/data/mock-data";

const statusVariant: Record<InvestmentStatus, "green" | "red" | "slate"> = {
  Active: "green",
  Exited: "blue" as "green",
  "Written Off": "red",
};

export default function InvestmentsPage() {
  const [selected, setSelected] = useState<Investment | null>(null);

  const active = investments.filter((i) => i.status === "Active");
  const totalInvested = investments.reduce((s, i) => s + i.totalInvested, 0);
  const totalCurrentVal = active.reduce((s, i) => s + i.currentValuation, 0);
  const totalMOIC = totalCurrentVal / active.reduce((s, i) => s + i.totalInvested, 0);

  const columns: Column<Investment>[] = [
    {
      key: "company",
      header: "Company",
      sortValue: (r) => r.companyName,
      render: (r) => (
        <div>
          <div className="font-medium text-slate-900">{r.companyName}</div>
          <div className="text-xs text-slate-400">{r.sector}</div>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortValue: (r) => r.status,
      render: (r) => (
        <Badge
          label={r.status}
          variant={
            r.status === "Active" ? "green" : r.status === "Exited" ? "blue" : "red"
          }
        />
      ),
    },
    {
      key: "fund",
      header: "Fund",
      sortValue: (r) => r.fundId,
      render: (r) => {
        const fund = funds.find((f) => f.id === r.fundId);
        return (
          <span className="text-sm">
            {fund?.name.replace("Proofpoint ", "") || "—"}
          </span>
        );
      },
    },
    {
      key: "stage",
      header: "Stage",
      sortValue: (r) => r.stage,
      render: (r) => <Badge label={r.stage} variant="slate" />,
    },
    {
      key: "invested",
      header: "Invested",
      sortValue: (r) => r.totalInvested,
      render: (r) => formatCurrency(r.totalInvested, true),
    },
    {
      key: "valuation",
      header: "Current Value",
      sortValue: (r) => r.currentValuation,
      render: (r) =>
        r.status === "Active" ? (
          <span className="font-medium text-slate-900">
            {formatCurrency(r.currentValuation, true)}
          </span>
        ) : (
          <span className="text-slate-400">—</span>
        ),
    },
    {
      key: "moic",
      header: "MOIC",
      sortValue: (r) =>
        r.status === "Active" ? r.currentValuation / r.totalInvested : 0,
      render: (r) => {
        if (r.status !== "Active") return <span className="text-slate-400">—</span>;
        const moic = r.currentValuation / r.totalInvested;
        return (
          <span
            className={`font-medium ${
              moic >= 2 ? "text-emerald-600" : moic >= 1 ? "text-blue-600" : "text-red-500"
            }`}
          >
            {moic.toFixed(2)}x
          </span>
        );
      },
    },
    {
      key: "ownership",
      header: "Ownership",
      sortValue: (r) => r.ownership,
      render: (r) =>
        r.ownership > 0 ? formatPercent(r.ownership) : <span className="text-slate-400">—</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Portfolio Companies</h1>
          <p className="text-sm text-slate-500">
            Track investments, valuations, and portfolio performance
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-primary-700 transition-colors">
          <Plus size={16} />
          Add Investment
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Invested"
          value={formatCurrency(totalInvested, true)}
          icon={DollarSign}
          color="blue"
        />
        <StatCard
          title="Current Portfolio Value"
          value={formatCurrency(totalCurrentVal, true)}
          icon={TrendingUp}
          trend={{ value: `${totalMOIC.toFixed(2)}x MOIC`, positive: totalMOIC > 1 }}
          color="green"
        />
        <StatCard
          title="Active Companies"
          value={String(active.length)}
          subtitle={`${investments.length} total`}
          icon={Briefcase}
          color="purple"
        />
        <StatCard
          title="Board Seats"
          value={String(investments.filter((i) => i.boardSeat && i.status === "Active").length)}
          icon={ArrowUpRight}
          color="amber"
        />
      </div>

      <DataTable
        data={investments}
        columns={columns}
        searchPlaceholder="Search portfolio companies..."
        searchFilter={(row, q) =>
          row.companyName.toLowerCase().includes(q.toLowerCase()) ||
          row.sector.toLowerCase().includes(q.toLowerCase()) ||
          row.leadPartner.toLowerCase().includes(q.toLowerCase())
        }
        onRowClick={setSelected}
      />

      {/* Detail modal */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.companyName || ""}
        wide
      >
        {selected && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Badge
                label={selected.status}
                variant={
                  selected.status === "Active"
                    ? "green"
                    : selected.status === "Exited"
                    ? "blue"
                    : "red"
                }
              />
              <Badge label={selected.sector} variant="slate" />
              <Badge label={selected.stage} variant="purple" />
              {selected.boardSeat && <Badge label="Board Seat" variant="amber" />}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-slate-500">Lead Partner</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.leadPartner}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Investment Date</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.investmentDate}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Fund</label>
                <p className="mt-0.5 text-sm text-slate-900">
                  {funds.find((f) => f.id === selected.fundId)?.name || "—"}
                </p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Website</label>
                <p className="mt-0.5 text-sm text-primary-600">{selected.website}</p>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="rounded-lg border border-slate-200 p-4">
              <h4 className="text-sm font-semibold text-slate-900 mb-3">Financial Summary</h4>
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Total Invested</p>
                  <p className="text-lg font-bold text-slate-900">
                    {formatCurrency(selected.totalInvested, true)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Current Valuation</p>
                  <p className="text-lg font-bold text-slate-900">
                    {selected.status === "Active"
                      ? formatCurrency(selected.currentValuation, true)
                      : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">MOIC</p>
                  <p className="text-lg font-bold text-emerald-600">
                    {selected.status === "Active"
                      ? `${(selected.currentValuation / selected.totalInvested).toFixed(2)}x`
                      : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Ownership</p>
                  <p className="text-lg font-bold text-slate-900">
                    {selected.ownership > 0 ? formatPercent(selected.ownership) : "—"}
                  </p>
                </div>
              </div>
            </div>

            {/* Investment Rounds */}
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">Investment Rounds</h4>
              <div className="space-y-2">
                {selected.rounds.map((r, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-2.5"
                  >
                    <div>
                      <span className="text-sm font-medium text-slate-900">{r.round}</span>
                      <span className="ml-2 text-xs text-slate-500">{r.date}</span>
                    </div>
                    <span className="text-sm font-medium text-slate-700">
                      {formatCurrency(r.amount, true)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contacts */}
            {selected.contactIds.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-2">Key Contacts</h4>
                <div className="space-y-2">
                  {selected.contactIds.map((cid) => {
                    const contact = contacts.find((c) => c.id === cid);
                    return contact ? (
                      <div
                        key={cid}
                        className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-2.5"
                      >
                        <div>
                          <span className="text-sm font-medium text-slate-900">
                            {contact.firstName} {contact.lastName}
                          </span>
                          <span className="ml-2 text-xs text-slate-500">{contact.title}</span>
                        </div>
                        <span className="text-xs text-slate-400">{contact.email}</span>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            )}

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
