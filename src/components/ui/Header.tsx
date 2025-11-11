"use client";

import { useState } from "react";
import { APP_NAME } from "~/lib/constants";
import sdk from "@farcaster/miniapp-sdk";
import { useMiniApp } from "@neynar/react";

type HeaderProps = {
  neynarUser?: {
    fid: number;
    score: number;
  } | null;
};

export function Header({ neynarUser }: HeaderProps) {
  const { context } = useMiniApp();
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  return (
    <div className="relative">
      {/* Premium Header with Gradient */}
      <div className="mt-4 mb-6 mx-4 px-6 py-4 bg-gradient-to-r from-gray-900 via-blue-950 to-gray-900 rounded-2xl flex items-center justify-between border border-blue-500/20 shadow-lg shadow-blue-500/10">
        <div>
          <h1 className="text-xl font-bold text-white tracking-wide">{APP_NAME}</h1>
          <p className="text-xs text-blue-300 mt-0.5">Create Beautiful Profile Cards</p>
        </div>
        {context?.user && (
          <div 
            className="cursor-pointer group"
            onClick={() => {
              setIsUserDropdownOpen(!isUserDropdownOpen);
            }}
          >
            {context.user.pfpUrl && (
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur opacity-75 group-hover:opacity-100 transition"></div>
                <img 
                  src={context.user.pfpUrl} 
                  alt="Profile" 
                  className="relative w-12 h-12 rounded-full border-2 border-blue-400/50 transition-transform group-hover:scale-105"
                />
              </div>
            )}
          </div>
        )}
      </div>
      {context?.user && (
        <>      
          {isUserDropdownOpen && (
            <div className="absolute top-full right-0 z-50 w-64 mt-1 mx-4 bg-gray-900 rounded-2xl shadow-2xl border border-blue-500/30 backdrop-blur-xl">
              <div className="p-4 space-y-3">
                <div className="text-right border-b border-blue-500/20 pb-3">
                  <h3 
                    className="font-bold text-base text-white hover:text-blue-400 cursor-pointer inline-block transition"
                    onClick={() => sdk.actions.viewProfile({ fid: context.user.fid })}
                  >
                    {context.user.displayName || context.user.username}
                  </h3>
                  <p className="text-sm text-blue-300 mt-1">
                    @{context.user.username}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    FID: {context.user.fid}
                  </p>
                  {neynarUser && (
                    <p className="text-xs text-gray-400 mt-1">
                      Score: {neynarUser.score}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
