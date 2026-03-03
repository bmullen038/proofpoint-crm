"use client";

import { useState } from "react";
import { Plus, GitBranch, Filter } from "lucide-react";
import Badge from "@/components/Badge";
import Modal from "@/components/Modal";
import { deals, formatCurrency, Deal, DealStage } from "@/data/mock-data";

const stages: DealStage[] = ["Sourcing", "Screening", "Due Diligence", "Term Sheet", "Closed", "Passed"];

const stageColors: Record<DealStage, string> = {
  Sourcing: "bg-slate-200",
  Screening: "bg-amber-200",
  "Due Diligence": "bg-blue-200",
  "Term Sheet": "bg-emerald-200",
  Closed: "bg-green-300",
  Passed: "bg-red-200",
};

const stageHeaderColors: Record<DealStage, string> = {
  Sourcing: "border-slate-400",
  Screening: "border-amber-400",
  "Due Diligence": "border-blue-500",
  "Term Sheet": "border-emerald-500",
  Closed: "border-green-500",
  Passed: "border-red-400",
};

const stageBadgeVariant: Record<DealStage, "slate" | "amber" | "blue" | "green" | "emerald" | "red"> = {
  Sourcing: "slate",
  Screening: "amber",
  "Due Diligence": "blue",
  "Term Sheet": "emerald",
  Closed: "green",
  Passed: "red",
};

export default function PipelinePage() {
  const [selected, setSelected] = useState<Deal | null>(null);
  const [view, setView] = useState<"kanban" | "list">("kanban");

  const dealsByStage = (stage: DealStage) =>
    deals.filter((d) => d.stage === stage);

  const activePipelineValue = deals
    .filter((d) => !["Passed", "Closed"].includes(d.stage))
    .reduce((s, d) => s + d.askAmount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Deal Pipeline</h1>
          <p className="text-sm text-slate-500">
            Track and manage deal flow from sourcing to close —{" "}
            <span className="font-medium text-slate-700">
              {formatCurrency(activePipelineValue, true)}
            </span>{" "}
            active pipeline value
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg border border-slate-200 bg-white">
            <button
              onClick={() => setView("kanban")}
              className={`px-3 py-1.5 text-sm font-medium rounded-l-lg transition-colors ${
                view === "kanban"
                  ? "bg-primary-50 text-primary-700"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Board
            </button>
            <button
              onClick={() => setView("list")}
              className={`px-3 py-1.5 text-sm font-medium rounded-r-lg transition-colors ${
                view === "list"
                  ? "bg-primary-50 text-primary-700"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              List
            </button>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-primary-700 transition-colors">
            <Plus size={16} />
            Add Deal
          </button>
        </div>
      </div>

      {view === "kanban" ? (
        /* Kanban Board */
        <div className="flex gap-4 overflow-x-auto pb-4">
          {stages.map((stage) => {
            const stageDeals = dealsByStage(stage);
            return (
              <div
                key={stage}
                className="flex w-72 shrink-0 flex-col rounded-xl bg-white border border-slate-200"
              >
                {/* Column header */}
                <div
                  className={`flex items-center justify-between border-b-2 ${stageHeaderColors[stage]} px-4 py-3`}
                >
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {stage}
                    </h3>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-600">
                      {stageDeals.length}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500">
                    {formatCurrency(
                      stageDeals.reduce((s, d) => s + d.askAmount, 0),
                      true
                    )}
                  </span>
                </div>

                {/* Cards */}
                <div className="flex-1 space-y-2 p-3">
                  {stageDeals.length === 0 ? (
                    <p className="py-8 text-center text-xs text-slate-400">
                      No deals
                    </p>
                  ) : (
                    stageDeals.map((deal) => (
                      <div
                        key={deal.id}
                        onClick={() => setSelected(deal)}
                        className="cursor-pointer rounded-lg border border-slate-100 bg-white p-3 shadow-sm hover:border-slate-300 hover:shadow transition-all"
                      >
                        <div className="flex items-start justify-between">
                          <h4 className="text-sm font-semibold text-slate-900">
                            {deal.companyName}
                          </h4>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          {deal.sector}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs font-medium text-slate-700">
                            {formatCurrency(deal.askAmount, true)}
                          </span>
                          <span className="text-xs text-slate-400">
                            {deal.valuation > 0
                              ? `${formatCurrency(deal.valuation, true)} val`
                              : ""}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs text-slate-400">
                            {deal.leadPartner.split(" ")[0]}
                          </span>
                          <span className="text-xs text-slate-400">
                            {deal.source}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Company</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Sector</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Stage</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Ask</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Valuation</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Lead</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Source</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Last Activity</th>
                </tr>
              </thead>
              <tbody>
                {deals.map((deal) => (
                  <tr
                    key={deal.id}
                    onClick={() => setSelected(deal)}
                    className="cursor-pointer border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {deal.companyName}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{deal.sector}</td>
                    <td className="px-4 py-3">
                      <Badge label={deal.stage} variant={stageBadgeVariant[deal.stage]} />
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {formatCurrency(deal.askAmount, true)}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {formatCurrency(deal.valuation, true)}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{deal.leadPartner}</td>
                    <td className="px-4 py-3 text-slate-500">{deal.source}</td>
                    <td className="px-4 py-3 text-slate-500">{deal.lastActivity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Deal detail modal */}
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
                label={selected.stage}
                variant={stageBadgeVariant[selected.stage]}
              />
              <Badge label={selected.sector} variant="slate" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-slate-500">Ask Amount</label>
                <p className="mt-0.5 text-lg font-bold text-slate-900">
                  {formatCurrency(selected.askAmount, true)}
                </p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Valuation</label>
                <p className="mt-0.5 text-lg font-bold text-slate-900">
                  {formatCurrency(selected.valuation, true)}
                </p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Lead Partner</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.leadPartner}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Source</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.source}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Date Added</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.dateAdded}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Last Activity</label>
                <p className="mt-0.5 text-sm text-slate-900">{selected.lastActivity}</p>
              </div>
            </div>

            {/* Stage progression */}
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-3">Stage Progression</h4>
              <div className="flex items-center gap-1">
                {["Sourcing", "Screening", "Due Diligence", "Term Sheet", "Closed"].map(
                  (s, i) => {
                    const currentIdx = ["Sourcing", "Screening", "Due Diligence", "Term Sheet", "Closed"].indexOf(selected.stage);
                    const isCompleted = i < currentIdx;
                    const isCurrent = i === currentIdx;
                    return (
                      <div key={s} className="flex items-center gap-1 flex-1">
                        <div
                          className={`h-2 flex-1 rounded-full ${
                            isCompleted
                              ? "bg-emerald-500"
                              : isCurrent
                              ? "bg-primary-500"
                              : "bg-slate-200"
                          }`}
                        />
                      </div>
                    );
                  }
                )}
              </div>
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>Sourcing</span>
                <span>Screening</span>
                <span>DD</span>
                <span>Term Sheet</span>
                <span>Closed</span>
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
