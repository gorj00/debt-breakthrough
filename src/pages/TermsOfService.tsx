import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import {
  FileText,
  Scale,
  Shield,
  CreditCard,
  Users,
  AlertCircle,
  User,
  Briefcase,
  Lock,
  DollarSign,
  CheckCircle,
  Copyright,
  Database,
  Trophy,
  XCircle,
  Gavel,
  Edit,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import { cs, enUS } from "date-fns/locale";

type TermsSection = {
  title: string;
  paragraphs: string[];
  subsections: { heading: string; text: string }[];
  lists: string[][];
};

type TermsContent = {
  meta: { badge: string; title: string; lastUpdated: string };
  acknowledgment: string;
  sections: TermsSection[];
};

const SECTION_ICONS: LucideIcon[] = [
  Scale,
  User,
  Briefcase,
  Lock,
  CreditCard,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Copyright,
  Database,
  Shield,
  Shield,
  Trophy,
  Users,
  XCircle,
  Gavel,
  Edit,
  FileText,
];

const TermsOfService = () => {
  const { t, i18n } = useTranslation("terms");
  const content = t("content", { returnObjects: true }) as TermsContent;
  const dateLocale = i18n.language === "cs" ? cs : enUS;
  const lastUpdated = format(new Date(), "PPP", { locale: dateLocale });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <FileText className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">{content.meta.badge}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{content.meta.title}</h1>
            <p className="text-muted-foreground text-lg">
              {content.meta.lastUpdated} {lastUpdated}
            </p>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm space-y-8">
              {content.sections.map((section, index) => {
                const Icon = SECTION_ICONS[index] ?? FileText;
                return (
                  <section key={section.title}>
                    <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                      <Icon className="h-6 w-6 text-primary" />
                      {section.title}
                    </h2>
                    {section.paragraphs.map((paragraph, pIndex) => (
                      <p
                        key={`${section.title}-p-${pIndex}`}
                        className="text-sm text-muted-foreground leading-relaxed mb-4"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.subsections.map((sub) => (
                      <div key={sub.heading}>
                        <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">{sub.heading}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sub.text}</p>
                      </div>
                    ))}
                    {section.lists.map((items, lIndex) => (
                      <ul
                        key={`${section.title}-list-${lIndex}`}
                        className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4 mb-4"
                      >
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ))}
                  </section>
                );
              })}

              <div className="mt-12 p-6 bg-primary/10 border border-primary/20 rounded-xl">
                <p className="text-foreground font-medium">{content.acknowledgment}</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;
