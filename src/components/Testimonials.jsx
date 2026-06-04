const testimonialPhotos = [
  {
    src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&h=120&fit=crop&crop=face",
    cls: "w-16 h-16 md:w-20 md:h-20 absolute -top-6 left-4",
  },
  {
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&h=120&fit=crop&crop=face",
    cls: "w-9 h-9 md:w-11 md:h-11 absolute top-16 -left-4",
  },
  {
    src: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=120&h=120&fit=crop&crop=face",
    cls: "w-9 h-9 md:w-11 md:h-11 absolute bottom-8 left-6",
  },
  {
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face",
    cls: "w-20 h-20 md:w-28 md:h-28 absolute -top-8 left-24",
  },
  {
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face",
    cls: "w-16 h-16 md:w-20 md:h-20 absolute top-4 right-24",
  },
  {
    src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop&crop=face",
    cls: "w-16 h-16 md:w-20 md:h-20 absolute -top-4 right-4",
  },
  {
    src: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=120&h=120&fit=crop&crop=face",
    cls: "w-11 h-11 md:w-14 md:h-14 absolute top-20 -right-4",
  },
  {
    src: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&crop=face",
    cls: "w-20 h-20 md:w-28 md:h-28 absolute -bottom-4 right-6",
  },
];

function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-white px-4">
      <div className="max-w-5xl mx-auto border-2 border-purple-500 rounded-2xl relative py-14 px-6 md:px-32">
        {/* Floating avatars — only on larger screens */}
        {testimonialPhotos.map((p, i) => (
          <div
            key={i}
            className={`${p.cls} rounded-full overflow-hidden border-4 border-white shadow-md hidden md:block z-20`}
          >
            <img src={p.src} alt={`reviewer-${i}`} className="w-full h-full object-cover" />
          </div>
        ))}

        {/* Mobile avatars row */}
        <div className="flex md:hidden justify-center gap-3 mb-8 flex-wrap">
          {testimonialPhotos.slice(0, 5).map((p, i) => (
            <div key={i} className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow">
              <img src={p.src} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        {/* Centered content */}
        <div className="text-center relative z-10">
          <h2 className="font-display text-2xl md:text-4xl font-black text-black mb-8 leading-tight">
            What our customer says{" "}
            <span className="relative inline-block">
              About Us
              <span className="absolute bottom-0 left-0 w-full h-1 bg-yellow-300" />
            </span>
          </h2>

          <div className="bg-gray-50 rounded-2xl p-6 md:p-10 text-gray-600 text-sm md:text-base leading-relaxed relative max-w-lg mx-auto">
            <span className="absolute top-4 left-5 text-5xl text-gray-300 font-serif leading-none">"</span>
            <p className="mt-4 px-2">
              Elementum delivered the site within the timeline as they
              requested. In the end, the client found a 50% increase in traffic
              within days since its launch. They also had an impressive ability
              to use technologies that the company hasn't used, which have also
              proved to be easy to use and reliable.
            </p>
            <span className="absolute bottom-2 right-5 text-5xl text-gray-300 font-serif leading-none">"</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
