import React, { useState } from 'react';
import { ShieldCheck, User, MapPin, Award } from 'lucide-react';
import { TeamMember } from '../types';

interface TeamMemberCardProps {
  member: TeamMember;
  className?: string;
  isCompact?: boolean;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  member,
  className = '',
  isCompact = false
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const cleanName = (member.name || '').trim();
  const cleanDesignation = (member.designation || '').trim();
  const cleanAbout = (member.short_about || '').trim();

  // Extract clean initials from name (e.g., "Satish Kumar" -> "SK")
  const initials = cleanName
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part.charAt(0).toUpperCase())
    .join('') || 'ML';

  const hasImage = Boolean(member.image && member.image.trim() !== '' && !imageError);

  return (
    <article 
      className={`group relative flex flex-col h-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 hover:border-slate-950/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden ${className}`}
    >
      {/* 1. Profile Image Container with normalized, balanced height */}
      <div className={`relative ${isCompact ? 'h-48 sm:h-52' : 'h-56 sm:h-60'} w-full overflow-hidden bg-slate-950 shrink-0`}>
        {hasImage ? (
          <>
            {/* Loading placeholder skeleton while image loads */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-slate-900 animate-pulse flex items-center justify-center">
                <div className="w-9 h-9 rounded-full border-2 border-[#FFE500]/40 border-t-[#FFE500] animate-spin" />
              </div>
            )}
            <img
              src={member.image}
              alt={cleanName ? `${cleanName} - ${cleanDesignation || 'Mega Lux Team Member'}` : 'Mega Lux Team Member'}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              className={`w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {/* Elegant gradient overlay at bottom of photo */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />
          </>
        ) : (
          /* Graceful Fallback (Never show broken image icon) */
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6 text-center relative overflow-hidden">
            {/* Decorative background grid */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFE500_1px,transparent_1px)] [background-size:16px_16px]" />
            
            <div className="relative w-16 h-16 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <span className="text-xl font-black text-[#FFE500] font-mono tracking-widest">
                {initials}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono font-medium text-slate-300">
              <User className="w-3.5 h-3.5 text-[#FFE500]" />
              <span>Certified Team</span>
            </div>
          </div>
        )}

        {/* Security / Engineering Quality Badge */}
        <div className="absolute top-3 right-3 z-10">
          <span 
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-[#FFE500] border border-white/15 shadow-sm"
            title="Mega Lux Certified Personnel"
          >
            <ShieldCheck className="w-3 h-3 text-[#FFE500]" />
            <span>Verified</span>
          </span>
        </div>

        {/* Location badge on photo */}
        <div className="absolute top-3 left-3 z-10">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-black/60 backdrop-blur-md text-slate-200 border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Dubai, UAE</span>
          </span>
        </div>
      </div>

      {/* 2. Content Details (Normalized height, balanced spacing, no clipping) */}
      <div className={`flex flex-col flex-1 justify-between ${isCompact ? 'p-4 sm:p-5' : 'p-5 sm:p-5.5'} space-y-3`}>
        <div className="space-y-2">
          {/* Professional Designation Badge */}
          {cleanDesignation && (
            <div className="inline-block">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono font-black uppercase tracking-wider bg-[#FFE500] text-slate-950 border border-black/10 shadow-2xs">
                {cleanDesignation}
              </span>
            </div>
          )}

          {/* Full Name */}
          <h3 className="text-lg sm:text-xl font-black text-slate-950 font-display tracking-tight leading-snug group-hover:text-black transition-colors break-words">
            {cleanName}
          </h3>

          {/* Short Professional Introduction (when available) */}
          {cleanAbout && (
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal pt-0.5 line-clamp-3 break-words">
              {cleanAbout}
            </p>
          )}
        </div>

        {/* 3. Subtle Bottom Accent */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <span className="flex items-center gap-1.5 font-medium text-slate-600">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFE500]" />
            <span>Mega Lux Dubai</span>
          </span>
          <span className="text-slate-400 group-hover:text-slate-900 transition-colors font-medium">
            Engineering Desk
          </span>
        </div>
      </div>
    </article>
  );
};
