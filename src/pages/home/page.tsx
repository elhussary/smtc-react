import React from "react";
import { Link } from "react-router-dom";
import { INDUSTRIES, CAPABILITIES } from "@/constants/constants";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1565439320953-659129df833d?q=80&w=1920&auto=format&fit=crop"
            alt="CNC Machine Close-up"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6">
              Precision Engineering,{" "}
              <span className="text-red-500">Swiss Standards.</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed font-light">
              Delivering high-volume, tight-tolerance Swiss-type CNC
              manufacturing solutions for the world's most demanding engineering
              sectors.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/quote"
                className="bg-red-600 text-white px-8 py-4 rounded-sm font-semibold text-lg hover:bg-red-700 transition-all text-center shadow-lg"
              >
                Upload Your Drawings
              </Link>
              <Link
                to="/industries"
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-sm font-semibold text-lg hover:bg-white hover:text-slate-900 transition-all text-center"
              >
                Explore Industries
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <svg
            className="w-6 h-6 text-white opacity-50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all">
            <div className="text-slate-800 font-bold text-xl tracking-widest">
              ISO 9001:2015
            </div>
            <div className="text-slate-800 font-bold text-xl tracking-widest">
              CERTIFIED QUALITY
            </div>
            <div className="text-slate-800 font-bold text-xl tracking-widest">
              25+ YEARS EXP
            </div>
            <div className="text-slate-800 font-bold text-xl tracking-widest">
              GLOBAL EXPORT
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-red-600 uppercase tracking-widest mb-3">
              Core Expertise
            </h2>
            <h3 className="text-4xl font-bold text-slate-900">
              Engineered for Excellence
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {CAPABILITIES.map((cap, i) => (
              <div
                key={i}
                className="p-8 border border-slate-100 rounded-sm hover:border-red-100 hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-red-50 rounded-sm flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors">
                  <svg
                    className="w-6 h-6 text-red-600 group-hover:text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={cap.icon}
                    />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">
                  {cap.title}
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Industries Preview */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-red-500 uppercase tracking-widest mb-3">
                Global Markets
              </h2>
              <h3 className="text-4xl font-bold">Industries We Serve</h3>
              <p className="text-slate-400 mt-4 text-lg">
                Supporting complex engineering requirements across specialized
                sectors with high-repeatability manufacturing.
              </p>
            </div>
            <Link
              to="/industries"
              className="text-red-500 font-semibold hover:text-red-400 flex items-center group"
            >
              View All Industries
              <svg
                className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES.slice(0, 4).map((ind) => (
              <div key={ind.id} className="relative group overflow-hidden h-96">
                <img
                  src={ind.image}
                  alt={ind.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8">
                  <h4 className="text-2xl font-bold mb-2">{ind.title}</h4>
                  <p className="text-sm text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    {ind.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-red-600 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-red-700/30 skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Scale Your Production?
              </h2>
              <p className="text-red-100 text-xl font-light leading-relaxed">
                Connect with our engineering team today for a technical
                feasibility review and competitive quotation.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <Link
                to="/quote"
                className="bg-white text-red-600 px-10 py-5 rounded-sm font-bold text-xl hover:bg-slate-50 transition-all shadow-2xl"
              >
                Get a Quotation Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
