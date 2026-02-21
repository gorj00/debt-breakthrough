import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import owinoLogo from "@/assets/owino-logo.png";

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
              className="relative w-full overflow-hidden rounded-2xl shadow-elegant"
              style={{ aspectRatio: "16 / 9", maxHeight: 520 }}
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
                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                    End the Stress of<br />Overwhelming Debt
                  </h3>
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-primary">
                    Outsmart Banks!
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-white/80 font-medium leading-snug">
                    Debt Payoff Planner<br />Saving Money &amp; Time
                  </p>
                </div>
              </div>

              {/* Logo badge top-right */}
              <div className="absolute top-5 right-5 sm:top-8 sm:right-8 z-10">
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-primary flex items-center justify-center shadow-lg">
                  <img
                    src={owinoLogo}
                    alt="Owino logo"
                    className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain"
                  />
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
