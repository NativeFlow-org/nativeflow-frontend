"use client";

import { useState } from "react";
import { WalletProvider } from "@/context/WalletContext";
import Header from "@/components/Header";
import SubscribeForm from "@/components/SubscribeForm";
import MerchantDashboard from "@/components/MerchantDashboard";

type Tab = "subscribe" | "merchant";

function DashboardContent() {
  const [activeTab, setActiveTab] = useState<Tab>("subscribe");

  return (
    <>
      <Header />

      {/* Main content with top padding for fixed header */}
      <main className="flex-1 pt-20 pb-12 bg-grid">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background gradient orbs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-purple-600/20 blur-[120px]" />
            <div className="absolute -top-20 -right-40 h-96 w-96 rounded-full bg-cyan-600/15 blur-[120px]" />
            <div className="absolute top-60 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-purple-500/10 blur-[100px]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-12">
            {/* Hero Text */}
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
                <span className="text-gradient">NativeFlow</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Decentralized recurring payments on Stellar.
                <br className="hidden sm:block" />
                Subscribe, manage, and automate — all on-chain.
              </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex justify-center mb-10">
              <div className="glass-card inline-flex p-1 gap-1">
                <button
                  onClick={() => setActiveTab("subscribe")}
                  className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeTab === "subscribe"
                      ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/20"
                      : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                    Subscribe
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab("merchant")}
                  className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeTab === "merchant"
                      ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/20"
                      : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                    Merchant Portal
                  </span>
                </button>
              </div>
            </div>

            {/* Active Panel */}
            <div className="animate-fade-in" key={activeTab}>
              {activeTab === "subscribe" && <SubscribeForm />}
              {activeTab === "merchant" && <MerchantDashboard />}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 border-t border-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gradient">
                  NativeFlow
                </span>
                <span className="text-xs text-gray-600">
                  © {new Date().getFullYear()}
                </span>
              </div>
              <div className="flex items-center gap-6 text-xs text-gray-500">
                <span>Powered by Stellar Soroban</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline">Testnet</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

export default function Home() {
  return (
    <WalletProvider>
      <DashboardContent />
    </WalletProvider>
  );
}
