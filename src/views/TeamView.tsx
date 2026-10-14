import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, 
  ShieldCheck, 
  Award, 
  Building2, 
  CheckCircle2, 
  PhoneCall, 
  ArrowRight,
  Sparkles,
  MapPin,
  Cpu
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { TeamMemberCard } from '../components/TeamMemberCard';
import { TeamMember } from '../types';

interface TeamViewProps {
  onSelectTab: (tab: string, subCategory?: string) => void;
  onRequestConsultation: (initialCategory?: string) => void;
}

export const TeamView: React.FC<TeamViewProps> = ({
  onSelectTab,
  onRequestConsultation
}) => {
  const { teamMembers, loading, settings } = useCms();
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');

  // Update page title and meta description dynamically
  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Our Team | Mega Lux International Security Systems LLC Dubai';

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Meet the certified security engineers, lighting designers, and leadership team behind Mega Lux International Security Systems LLC in Dubai, UAE.'
      );
    }

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) {
        metaDesc.setAttribute('content', originalDesc);
      }
    };
  }, []);

  // Department filter list (only displayed if there are multiple genuine departments)
  const departments = useMemo(() => {
    const set = new Set<string>();
    teamMembers.forEach((m) => {
      if (m.department && m.department.trim() !== '') {
        set.add(m.department.trim());
      }
    });
    return Array.from(set);
  }, [teamMembers]);

  // Filtered members list
  const filteredMembers = useMemo(() => {
    if (selectedDepartment === 'all') return teamMembers;
    return teamMembers.filter(
      (m) => (m.department || '').trim().toLowerCase() === selectedDepartment.toLowerCase()
    );
  }, [teamMembers, selectedDepartment]);

  return (
    <div className="space-y-12 sm:space-y-16 py-8 pb-20">
      {/* 1. Hero Page Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 relative overflow-hidden shadow-xl">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 rounded-full bg-[#FFE500]/10 blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FFE500] text-black text-xs font-black uppercase tracking-wider font-mono shadow-xs">
              <Users className="w-3.5 h-3.5" />
              <span>Leadership & Engineering Specialists</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 font-display tracking-tight leading-tight">
              Our Team
            </h1>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Meet the certified security engineers, architectural lighting designers, and operational leadership behind <strong className="text-slate-950">Mega Lux International Security Systems LLC</strong>. Based in Dubai, our multidisciplinary specialists deliver consultant-approved perimeter protection, urban amenities, and turnkey infrastructure solutions across the United Arab Emirates and Middle East.
            </p>

            {/* Trust Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Certified System Engineers</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800">
                <ShieldCheck className="w-4 h-4 text-[#FFE500] fill-black" />
                <span>Middle East Site Experience</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800">
                <Building2 className="w-4 h-4 text-slate-700" />
                <span>Dubai Headquartered</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Team Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Optional Department Filter (Only if 2+ departments exist) */}
        {departments.length > 1 && (
          <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mr-2">
              Filter:
            </span>
            <button
              onClick={() => setSelectedDepartment('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedDepartment === 'all'
                  ? 'bg-slate-950 text-[#FFE500] shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              All Departments ({teamMembers.length})
            </button>
            {departments.map((dept) => {
              const deptCount = teamMembers.filter(
                (m) => (m.department || '').trim().toLowerCase() === dept.toLowerCase()
              ).length;
              return (
                <button
                  key={dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedDepartment.toLowerCase() === dept.toLowerCase()
                      ? 'bg-slate-950 text-[#FFE500] shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {dept} ({deptCount})
                </button>
              );
            })}
          </div>
        )}

        {/* Loading State */}
        {loading && teamMembers.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-4 space-y-4 animate-pulse">
                <div className="h-56 sm:h-60 bg-slate-200 rounded-2xl w-full" />
                <div className="h-4 bg-slate-200 rounded w-1/3" />
                <div className="h-6 bg-slate-200 rounded w-3/4" />
                <div className="h-10 bg-slate-100 rounded w-full" />
              </div>
            ))}
          </div>
        ) : filteredMembers.length > 0 ? (
          /* Responsive Team Members Layout */
          <div>
            {filteredMembers.length === 1 ? (
              /* Single member: Centered balanced card (no stretching) */
              <div className="flex justify-center">
                <div className="w-full max-w-[340px] sm:max-w-[360px]">
                  <TeamMemberCard member={filteredMembers[0]} />
                </div>
              </div>
            ) : filteredMembers.length === 2 ? (
              /* Two members: Centered 2-column grid */
              <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 justify-center">
                {filteredMembers.map((member) => (
                  <TeamMemberCard key={member.id} member={member} />
                ))}
              </div>
            ) : filteredMembers.length === 3 ? (
              /* Three members: Centered 3-column grid */
              <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-center">
                {filteredMembers.map((member) => (
                  <TeamMemberCard key={member.id} member={member} />
                ))}
              </div>
            ) : (
              /* 4+ members: Responsive 4-column grid with natural height matching */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {filteredMembers.map((member) => (
                  <TeamMemberCard key={member.id} member={member} />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Graceful Empty State (e.g. if department filter yields no matches) */
          <div className="text-center py-16 px-4 bg-white border border-slate-200 rounded-3xl space-y-4 shadow-sm max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-500 mx-auto flex items-center justify-center">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              No team records found
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              {selectedDepartment !== 'all' 
                ? `No active members found under the "${selectedDepartment}" department.`
                : 'Team member profiles are currently being synchronized with the central directory.'}
            </p>
            {selectedDepartment !== 'all' && (
              <button
                onClick={() => setSelectedDepartment('all')}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
              >
                View All Departments
              </button>
            )}
          </div>
        )}
      </section>

      {/* 3. Collaboration & Consultation Call-to-Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-3 text-center lg:text-left max-w-2xl relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFE500]/15 text-[#FFE500] border border-[#FFE500]/30 font-mono">
              <Sparkles className="w-3.5 h-3.5" /> Technical Collaboration
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-display">
              Work Directly With Our Dubai Engineering Desk
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Have a tender specification, architectural project drawing, or perimeter security submittal? Connect with our engineers for custom CAD layouts, photometrics, and BoQ pricing.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto relative z-10 shrink-0">
            <button
              onClick={() => onRequestConsultation()}
              className="px-6 py-3.5 rounded-xl bg-[#FFE500] hover:bg-[#F5DC00] text-black text-xs sm:text-sm font-black tracking-tight transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 border border-black/10"
            >
              <span>Request Technical Consultation</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              onClick={() => onSelectTab('contact')}
              className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-bold border border-white/15 hover:border-white/30 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-[#FFE500]" />
              <span>Contact Dubai Office</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
