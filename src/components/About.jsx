// import {Ellipse262} from '../assets/images'

function About() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-16 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* First block — Tomorrow should be better */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 mb-20 md:mb-28">
          {/* Left text */}
          <div className="flex-1 order-2 md:order-1">
            <div
              className="inline-block bg-liner-to-br from-pink-50 to-white rounded-3xl px-2 pb-4"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse at top right, #fce4ec 0%, white 60%)",
              }}
            >
              <h2 className="font-display text-3xl md:text-5xl font-black text-black leading-tight">
                <span className="relative inline-block">
                  Tomorrow
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-yellow-300" />
                </span>{" "}
                should
                <br />
                be better than{" "}
                <span className="bg-green-100 rounded-full px-3 inline-block">
                  today
                </span>
              </h2>
            </div>
            <p className="mt-6 text-gray-500 text-sm md:text-base max-w-sm leading-relaxed">
              We are a team of strategists, designers communicators,
              researchers. Together, we believe that progress only happens when
              you refuse to play things safe.
            </p>
            <a
              href="#"
              className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-black group"
            >
              Read more
              <span className="w-16 h-px bg-black inline-block group-hover:w-24 transition-all duration-300" />
            </a>
          </div>

          {/* Right image */}
          <div className="relative flex-1 order-1 md:order-2 flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=600&fit=crop"
                alt="Business meeting"
                className="w-full h-full object-cover"
              />
              {/* <img src={Ellipse1} alt="" /> */}
            </div>
            {/* Red square decoration */}
            <div className="absolute top-0 right-4 md:right-0 w-12 h-12 md:w-16 md:h-16 bg-red-400 z-20" />
          </div>
        </div>

        {/* Wavy connector line */}
        <div className="hidden md:flex justify-center -my-10 relative z-10 pointer-events-none">
          <svg
            width="600"
            height="120"
            viewBox="0 0 600 120"
            className="w-full max-w-2xl opacity-60"
          >
            <path
              d="M580 10 Q500 40 400 80 Q300 120 200 80 Q100 40 20 60"
              stroke="#f87171"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Second block — See how we can help */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          {/* Left image */}
          <div className="relative flex-1 flex justify-center">
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-white shadow-xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Red triangles decoration */}
            <div className="absolute bottom-0 left-4 md:-left-4">
              <svg width="100" height="120" viewBox="0 0 100 120">
                <polygon
                  points="50,0 100,80 0,80"
                  fill="#f87171"
                  opacity="0.9"
                />
                <polygon
                  points="50,40 80,120 20,120"
                  fill="#f87171"
                  opacity="0.7"
                />
              </svg>
            </div>
          </div>

          {/* Right text */}
          <div className="flex-1">
            <h2 className="font-display text-3xl md:text-5xl font-black text-black leading-tight">
              <span className="bg-green-100 rounded-full px-3 inline-block">
                See
              </span>{" "}
              how we can
              <br />
              help you{" "}
              <span className="relative inline-block">
                progress
                <span className="absolute bottom-0 left-0 w-full h-1 bg-yellow-300" />
              </span>
            </h2>
            <p className="mt-6 text-gray-500 text-sm md:text-base max-w-sm leading-relaxed">
              We add a layer of fearless insights and action that allows change
              makers to accelerate their progress in areas such as brand, design
              digital, comms and social research.
            </p>
            <a
              href="#"
              className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-black group"
            >
              Read more
              <span className="w-16 h-px bg-black inline-block group-hover:w-24 transition-all duration-300" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
