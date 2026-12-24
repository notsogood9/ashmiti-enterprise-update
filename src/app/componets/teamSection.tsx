"use client";

import React from 'react';

const teamMembers = [
  {
    initials: "RM",
    name: "Ramnath Mishra",
    role: "Proprietor",
    bio: "Founded Ashmiti Enterprise in 2002 to deliver dependable, eco-friendly cartridge remanufacturing and B2B IT support.",
  },
  {
    initials: "SJ",
    name: "Subhash Jha",
    role: "Technical Lead",
    bio: "Leads printer diagnostics, cartridge rebuilding, and multi-cycle quality testing to meet OEM print clarity and yield.",
  },
  {
    initials: "RM",
    name: "Rishi Mishra",
    role: "Marketing Lead",
    bio: "Manages enterprise client relationships across Gujarat and pan-India, driving long-term sustainable printing partnerships.",
  },
];

export default function TeamSection() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Meet Our Team
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            The people behind your reliable printing and IT service since 2002.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="rounded-xl border border-gray-200 bg-white p-5 flex items-start gap-3.5"
            >
              <div className="w-11 h-11 rounded-full bg-green-100 text-green-700 flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                {member.initials}
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-gray-900 leading-tight">
                  {member.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-green-700 mb-1.5">
                  {member.role}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-2">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
