import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import owinoLogo from "@/assets/owino-logo.png";
import websiteScreenshot from "@/assets/website-screenshot.png";
import { useTranslation } from "react-i18next";

const heroImage = "/lovable-uploads/41de47ed-b46e-4405-af99-a79202a87dde.png";

const Marketing = () => {
  const { t } = useTranslation("landing");

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-foreground mb-2">{t("marketing.title")}</h1>
          <p className="text-muted-foreground mb-10">{t("marketing.subtitle")}</p>

          <div className="mb-12">
            <h2 className="text-lg font-semibold text-foreground mb-4">{t("marketing.banner1")}</h2>
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16 / 10" }}>
              <img
                src={heroImage}
                alt="Debt stress background"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

              <div className="relative z-10 flex flex-col justify-center h-full px-8 sm:px-12 md:px-16 py-10 max-w-[55%]">
                <div className="space-y-8">
                  <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-snug whitespace-pre-line">
                    {t("marketing.headline")}
                  </p>
                  <p className="text-3xl sm:text-4xl md:text-4xl lg:text-4xl font-bold text-primary">
                    {t("marketing.tagline")}
                  </p>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white leading-tight whitespace-pre-line">
                    {t("marketing.subheadline")}
                  </h3>
                </div>
              </div>

              <div className="absolute top-5 left-5 sm:top-8 sm:left-8 z-10">
                <img
                  src={owinoLogo}
                  alt="Owino logo"
                  className="w-32 h-32 sm:w-44 sm:h-44 md:w-56 md:h-56 object-contain"
                />
              </div>

              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-10 w-[45%] sm:w-[40%] md:w-[35%]">
                <div className="relative">
                  <div className="bg-gradient-to-b from-gray-700 to-gray-900 rounded-t-lg rounded-b-sm p-1.5 shadow-2xl">
                    <div className="bg-gray-800 rounded-t-md p-1">
                      <div className="bg-black rounded-sm overflow-hidden shadow-inner">
                        <div className="relative bg-gray-900">
                          <div className="bg-white shadow-lg">
                            <div className="bg-gray-50 border-b border-gray-200 px-2 py-1 flex items-center gap-1">
                              <div className="flex gap-1">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                              </div>
                              <div className="flex-1 flex items-center gap-1 ml-2">
                                <div className="bg-white border border-gray-300 rounded px-2 py-0.5 text-[10px] text-gray-500 flex items-center gap-1 min-w-0">
                                  <svg
                                    className="w-2.5 h-2.5 text-gray-400 flex-shrink-0"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                    />
                                  </svg>
                                  <span className="truncate">owino.app</span>
                                </div>
                              </div>
                            </div>
                            <div className="aspect-video bg-white overflow-hidden relative">
                              <img
                                src={websiteScreenshot}
                                alt="Website preview"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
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
