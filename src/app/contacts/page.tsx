"use client";

import { useState } from "react";
import { Plus, Contact, Mail, Phone, Linkedin } from "lucide-react";
import DataTable, { Column } from "@/components/DataTable";
import Badge from "@/components/Badge";
import Modal from "@/components/Modal";
import { contacts, Contact as ContactType } from "@/data/mock-data";

const typeVariant: Record<string, "blue" | "green" | "purple" | "amber" | "cyan" | "slate"> = {
  Founder: "blue",
  LP: "green",
  "Co-Investor": "purple",
  Advisor: "amber",
  "Board Member": "cyan",
  Other: "slate",
};

export default function ContactsPage() {
  const [selected, setSelected] = useState<ContactType | null>(null);

  const columns: Column<ContactType>[] = [
    {
      key: "name",
      header: "Name",
      sortValue: (r) => r.lastName,
      render: (r) => (
        <div>
          <div className="font-medium text-slate-900">
            {r.firstName} {r.lastName}
          </div>
          <div className="text-xs text-slate-400">{r.title}</div>
        </div>
      ),
    },
    {
      key: "company",
      header: "Company",
      sortValue: (r) => r.company,
      render: (r) => <span className="text-slate-700">{r.company}</span>,
    },
    {
      key: "type",
      header: "Type",
      sortValue: (r) => r.type,
      render: (r) => <Badge label={r.type} variant={typeVariant[r.type] || "slate"} />,
    },
    {
      key: "email",
      header: "Email",
      render: (r) => (
        <span className="text-sm text-slate-600">{r.email}</span>
      ),
    },
    {
      key: "phone",
      header: "Phone",
      render: (r) => (
        <span className="text-sm text-slate-600">{r.phone}</span>
      ),
    },
    {
      key: "lastContact",
      header: "Last Contact",
      sortValue: (r) => r.lastContactDate,
      render: (r) => (
        <span className="text-sm text-slate-500">{r.lastContactDate}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Contacts</h1>
          <p className="text-sm text-slate-500">
            Manage relationships with founders, LPs, co-investors, and advisors
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-primary-700 transition-colors">
          <Plus size={16} />
          Add Contact
        </button>
      </div>

      {/* Quick filter chips */}
      <div className="flex gap-2 flex-wrap">
        {["All", "Founder", "LP", "Co-Investor", "Advisor", "Board Member"].map(
          (type) => (
            <button
              key={type}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              {type}
              <span className="ml-1 text-slate-400">
                {type === "All"
                  ? contacts.length
                  : contacts.filter((c) => c.type === type).length}
              </span>
            </button>
          )
        )}
      </div>

      <DataTable
        data={contacts}
        columns={columns}
        searchPlaceholder="Search contacts..."
        searchFilter={(row, q) => {
          const query = q.toLowerCase();
          return (
            row.firstName.toLowerCase().includes(query) ||
            row.lastName.toLowerCase().includes(query) ||
            row.company.toLowerCase().includes(query) ||
            row.email.toLowerCase().includes(query) ||
            row.type.toLowerCase().includes(query)
          );
        }}
        onRowClick={setSelected}
      />

      {/* Detail modal */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.firstName} ${selected.lastName}` : ""}
      >
        {selected && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-primary-700 text-lg font-bold">
                {selected.firstName[0]}
                {selected.lastName[0]}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {selected.firstName} {selected.lastName}
                </h3>
                <p className="text-sm text-slate-500">
                  {selected.title} at {selected.company}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge label={selected.type} variant={typeVariant[selected.type] || "slate"} />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-slate-400" />
                <span className="text-slate-700">{selected.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-slate-400" />
                <span className="text-slate-700">{selected.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Linkedin size={16} className="text-slate-400" />
                <span className="text-slate-700">{selected.linkedIn}</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500">Last Contact</label>
              <p className="mt-0.5 text-sm text-slate-900">{selected.lastContactDate}</p>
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
