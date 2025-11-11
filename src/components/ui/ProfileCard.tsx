"use client";

import { useState } from "react";

interface UserProfile {
  fid: number;
  username: string;
  display_name: string;
  pfp_url: string;
  profile: {
    bio: {
      text: string;
    };
  };
  follower_count: number;
  following_count?: number;
  verified_addresses?: {
    eth_addresses?: string[];
    sol_addresses?: string[];
  };
}

interface ProfileCardProps {
  user: UserProfile;
  className?: string;
}

export function ProfileCard({ user, className = "" }: ProfileCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <div className={`profile-card ${className} max-w-md mx-auto`}>
      {/* Main Card Container with Dark Aura */}
      <div className="relative overflow-hidden rounded-3xl shadow-2xl backdrop-blur-xl bg-gradient-to-br from-gray-900 via-blue-950 to-black border border-blue-500/20">
        
        {/* Dark Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-black opacity-95"></div>
        
        {/* Subtle Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url('${user.pfp_url}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(40px) brightness(0.8)',
          }}
        ></div>

        {/* Floating Blue Orbs for Dark Aura */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Content Container */}
        <div className="relative z-10 p-8 backdrop-blur-sm bg-white/5">
          
          {/* Profile Picture with Blue Glow Effect */}
          <div className="flex justify-center mb-6">
            <div className="relative group">
              {/* Blue Glowing Ring */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse"></div>
              
              {/* Profile Image Container */}
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500/40 shadow-2xl shadow-blue-500/50 transform transition-transform group-hover:scale-105">
                {!imageLoaded && (
                  <div className="w-full h-full bg-gradient-to-br from-blue-900 to-cyan-900 animate-pulse flex items-center justify-center">
                    <span className="text-blue-200 text-xs font-semibold">Loading...</span>
                  </div>
                )}
                <img
                  src={user.pfp_url}
                  alt={user.username}
                  className={`w-full h-full object-cover transition-opacity duration-500 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageLoaded(true)}
                />
              </div>

              {/* Verification Badge */}
              {user.verified_addresses && (
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center border-3 border-gray-900 shadow-lg shadow-blue-500/50">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Name Section */}
          <div className="text-center mb-6 space-y-2">
            <h1 className="text-3xl font-bold text-white drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              {user.display_name || user.username}
            </h1>
            <p className="text-xl text-blue-300 font-medium">
              @{user.username}
            </p>
            <div className="inline-block px-4 py-1.5 bg-blue-950/50 backdrop-blur-md rounded-full border border-blue-500/40 shadow-lg shadow-blue-500/20">
              <span className="text-sm font-semibold text-blue-200">FID: {user.fid}</span>
            </div>
          </div>

          {/* Bio Section */}
          {user.profile?.bio?.text && (
            <div className="mb-6 px-4">
              <p className="text-gray-300 text-center text-sm leading-relaxed italic">
                "{user.profile.bio.text.length > 120 
                  ? user.profile.bio.text.substring(0, 120) + '...' 
                  : user.profile.bio.text}"
              </p>
            </div>
          )}

          {/* Stats Section with Dark Blue Glass Cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-blue-950/30 backdrop-blur-md rounded-2xl p-4 border border-blue-500/30 text-center transform transition-all hover:scale-105 hover:bg-blue-900/40 hover:shadow-lg hover:shadow-blue-500/20">
              <div className="text-3xl font-bold text-blue-100 mb-1 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                {formatNumber(user.follower_count)}
              </div>
              <div className="text-xs text-blue-300 uppercase tracking-wider font-semibold">
                Followers
              </div>
            </div>

            {user.following_count && (
              <div className="bg-blue-950/30 backdrop-blur-md rounded-2xl p-4 border border-blue-500/30 text-center transform transition-all hover:scale-105 hover:bg-blue-900/40 hover:shadow-lg hover:shadow-blue-500/20">
                <div className="text-3xl font-bold text-blue-100 mb-1 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                  {formatNumber(user.following_count)}
                </div>
                <div className="text-xs text-blue-300 uppercase tracking-wider font-semibold">
                  Following
                </div>
              </div>
            )}
          </div>

          {/* Verified Badges */}
          {user.verified_addresses && (
            <div className="flex gap-3 justify-center mb-6 flex-wrap">
              {user.verified_addresses.eth_addresses && user.verified_addresses.eth_addresses.length > 0 && (
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 backdrop-blur-md rounded-full border border-blue-400/40 shadow-lg shadow-blue-500/20">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>
                  <span className="text-sm font-semibold text-blue-200">ETH</span>
                </div>
              )}
              {user.verified_addresses.sol_addresses && user.verified_addresses.sol_addresses.length > 0 && (
                <div className="flex items-center gap-2 px-4 py-2 bg-cyan-600/20 backdrop-blur-md rounded-full border border-cyan-400/40 shadow-lg shadow-cyan-500/20">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
                  <span className="text-sm font-semibold text-cyan-200">SOL</span>
                </div>
              )}
            </div>
          )}

          {/* Action Button */}
          <button className="w-full bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-700 hover:from-blue-700 hover:via-cyan-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-2xl shadow-xl shadow-blue-500/30 transform transition-all duration-200 hover:scale-105 active:scale-95 hover:shadow-2xl hover:shadow-blue-500/50">
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
              </svg>
              View on Farcaster
            </span>
          </button>

          {/* Footer Badge */}
          <div className="flex items-center justify-center gap-2 mt-6 text-blue-300/70 text-xs">
            <div className="w-3 h-3 bg-blue-500 rounded-sm shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
            <span className="font-medium">Powered by Farcaster</span>
          </div>
        </div>
      </div>
    </div>
  );
}