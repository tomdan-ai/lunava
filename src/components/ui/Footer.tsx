import React from "react";
import { Tab } from "~/components/App";

interface FooterProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  showWallet?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ activeTab, setActiveTab, showWallet = false }) => (
  <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4">
    <div className="bg-gradient-to-r from-gray-900 via-blue-950 to-gray-900 backdrop-blur-xl rounded-3xl shadow-2xl border border-blue-500/20 shadow-blue-500/10">
      <div className="flex justify-around items-center px-4 py-2">
        <button
          onClick={() => setActiveTab(Tab.Home)}
          className={`flex flex-col items-center justify-center py-3 px-6 rounded-2xl transition-all duration-200 ${
            activeTab === Tab.Home 
              ? 'bg-blue-600/30 text-white shadow-lg shadow-blue-500/20' 
              : 'text-gray-400 hover:text-blue-300 hover:bg-blue-950/30'
          }`}
        >
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-xs font-semibold tracking-wide">Home</span>
        </button>

        <button
          onClick={() => setActiveTab(Tab.Actions)}
          className={`flex flex-col items-center justify-center py-3 px-6 rounded-2xl transition-all duration-200 ${
            activeTab === Tab.Actions 
              ? 'bg-blue-600/30 text-white shadow-lg shadow-blue-500/20' 
              : 'text-gray-400 hover:text-blue-300 hover:bg-blue-950/30'
          }`}
        >
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span className="text-xs font-semibold tracking-wide">Actions</span>
        </button>

        <button
          onClick={() => setActiveTab(Tab.Context)}
          className={`flex flex-col items-center justify-center py-3 px-6 rounded-2xl transition-all duration-200 ${
            activeTab === Tab.Context 
              ? 'bg-blue-600/30 text-white shadow-lg shadow-blue-500/20' 
              : 'text-gray-400 hover:text-blue-300 hover:bg-blue-950/30'
          }`}
        >
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span className="text-xs font-semibold tracking-wide">Context</span>
        </button>

        {showWallet && (
          <button
            onClick={() => setActiveTab(Tab.Wallet)}
            className={`flex flex-col items-center justify-center py-3 px-6 rounded-2xl transition-all duration-200 ${
              activeTab === Tab.Wallet 
                ? 'bg-blue-600/30 text-white shadow-lg shadow-blue-500/20' 
                : 'text-gray-400 hover:text-blue-300 hover:bg-blue-950/30'
            }`}
          >
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            <span className="text-xs font-semibold tracking-wide">Wallet</span>
          </button>
        )}
      </div>
    </div>
  </div>
);
