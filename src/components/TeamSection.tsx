import React from 'react';
import { ArrowRight, Users, ShieldCheck } from 'lucide-react';
import { TeamMember } from '../types';
import { TeamMemberCard } from './TeamMemberCard';

interface TeamSectionProps {
  teamMembers: TeamMember[];
  loading?: boolean;
  onViewAllTeam: () => void;
  className?: string;
}

export const TeamSection: React.FC<TeamSectionProps> = ({
  teamMembers,
  loading = false,
  onViewAllTeam,
  className = ''
}) => {
  // If no members exist and not loading, gracefully avoid rendering an empty or broken section
  if (!loading && (!teamMembers || teamMembers.length === 0)) {
    return null;
  }

  // Skeletons when loading and no members yet
  if (loading && (!teamMembers || teamMembers.length === 0)) {
    return (
      <section className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-black bg-[#FFE500] px-3 py-1 rounded-md font-mono inline-block">
              Executive Leadership & Engineering
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-display">
              Meet Our Team
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl font-medium">
              The certified engineers, system designers, and operational leadership behind Mega Lux.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-4 space-y-4 animate-pulse">
              <div className="h-56 sm:h-60 bg-slate-200 rounded-2xl w-full" />
              <div className="h-4 bg-slate-200 rounded w-1/3" />
              <div className="h-6 bg-slate-200 rounded w-3/4" />
              <div className="h-10 bg-slate-100 rounded w-full" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  const count = teamMembers.length;
  // If there are many members, show up to 4 on the homepage with a clean "View All" link
  const displayMembers = count > 4 ? teamMembers.slice(0, 4) : teamMembers;

  return (
    <section 
      id="homepage-team-section"
      className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}
      aria-label="Meet Our Team"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FFE500] text-black text-xs font-mono font-bold uppercase tracking-wider shadow-xs">
            <Users className="w-3.5 h-3.5" />
            <span>Executive Leadership & Engineering</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 font-display tracking-tight">
            Meet Our Team
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl font-medium leading-relaxed">
            The certified security engineers, lighting specialists, and operational leadership ensuring turnkey execution and engineering compliance across the Middle East.
          </p>
        </div>

        {/* Action Button: Opens dedicated /team page */}
        <button
          id="homepage-view-all-team-btn"
          onClick={onViewAllTeam}
          className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer w-fit shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 shrink-0"
        >
          <span>View All Team Members</span>
          <ArrowRight className="w-4 h-4 text-[#FFE500]" />
        </button>
      </div>

      {/* Responsive Member Cards Container with normalized dimensions */}
      {count === 1 ? (
        /* Single Member Layout: Centered, balanced without stretching */
        <div className="flex justify-center">
          <div className="w-full max-w-[340px] sm:max-w-[360px]">
            <TeamMemberCard member={displayMembers[0]} />
          </div>
        </div>
      ) : count === 2 ? (
        /* Two Members Layout: Centered 2-column grid */
        <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 justify-center">
          {displayMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      ) : count === 3 ? (
        /* Three Members Layout: Centered 3-column grid */
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {displayMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      ) : (
        /* 4+ Members Layout: Balanced 4-column responsive grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      )}

      {/* Bottom Sub-Link if there are more members than shown */}
      {count > 4 && (
        <div className="mt-6 text-center">
          <button
            onClick={onViewAllTeam}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition-all border border-slate-200 cursor-pointer shadow-xs"
          >
            <span>Explore all {count} members of our leadership & technical team</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>
      )}
    </section>
  );
};
