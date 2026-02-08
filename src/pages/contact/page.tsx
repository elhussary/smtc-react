import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-slate-900 mb-6">
              Contact Engineering
            </h1>
            <p className="text-xl text-slate-600 font-light">
              Connect with our technical support team for inquiries regarding
              production capacity, technical feasibility, or logistics.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">
                Global Headquarters
              </h2>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="text-red-600 mt-1">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Location</h4>
                    <p className="text-slate-600">
                      SMTC Industrial Complex, High-Tech Manufacturing Zone
                    </p>
                    <p className="text-slate-600">
                      Regional Gateway City, Global Hub
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="text-red-600 mt-1">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Email</h4>
                    <p className="text-slate-600">
                      Engineering: engineering@smtc-precision.com
                    </p>
                    <p className="text-slate-600">
                      Sales: info@smtc-precision.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="text-red-600 mt-1">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Business Hours</h4>
                    <p className="text-slate-600">
                      Mon - Fri: 08:00 - 18:00 (GMT+3)
                    </p>
                    <p className="text-slate-600">
                      Manufacturing: 24/7 Operations
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 border border-slate-100 shadow-xl rounded-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                General Inquiry
              </h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full border border-slate-200 rounded-sm px-4 py-2 focus:border-red-600 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full border border-slate-200 rounded-sm px-4 py-2 focus:border-red-600 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full border border-slate-200 rounded-sm px-4 py-2 focus:border-red-600 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full border border-slate-200 rounded-sm px-4 py-2 focus:border-red-600 outline-none transition-colors resize-none"
                  ></textarea>
                </div>
                <button className="w-full bg-slate-900 text-white font-bold py-3 rounded-sm hover:bg-slate-800 transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
