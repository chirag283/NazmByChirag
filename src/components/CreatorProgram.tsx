import React, { useState } from "react";
import { CreatorApplication } from "../types";
import { DollarSign, Award, CheckCircle2, AlertCircle, ShieldCheck, CreditCard, Sparkles, TrendingUp, Download } from "lucide-react";

export const CreatorProgram: React.FC = () => {
  const [applicantName, setApplicantName] = useState("Chirag Jangid");
  const [email, setEmail] = useState("chirag2002jangid@gmail.com");
  const [bio, setBio] = useState("Poet and author with 10+ published Nazms and technical blogs.");
  const [payoutMethod, setPayoutMethod] = useState<"Razorpay" | "Stripe" | "UPI">("Razorpay");
  const [payoutDetail, setPayoutDetail] = useState("chirag@upi");
  const [applied, setApplied] = useState(false);
  const [readerTipAmount, setReaderTipAmount] = useState(100);
  const [tipSuccess, setTipSuccess] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
  };

  const handleSendTip = () => {
    setTipSuccess(true);
    setTimeout(() => setTipSuccess(false), 4000);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white space-y-12">
      
      {/* Header */}
      <div className="pb-6 border-b border-amber-500/20 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-2">
          <DollarSign className="w-3.5 h-3.5 text-amber-400" />
          <span>Sustainable Monetization Ecosystem</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
          CREATOR MONETIZATION PROGRAM
        </h2>
        <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
          Monetize high-quality literature through verified reader time, community tipping, membership subscriptions, and direct marketplace sales.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="p-6 rounded-3xl bg-zinc-900/80 border border-amber-500/30 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
            <Award className="w-5 h-5 text-amber-400" />
          </div>
          <h3 className="text-lg font-serif font-bold text-amber-200">Quality-Based Earnings</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Earnings are determined by quality score, reader retention, verified reads, and community ratings — preventing low-quality spam.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-zinc-900/80 border border-amber-500/30 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-amber-400" />
          </div>
          <h3 className="text-lg font-serif font-bold text-amber-200">Reader Tipping & Patronage</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Readers can directly tip poets and authors via Razorpay, Stripe, or UPI for exceptional Nazms and books.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-zinc-900/80 border border-amber-500/30 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
          </div>
          <h3 className="text-lg font-serif font-bold text-amber-200">Admin Approval & Security</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Rigorous spam detection and admin verification ensure transparent payouts directly to your bank account.
          </p>
        </div>

      </div>

      {/* Creator Monetization Application Form & Payouts Setup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Application Form */}
        <div className="lg:col-span-7 p-8 rounded-3xl bg-zinc-900 border border-amber-500/30 space-y-6">
          <div>
            <h3 className="text-2xl font-serif font-bold text-amber-200">Apply for Author Monetization</h3>
            <p className="text-xs text-zinc-400 mt-1">Submit your portfolio to unlock reader tips, paid books, and subscription revenue.</p>
          </div>

          {applied ? (
            <div className="p-6 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-200 space-y-2">
              <div className="flex items-center gap-2 font-serif font-bold text-base text-amber-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Application Submitted Successfully!</span>
              </div>
              <p className="text-xs text-zinc-300">
                Your application (ID: <strong>CR-{Date.now().toString().slice(-6)}</strong>) is currently under review by NazmVerse Admin (Chirag Jangid). You will receive approval status within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleApply} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-amber-400 mb-1">Author Name</label>
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-amber-400 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-amber-400 mb-1">Payout Gateway</label>
                  <select
                    value={payoutMethod}
                    onChange={(e: any) => setPayoutMethod(e.target.value)}
                    className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100"
                  >
                    <option value="Razorpay">Razorpay (India)</option>
                    <option value="Stripe">Stripe (Global)</option>
                    <option value="UPI">UPI Direct ID</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-amber-400 mb-1">Payout Address / UPI ID</label>
                  <input
                    type="text"
                    required
                    value={payoutDetail}
                    onChange={(e) => setPayoutDetail(e.target.value)}
                    placeholder="e.g. chirag@upi or acct_123"
                    className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-amber-400 mb-1">Literary Bio & Experience</label>
                <textarea
                  rows={3}
                  required
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold text-xs shadow-lg hover:scale-[1.01] transition-all cursor-pointer"
              >
                Submit Monetization Request
              </button>
            </form>
          )}

        </div>

        {/* Simulated Tipping / Patronage Widget */}
        <div className="lg:col-span-5 p-8 rounded-3xl bg-gradient-to-br from-amber-950/40 via-zinc-900 to-black border border-amber-500/30 space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-serif font-bold text-amber-200">Support Author (Chirag Jangid)</h3>
            <p className="text-xs text-zinc-400">Send a direct tip to appreciate poetry or books.</p>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-mono text-amber-400">Select Tip Amount (INR ₹)</label>
            <div className="grid grid-cols-4 gap-2">
              {[50, 100, 250, 500].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setReaderTipAmount(amt)}
                  className={`py-2 rounded-xl text-xs font-bold font-mono transition-all ${
                    readerTipAmount === amt
                      ? "bg-amber-500 text-black shadow-md shadow-amber-500/20"
                      : "bg-zinc-950 text-amber-300 border border-zinc-800"
                  }`}
                >
                  ₹{amt}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSendTip}
            className="w-full py-3 rounded-full bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <CreditCard className="w-4 h-4" />
            <span>Tip ₹{readerTipAmount} via Razorpay / Stripe</span>
          </button>

          {tipSuccess && (
            <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono text-center animate-fadeIn">
              ✨ Thank you! Receipt generated for ₹{readerTipAmount} tip.
            </div>
          )}

          <div className="pt-4 border-t border-zinc-800 text-[11px] font-mono text-zinc-400 space-y-1">
            <div>Verified Gateway: Razorpay & Stripe Payouts</div>
            <div>Fraud Prevention: Enabled (Strict Quality Score)</div>
          </div>
        </div>

      </div>

    </section>
  );
};
