import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import owinoLogo from "@/assets/owino-logo.png";
import websiteScreenshot from "@/assets/website-screenshot.png";

const heroImage = "/lovable-uploads/41de47ed-b46e-4405-af99-a79202a87dde.png";

const Marketing = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-foreground mb-2">Marketing Assets</h1>
          <p className="text-muted-foreground mb-10">Download banners for promotional use.</p>

          {/* Banner 1 */}
          <div className="mb-12">
            <h2 className="text-lg font-semibold text-foreground mb-4">Banner 1 — Hero</h2>
            <div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: "16 / 10" }}
            >
              {/* Background image */}
              <img
                src={heroImage}
                alt="Debt stress background"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Dark overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-center h-full px-8 sm:px-12 md:px-16 py-10 max-w-[55%]">
                <div className="space-y-8">
                  <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-snug">
                    Are Your Debts<br />Stressing You Out? <br />Use Owino!
                  </p>
                  <p className="text-3xl sm:text-4xl md:text-4xl lg:text-4xl font-bold text-primary">
                    Outsmart Banks!
                  </p>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white leading-tight">
                   Debts Payoff Planner<br />Save Money <span className="text-primary">&amp;</span> Time
                  </h3>
                </div>
              </div>

              {/* Logo top-left area */}
              <div className="absolute top-5 left-5 sm:top-8 sm:left-8 z-10">
                <img
                  src={owinoLogo}
                  alt="Owino logo"
                  className="w-32 h-32 sm:w-44 sm:h-44 md:w-56 md:h-56 object-contain"
                />
              </div>

              {/* Computer Screen Mockup at bottom */}
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-10 w-[45%] sm:w-[40%] md:w-[35%]">
                {/* Computer Screen Frame */}
                <div className="relative">
                  {/* Monitor Bezel - Outer Frame */}
                  <div className="bg-gradient-to-b from-gray-700 to-gray-900 rounded-t-lg rounded-b-sm p-1.5 shadow-2xl">
                    {/* Monitor Bezel - Inner Frame */}
                    <div className="bg-gray-800 rounded-t-md p-1">
                      {/* Screen Bezel - Black Border */}
                      <div className="bg-black rounded-sm overflow-hidden shadow-inner">
                        {/* Screen Glow Effect */}
                        <div className="relative bg-gray-900">
                          {/* Browser Window */}
                          <div className="bg-white shadow-lg">
                            {/* Browser Tabs Bar */}
                            <div className="bg-gray-50 border-b border-gray-200 px-2 py-1 flex items-center gap-1">
                              <div className="flex gap-1">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                              </div>
                              <div className="flex-1 flex items-center gap-1 ml-2">
                                <div className="bg-white border border-gray-300 rounded px-2 py-0.5 text-[10px] text-gray-500 flex items-center gap-1 min-w-0">
                                  <svg className="w-2.5 h-2.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                  </svg>
                                  <span className="truncate">owino.app</span>
                                </div>
                                <div className="w-3 h-3 rounded bg-gray-200 flex items-center justify-center">
                                  <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                                </div>
                              </div>
                            </div>
                            {/* Browser Toolbar */}
                            <div className="bg-white border-b border-gray-200 px-3 py-1.5 flex items-center gap-2">
                              <div className="flex gap-1">
                                <button className="p-1 hover:bg-gray-100 rounded">
                                  <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                  </svg>
                                </button>
                                <button className="p-1 hover:bg-gray-100 rounded">
                                  <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                  </svg>
                                </button>
                                <button className="p-1 hover:bg-gray-100 rounded">
                                  <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9" />
                                  </svg>
                                </button>
                              </div>
                              {/* Address Bar */}
                              <div className="flex-1 bg-gray-50 border border-gray-300 rounded-md px-3 py-1 text-[10px] text-gray-600 flex items-center gap-2">
                                <svg className="w-2.5 h-2.5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                                <span className="truncate">https://owino.app</span>
                              </div>
                            </div>
                            {/* Website Content */}
                            <div className="aspect-video bg-white overflow-hidden relative">
                              <img
                                src={websiteScreenshot}
                                alt="Website preview"
                                className="w-full h-full object-cover"
                              />
                              {/* Subtle screen reflection overlay */}
                              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Monitor Stand */}
                  <div className="flex flex-col items-center -mt-1">
                    {/* Stand Neck */}
                    <div className="w-20 h-3 bg-gradient-to-b from-gray-600 to-gray-700 rounded-t-sm"></div>
                    {/* Stand Base */}
                    <div className="w-32 h-1.5 bg-gradient-to-b from-gray-700 to-gray-800 rounded-b-lg shadow-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Banner 2 — Square */}
          <div className="mb-12">
            <h2 className="text-lg font-semibold text-foreground mb-4">Banner 2 — Square</h2>
            <div className="w-full max-w-[50%] mx-auto">
              <div
                className="relative w-full overflow-hidden"
                style={{ aspectRatio: "1 / 1" }}
              >
                {/* Background image */}
                <img
                  src={heroImage}
                  alt="Debt stress background"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/70" />

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-center h-full px-8 sm:px-12 md:px-16 py-10 max-w-[55%]">
                  <div className="space-y-8">
                    <p className="text-3xl sm:text-4xl md:text-4xl lg:text-4xl font-bold text-primary">
                      Outsmart Banks!
                    </p>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white leading-tight">
                     Debts Payoff <br /><span className="text-primary">Planner</span>
                    </h3>
                  </div>
                </div>

                {/* Logo top-left area */}
                <div className="absolute top-5 left-5 sm:top-8 sm:left-8 z-10">
                  <img
                    src={owinoLogo}
                    alt="Owino logo"
                    className="w-32 h-32 sm:w-44 sm:h-44 md:w-56 md:h-56 object-contain"
                  />
                </div>

              {/* Text at bottom-right */}
              <div className="absolute bottom-4 right-8 sm:bottom-6 sm:right-10 md:bottom-8 md:right-12 z-10">
                <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight text-right" style={{ textShadow: '2px 2px 12px rgba(0, 0, 0, 0.4), 0 0 40px rgba(0, 0, 0, 0.3)' }}>
                  Don't Stress About <span className="text-primary">Debts</span>!
                </p>
              </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Marketing;
