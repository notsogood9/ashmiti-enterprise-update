export default function Stats() {
  const currentYear = new Date().getFullYear();
  const years = Math.max(currentYear - 2002, 0);

  return (
    <section aria-label="Company statistics" className="py-5 sm:py-8 bg-green-600">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-4 gap-1 sm:gap-6 md:gap-10 text-center text-white">
          <div className="space-y-1 sm:space-y-2 px-0.5 sm:px-4 py-1 sm:py-2">
            <div className="flex justify-center" aria-hidden="true">
              <svg className="w-5 h-5 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="6" />
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
              </svg>
            </div>
            <dd className="font-heading font-normal text-2xl sm:text-4xl md:text-5xl leading-tight">{years}+</dd>
            <dt className="text-[10px] sm:text-sm md:text-base text-white/90 leading-tight sm:leading-snug">Years of Excellence</dt>
          </div>

          <div className="space-y-1 sm:space-y-2 px-0.5 sm:px-4 py-1 sm:py-2">
            <div className="flex justify-center" aria-hidden="true">
              <svg className="w-5 h-5 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <dd className="font-heading font-normal text-2xl sm:text-4xl md:text-5xl leading-tight">10+</dd>
            <dt className="text-[10px] sm:text-sm md:text-base text-white/90 leading-tight sm:leading-snug">Team Members</dt>
          </div>

          <div className="space-y-1 sm:space-y-2 px-0.5 sm:px-4 py-1 sm:py-2">
            <div className="flex justify-center" aria-hidden="true">
              <svg className="w-5 h-5 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
            </div>
            <dd className="font-heading font-normal text-2xl sm:text-4xl md:text-5xl leading-tight">2000+</dd>
            <dt className="text-[10px] sm:text-sm md:text-base text-white/90 leading-tight sm:leading-snug">Projects Delivered</dt>
          </div>

          <div className="space-y-1 sm:space-y-2 px-0.5 sm:px-4 py-1 sm:py-2">
            <div className="flex justify-center" aria-hidden="true">
              <svg className="w-5 h-5 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <dd className="font-heading font-normal text-2xl sm:text-4xl md:text-5xl leading-tight">5+</dd>
            <dt className="text-[10px] sm:text-sm md:text-base text-white/90 leading-tight sm:leading-snug">States Served</dt>
          </div>
        </dl>
      </div>
    </section>
  );
}
