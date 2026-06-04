import { Link, useLocation } from "react-router-dom";
import { CreditCard, User, Shield, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

const settingsNavItems = [
  {
    titleKey: "sidebar.profile" as const,
    descriptionKey: "sidebar.profileDescription" as const,
    href: "/settings/profile",
    icon: User,
    menuVisible: true,
  },
  {
    titleKey: "sidebar.billing" as const,
    descriptionKey: "sidebar.billingDescription" as const,
    href: "/settings/billing",
    icon: CreditCard,
    menuVisible: true,
  },
  {
    titleKey: "sidebar.security" as const,
    descriptionKey: "sidebar.securityDescription" as const,
    href: "/settings/security",
    icon: Shield,
    menuVisible: true,
  },
];

const SettingsSidebar = () => {
  const { t } = useTranslation("settings");
  const location = useLocation();

  return (
    <aside className="w-full lg:w-72 shrink-0">
      <div className="sticky top-28">
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-elegant">
          <div className="p-6 border-b border-border bg-gradient-to-br from-primary/5 to-transparent">
            <h2 className="text-lg font-semibold text-foreground">{t("sidebar.title")}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t("sidebar.subtitle")}</p>
          </div>

          <nav className="p-3">
            <ul className="space-y-1">
              {settingsNavItems.filter((item) => item.menuVisible).map((item) => {
                const isActive = location.pathname === item.href;
                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                        isActive
                          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                          : "hover:bg-muted text-foreground",
                      )}
                    >
                      <div
                        className={cn(
                          "p-2 rounded-lg transition-colors",
                          isActive ? "bg-primary-foreground/20" : "bg-muted group-hover:bg-background",
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={cn(
                            "font-medium text-sm",
                            isActive ? "text-primary-foreground" : "text-foreground",
                          )}
                        >
                          {t(item.titleKey)}
                        </p>
                        <p
                          className={cn(
                            "text-xs truncate",
                            isActive ? "text-primary-foreground/70" : "text-muted-foreground",
                          )}
                        >
                          {t(item.descriptionKey)}
                        </p>
                      </div>
                      <ChevronRight
                        className={cn(
                          "h-4 w-4 transition-transform",
                          isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:translate-x-1",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </aside>
  );
};

export default SettingsSidebar;
