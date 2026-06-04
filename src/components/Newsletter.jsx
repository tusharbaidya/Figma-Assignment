function Newsletter() {
  return (
    <section className="bg-[#d8ede6] py-20 md:py-32 px-6 text-center relative overflow-hidden">
      {/* Arrow doodles */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 pointer-events-none">
        <svg width="180" height="90" viewBox="0 0 180 90">
          <path d="M150 8 Q90 18 65 58" stroke="#f87171" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M35 48 Q50 65 65 58 Q52 46 58 33" stroke="#f87171" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M80 8 Q100 18 115 58" stroke="#f87171" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M85 48 Q100 63 115 58 Q103 46 108 33" stroke="#f87171" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Purple blob right */}
      <div className="absolute right-6 md:right-12 bottom-8 pointer-events-none">
        <div className="w-16 h-20 md:w-24 md:h-28 bg-purple-600 rounded-tl-full rounded-br-full" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10 pt-6">
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-black leading-tight">
          Subscribe to<br />our newsletter
        </h2>
        <p className="mt-4 text-gray-600 text-sm md:text-base">
          To make your stay special and even more memorable
        </p>
        <div className="mt-8">
          <button className="bg-black text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors duration-200">
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
