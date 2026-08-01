import React, { useState } from "react";
import { ShieldCheck, Check, X, Users, BookOpen, DollarSign, Activity, AlertCircle } from "lucide-react";

export const AdminPanel: React.FC = () => {
  const [monetizationApps, setMonetizationApps] = useState([
    {
      id: "app-01",
      authorName: "Rohan Kapoor",
      email: "rohan@example.com",
      sampleWork: "Collection of 12 Urdu Nazms on Jaipur heritage.",
      status: "pending",
      payoutGateway: "Razorpay",
      payoutDetail: "rohan@upi",
      date: "2026-07-30"
    },
    {
      id: "app-02",
      authorName: "Ananya Mehta",
      email: "ananya@example.com",
      sampleWork: "Philosophical essays on modern AI and fine art.",
      status: "pending",
      payoutGateway: "Stripe",
      payoutDetail: "acct_987654321",
      date: "2026-07-31"
    }
  ]);

  const handleApprove = (id: string) => {
    setMonetizationApps(
      monetizationApps.map((a) => (a.id === id ? { ...a, status: "approved" } : a))
    );
  };

  const handleReject = (id: string) => {
    setMonetizationApps(
      monetizationApps.map((a) => (a.id === id ? { ...a, status: "rejected" } : a))
    );
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white space-y-10">
      
      {/* Header */}
      <div className="pb-6 border-b border-amber-500/20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-2">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>Platform Governance & Control</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
          ADMIN DASHBOARD
        </h2>
        <p className="text-zinc-400 text-sm mt-1">
          Master administration panel for Chirag Jangid. Approve monetization applications, monitor traffic & platform payouts.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
          <div className="text-xs font-mono text-zinc-400">Total Registered Users</div>
          <div className="text-2xl font-serif font-bold text-amber-300">1,840</div>
        </div>
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
          <div className="text-xs font-mono text-zinc-400">Total Published Books</div>
          <div className="text-2xl font-serif font-bold text-amber-300">142</div>
        </div>
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
          <div className="text-xs font-mono text-zinc-400">Pending Creator Apps</div>
          <div className="text-2xl font-serif font-bold text-amber-400">
            {monetizationApps.filter(a => a.status === "pending").length}
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/40 to-black border border-amber-500/30 space-y-1">
          <div className="text-xs font-mono text-amber-400">Platform Revenue (MTD)</div>
          <div className="text-2xl font-serif font-bold text-amber-200">₹48,250</div>
        </div>
      </div>

      {/* Applications Moderation Table */}
      <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
        <h3 className="text-xl font-serif font-bold text-amber-200">Monetization Applications</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="border-b border-zinc-800 text-amber-400 uppercase">
              <tr>
                <th className="p-3">Applicant</th>
                <th className="p-3">Sample Work</th>
                <th className="p-3">Gateway & Detail</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {monetizationApps.map((app) => (
                <tr key={app.id} className="hover:bg-zinc-950/40">
                  <td className="p-3">
                    <div className="font-bold text-amber-200">{app.authorName}</div>
                    <div className="text-zinc-500 text-[10px]">{app.email}</div>
                  </td>
                  <td className="p-3 text-zinc-300 max-w-xs">{app.sampleWork}</td>
                  <td className="p-3 text-zinc-400">
                    <div>{app.payoutGateway}</div>
                    <div className="text-amber-300 text-[10px]">{app.payoutDetail}</div>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      app.status === "approved" ? "bg-emerald-500/20 text-emerald-400" :
                      app.status === "rejected" ? "bg-red-500/20 text-red-400" : "bg-amber-500/20 text-amber-300"
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {app.status === "pending" ? (
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleApprove(app.id)}
                          className="p-1.5 rounded bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                          title="Approve Author"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleReject(app.id)}
                          className="p-1.5 rounded bg-red-500/20 text-red-300 hover:bg-red-500/30"
                          title="Reject Application"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-zinc-500">Processed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </section>
  );
};
