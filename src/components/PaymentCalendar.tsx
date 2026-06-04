import React, { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Zap,
  CircleCheck,
  AlertTriangle,
  Plus,
  Clock,
  Calendar as CalendarIcon,
  ExternalLink,
  Loader2,
  Unlink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import {
  apiService,
  ECalendarSyncStatus,
  EDebtPlanHorizon,
  type CurrencyOut,
  type DebtOut,
  type GoogleCalendarStatusOut,
} from "@/lib/api";
import { formatCurrencyAmount } from "@/lib/formatCurrency";
import {
  mergedPlanToCalendarEvents,
  type CalendarPaymentEvent,
  type CalendarPaymentEventType,
} from "@/lib/calendarEvents";
import { useTranslation } from "react-i18next";

// Payment event types matching button types in debt tiles
type PaymentEventType = CalendarPaymentEventType;

type PaymentEvent = CalendarPaymentEvent;

// Display mode for calendar events - can be configured in settings
type CalendarDisplayMode = "chips" | "mini-cards";

interface PaymentCalendarProps {
  displayMode?: CalendarDisplayMode;
  /** When provided, loads real schedule data instead of sample events. */
  planId?: number;
  currency?: CurrencyOut;
  debts?: DebtOut[];
  refreshKey?: number;
}

const MONTH_KEYS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
] as const;

const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;

// Generate sample events for demo - covers all types
const generateSampleEvents = (year: number, month: number): PaymentEvent[] => {
  const events: PaymentEvent[] = [];
  
  // Payment (upcoming) - 15th
  events.push({
    id: "evt-1",
    debtName: "Chase Freedom Card",
    amount: 85,
    type: "payment",
    date: new Date(year, month, 15),
  });
  
  // Auto-payment (upcoming) - 12th
  events.push({
    id: "evt-2",
    debtName: "Auto Loan - Honda",
    amount: 340,
    type: "auto-payment",
    date: new Date(year, month, 12),
  });
  
  // Paid - 1st
  events.push({
    id: "evt-3",
    debtName: "Home Mortgage",
    amount: 1200,
    type: "paid",
    date: new Date(year, month, 1),
  });
  
  // Auto-paid - 5th
  events.push({
    id: "evt-4",
    debtName: "Personal Loan",
    amount: 120,
    type: "auto-paid",
    date: new Date(year, month, 5),
  });
  
  // Payment Overdue - 8th
  events.push({
    id: "evt-5",
    debtName: "Federal Student Loan",
    amount: 180,
    type: "payment-overdue",
    date: new Date(year, month, 8),
  });
  
  // Extra payment - 10th
  events.push({
    id: "evt-6",
    debtName: "Chase Freedom Card",
    amount: 500,
    type: "extra-payment",
    date: new Date(year, month, 10),
  });
  
  // Multiple events on same day - 20th
  events.push({
    id: "evt-7",
    debtName: "Student Loan #2",
    amount: 150,
    type: "paid",
    date: new Date(year, month, 20),
  });
  events.push({
    id: "evt-8",
    debtName: "Credit Card #2",
    amount: 75,
    type: "payment",
    date: new Date(year, month, 20),
  });
  events.push({
    id: "evt-9",
    debtName: "Auto Loan #2",
    amount: 280,
    type: "auto-payment",
    date: new Date(year, month, 20),
  });
  
  return events;
};

const getEventConfig = (type: PaymentEventType, t: (key: string) => string) => {
  switch (type) {
    case "payment":
      return {
        icon: Clock,
        label: t("common:calendarEvent.payment"),
        bgColor: "bg-primary/10",
        textColor: "text-primary",
        borderColor: "border-primary/30",
        dotColor: "bg-primary",
      };
    case "auto-payment":
      return {
        icon: Zap,
        label: t("common:calendarEvent.autoPayment"),
        bgColor: "bg-blue-50 dark:bg-blue-950/30",
        textColor: "text-blue-600 dark:text-blue-400",
        borderColor: "border-blue-200 dark:border-blue-800",
        dotColor: "bg-blue-500",
      };
    case "paid":
      return {
        icon: CircleCheck,
        label: t("common:calendarEvent.paid"),
        bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
        textColor: "text-emerald-600 dark:text-emerald-400",
        borderColor: "border-emerald-200 dark:border-emerald-800",
        dotColor: "bg-emerald-500",
      };
    case "auto-paid":
      return {
        icon: Zap,
        label: t("common:calendarEvent.autoPaid"),
        bgColor: "bg-teal-50 dark:bg-teal-950/30",
        textColor: "text-teal-600 dark:text-teal-400",
        borderColor: "border-teal-200 dark:border-teal-800",
        dotColor: "bg-teal-500",
      };
    case "payment-overdue":
      return {
        icon: AlertTriangle,
        label: t("common:calendarEvent.overdue"),
        bgColor: "bg-amber-50 dark:bg-amber-950/30",
        textColor: "text-amber-600 dark:text-amber-400",
        borderColor: "border-amber-200 dark:border-amber-800",
        dotColor: "bg-amber-500",
      };
    case "extra-payment":
      return {
        icon: Plus,
        label: t("common:calendarEvent.extra"),
        bgColor: "bg-purple-50 dark:bg-purple-950/30",
        textColor: "text-purple-600 dark:text-purple-400",
        borderColor: "border-purple-200 dark:border-purple-800",
        dotColor: "bg-purple-500",
      };
  }
};

const formatCurrency = (amount: number, currency?: CurrencyOut) => {
  if (currency) {
    return formatCurrencyAmount(amount, currency);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const truncateName = (name: string, maxLength: number = 12) => {
  if (name.length <= maxLength) return name;
  return name.substring(0, maxLength - 2) + "...";
};

// Event Chip Component
const EventChip: React.FC<{ event: PaymentEvent; currency?: CurrencyOut; t: (key: string) => string }> = ({
  event,
  currency,
  t,
}) => {
  const config = getEventConfig(event.type, t);
  const Icon = config.icon;
  
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={cn(
              "flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium cursor-default transition-all",
              "border backdrop-blur-sm",
              config.bgColor,
              config.textColor,
              config.borderColor,
              "hover:scale-105 hover:shadow-sm"
            )}
          >
            <Icon className="h-2.5 w-2.5 flex-shrink-0" />
            <span className="truncate max-w-[60px]">{truncateName(event.debtName, 8)}</span>
            <span className="font-semibold">{formatCurrency(event.amount, currency)}</span>
          </div>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          className="bg-card/95 backdrop-blur-md border-border shadow-xl"
        >
          <div className="space-y-1.5 py-1">
            <div className="flex items-center gap-2">
              <Icon className={cn("h-4 w-4", config.textColor)} />
              <span className={cn("font-semibold text-sm", config.textColor)}>
                {config.label}
              </span>
            </div>
            <p className="font-medium text-foreground">{event.debtName}</p>
            <p className="text-lg font-bold text-foreground">{formatCurrency(event.amount, currency)}</p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

// Mini Card Component (alternative display)
const EventMiniCard: React.FC<{
  event: PaymentEvent;
  isHovered: boolean;
  currency?: CurrencyOut;
  t: (key: string) => string;
}> = ({ event, isHovered, currency, t }) => {
  const config = getEventConfig(event.type, t);
  const Icon = config.icon;
  
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={cn(
              "flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs cursor-default transition-all",
              "border backdrop-blur-sm",
              config.bgColor,
              config.textColor,
              config.borderColor,
              isHovered ? "scale-105 shadow-md z-10" : "",
              "hover:scale-105 hover:shadow-md hover:z-10"
            )}
          >
            <Icon className="h-3 w-3 flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-medium truncate max-w-[70px]">{truncateName(event.debtName)}</span>
              <span className="font-bold">{formatCurrency(event.amount, currency)}</span>
            </div>
          </div>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          className="bg-card/95 backdrop-blur-md border-border shadow-xl"
        >
          <div className="space-y-1.5 py-1">
            <div className="flex items-center gap-2">
              <Icon className={cn("h-4 w-4", config.textColor)} />
              <span className={cn("font-semibold text-sm", config.textColor)}>
                {config.label}
              </span>
            </div>
            <p className="font-medium text-foreground">{event.debtName}</p>
            <p className="text-lg font-bold text-foreground">{formatCurrency(event.amount, currency)}</p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

// Calendar Day Cell
const CalendarDay: React.FC<{
  day: number | null;
  events: PaymentEvent[];
  isToday: boolean;
  displayMode: CalendarDisplayMode;
  currency?: CurrencyOut;
  t: (key: string, options?: Record<string, unknown>) => string;
}> = ({ day, events, isToday, displayMode, currency, t }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  if (day === null) {
    return <div className="h-24 md:h-28 lg:h-32" />;
  }
  
  const maxVisibleEvents = displayMode === "chips" ? 3 : 2;
  const visibleEvents = events.slice(0, maxVisibleEvents);
  const hiddenCount = events.length - maxVisibleEvents;
  
  return (
    <div
      className={cn(
        "relative h-24 md:h-28 lg:h-32 p-1.5 border border-border/50 rounded-lg transition-all",
        "bg-card/50 backdrop-blur-sm",
        isToday && "ring-2 ring-primary/50 bg-primary/5",
        events.length > 0 && "hover:bg-muted/50 hover:border-border",
        isHovered && events.length > maxVisibleEvents && "z-50 overflow-visible",
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={cn(
        "text-xs font-medium mb-1 relative z-[1]",
        isToday ? "text-primary font-bold" : "text-muted-foreground"
      )}>
        {day}
      </div>
      
      <div className={cn(
        "space-y-0.5 overflow-hidden",
        isHovered && events.length > maxVisibleEvents && [
          "absolute left-0 right-0 top-5 z-[2]",
          "overflow-visible",
          "bg-card/95 backdrop-blur-md p-2 rounded-lg shadow-xl border border-border",
        ],
      )}>
        {(isHovered ? events : visibleEvents).map((event) => (
          displayMode === "chips" ? (
            <EventChip key={event.id} event={event} currency={currency} t={t} />
          ) : (
            <EventMiniCard key={event.id} event={event} isHovered={isHovered} currency={currency} t={t} />
          )
        ))}
        {!isHovered && hiddenCount > 0 && (
          <div className="text-[10px] text-muted-foreground font-medium pl-1">
            {t("common:calendarEvent.moreCount", { count: hiddenCount })}
          </div>
        )}
      </div>
    </div>
  );
};

// Main Calendar Component
const PaymentCalendar: React.FC<PaymentCalendarProps> = ({
  displayMode = "mini-cards",
  planId,
  currency,
  debts = [],
  refreshKey = 0,
}) => {
  const { t } = useTranslation(["paymentPlan", "common"]);
  const months = useMemo(
    () => MONTH_KEYS.map((key) => t(`common:months.${key}`)),
    [t],
  );
  const daysOfWeek = useMemo(
    () => DAY_KEYS.map((key) => t(`common:daysOfWeek.${key}`)),
    [t],
  );
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [apiEvents, setApiEvents] = useState<PaymentEvent[]>([]);
  const [loadingSchedule, setLoadingSchedule] = useState(false);
  const [scheduleError, setScheduleError] = useState<string | null>(null);
  const [calendarStatus, setCalendarStatus] = useState<GoogleCalendarStatusOut | null>(null);
  const [googleConnecting, setGoogleConnecting] = useState(false);
  const [googleDisconnecting, setGoogleDisconnecting] = useState(false);

  const useLiveData = planId != null && Number.isFinite(planId);

  useEffect(() => {
    if (!useLiveData) {
      setApiEvents([]);
      setScheduleError(null);
      return;
    }
    let cancelled = false;
    setLoadingSchedule(true);
    setScheduleError(null);
    apiService
      .getMergedPlan(planId, { horizon: EDebtPlanHorizon.ALL })
      .then((mergedPlan) => {
        if (!cancelled) {
          setApiEvents(mergedPlanToCalendarEvents(mergedPlan, debts, planId));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setScheduleError(t("paymentPlan:calendar.scheduleError"));
          setApiEvents([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingSchedule(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [useLiveData, planId, debts, refreshKey]);

  useEffect(() => {
    if (!useLiveData) {
      return;
    }
    let cancelled = false;
    apiService
      .getGoogleCalendarStatus()
      .then((status) => {
        if (!cancelled) {
          setCalendarStatus(status);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCalendarStatus({ connected: false, lastSyncAt: null, lastSyncStatus: null, lastSyncError: null });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [useLiveData, refreshKey]);

  const events = useMemo(() => {
    if (useLiveData) {
      return apiEvents;
    }
    return generateSampleEvents(currentYear, currentMonth);
  }, [useLiveData, apiEvents, currentYear, currentMonth]);

  // Generate calendar days
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const startingDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }
  
  // Navigation handlers
  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };
  
  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };
  
  const goToToday = () => {
    setCurrentYear(today.getFullYear());
    setCurrentMonth(today.getMonth());
  };
  
  // Get events for a specific day
  const getEventsForDay = (day: number) => {
    return events.filter(
      (event) =>
        event.date.getDate() === day &&
        event.date.getMonth() === currentMonth &&
        event.date.getFullYear() === currentYear,
    );
  };
  
  // Check if a day is today
  const isToday = (day: number) => {
    return (
      day === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    );
  };
  
  // Generate year options (5 years before and after current, extended by event range)
  const yearOptions = useMemo(() => {
    const baseStart = today.getFullYear() - 5;
    const baseEnd = today.getFullYear() + 5;
    let minYear = baseStart;
    let maxYear = baseEnd;
    for (const event of events) {
      const y = event.date.getFullYear();
      minYear = Math.min(minYear, y);
      maxYear = Math.max(maxYear, y);
    }
    const length = maxYear - minYear + 1;
    return Array.from({ length }, (_, i) => minYear + i);
  }, [events, today]);

  const handleGoogleCalendarClick = async () => {
    if (!useLiveData || planId == null) {
      return;
    }
    if (calendarStatus?.connected) {
      setGoogleDisconnecting(true);
      try {
        await apiService.disconnectGoogleCalendar();
        setCalendarStatus({
          connected: false,
          lastSyncAt: null,
          lastSyncStatus: null,
          lastSyncError: null,
        });
      } finally {
        setGoogleDisconnecting(false);
      }
      return;
    }
    setGoogleConnecting(true);
    try {
      const { authorizationUrl } = await apiService.getGoogleCalendarConnectUrl(planId);
      window.location.href = authorizationUrl;
    } finally {
      setGoogleConnecting(false);
    }
  };

  const googleSyncStatusLabel = (() => {
    if (!calendarStatus?.connected) {
      return null;
    }
    if (calendarStatus.lastSyncStatus === ECalendarSyncStatus.IN_PROGRESS) {
      return t("paymentPlan:calendar.syncing");
    }
    if (calendarStatus.lastSyncStatus === ECalendarSyncStatus.FAILED) {
      return t("paymentPlan:calendar.syncFailed");
    }
    if (calendarStatus.lastSyncStatus === ECalendarSyncStatus.SUCCESS && calendarStatus.lastSyncAt) {
      return t("paymentPlan:calendar.lastSynced", {
        datetime: new Date(calendarStatus.lastSyncAt).toLocaleString(),
      });
    }
    return t("paymentPlan:calendar.connected");
  })();
  
  return (
    <div className="space-y-6">
      {/* Calendar Header with Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* Arrow Navigation */}
          <Button
            variant="outline"
            size="icon"
            onClick={goToPreviousMonth}
            className="h-9 w-9 rounded-full hover:bg-primary/10 hover:text-primary hover:border-primary/30"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          {/* Month/Year Selectors */}
          <div className="flex items-center gap-2">
            <Select
              value={currentMonth.toString()}
              onValueChange={(value) => setCurrentMonth(parseInt(value))}
            >
              <SelectTrigger className="w-[130px] border-border/50 bg-card/50 backdrop-blur-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {months.map((month, index) => (
                  <SelectItem key={month} value={index.toString()}>
                    {month}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select
              value={currentYear.toString()}
              onValueChange={(value) => setCurrentYear(parseInt(value))}
            >
              <SelectTrigger className="w-[90px] border-border/50 bg-card/50 backdrop-blur-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {yearOptions.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Button
            variant="outline"
            size="icon"
            onClick={goToNextMonth}
            className="h-9 w-9 rounded-full hover:bg-primary/10 hover:text-primary hover:border-primary/30"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Today Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={goToToday}
          className="hover:bg-primary/10 hover:text-primary hover:border-primary/30"
        >
          <CalendarIcon className="h-4 w-4 mr-2" />
          {t("paymentPlan:calendar.today")}
        </Button>
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-3 p-3 rounded-xl bg-muted/30 backdrop-blur-sm border border-border/30">
        {(
          [
            "payment",
            "auto-payment",
            "paid",
            "auto-paid",
            "payment-overdue",
            "extra-payment",
          ] as const
        ).map((type) => {
          const config = getEventConfig(type, t);
          const Icon = config.icon;
          return (
            <div
              key={type}
              className={cn(
                "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium",
                "border backdrop-blur-sm",
                config.bgColor,
                config.textColor,
                config.borderColor
              )}
            >
              <Icon className="h-3 w-3" />
              <span>{config.label}</span>
            </div>
          );
        })}
      </div>
      
      {/* Calendar Grid */}
      <div className="rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm p-3 shadow-sm relative overflow-visible">
        {loadingSchedule && (
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-background/60 backdrop-blur-[1px]">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        )}
        {scheduleError && (
          <p className="mb-2 text-center text-sm text-destructive">{scheduleError}</p>
        )}
        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="h-8 flex items-center justify-center text-xs font-semibold text-muted-foreground uppercase tracking-wider"
            >
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-1 overflow-visible">
          {calendarDays.map((day, index) => (
            <CalendarDay
              key={index}
              day={day}
              events={day ? getEventsForDay(day) : []}
              isToday={day ? isToday(day) : false}
              displayMode={displayMode}
              currency={currency}
              t={t}
            />
          ))}
        </div>
      </div>
      
      {/* Calendar Sync Section */}
      <Card className="bg-gradient-to-br from-card via-card to-muted/20 border-border/50 backdrop-blur-sm overflow-hidden">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <CalendarIcon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {t("paymentPlan:calendar.syncTitle")}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground max-w-md">
                {t("paymentPlan:calendar.syncDescription")}
              </p>
              <ul className="text-xs text-muted-foreground space-y-1 mt-3">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  {t("paymentPlan:calendar.syncFeature1")}
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  {t("paymentPlan:calendar.syncFeature2")}
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  {t("paymentPlan:calendar.syncFeature3")}
                </li>
              </ul>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              {googleSyncStatusLabel && (
                <p className="text-xs text-muted-foreground self-center lg:mr-1">{googleSyncStatusLabel}</p>
              )}
              <Button
                variant="outline"
                className="flex-1 lg:flex-none gap-2 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all"
                disabled={!useLiveData || googleConnecting || googleDisconnecting}
                onClick={() => void handleGoogleCalendarClick()}
              >
                {googleConnecting || googleDisconnecting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : calendarStatus?.connected ? (
                  <Unlink className="h-4 w-4" />
                ) : (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
                  </svg>
                )}
                {calendarStatus?.connected
                  ? t("paymentPlan:calendar.disconnectGoogle")
                  : t("paymentPlan:calendar.googleCalendar")}
                {!calendarStatus?.connected && <ExternalLink className="h-3 w-3 ml-1 opacity-50" />}
              </Button>
              
              <Button
                variant="outline"
                className="flex-1 lg:flex-none gap-2 hover:bg-blue-500/10 hover:text-blue-600 hover:border-blue-500/30 transition-all"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.88 12.04q0 .45-.11.87-.1.41-.33.74-.22.33-.58.52-.37.2-.87.2t-.85-.2q-.35-.21-.57-.55-.22-.33-.33-.75-.1-.42-.1-.86t.1-.87q.1-.43.34-.76.22-.34.59-.54.36-.2.87-.2t.86.2q.35.21.57.55.22.34.31.77.1.43.1.88zM24 12v9.38q0 .46-.33.8-.33.32-.8.32H7.13q-.46 0-.8-.33-.32-.33-.32-.8V18H1q-.41 0-.7-.3-.3-.29-.3-.7V7q0-.41.3-.7Q.58 6 1 6h6.5V2.55q0-.44.3-.75.3-.3.75-.3h12.9q.44 0 .75.3.3.3.3.75V12zm-6-8.25v3h3v-3zm0 4.5v3h3v-3zm0 4.5v1.83l3.05-1.83zm-5.25-9v3h3.75v-3zm0 4.5v3h3.75v-3zm0 4.5v2.03l2.41 1.5 1.34-.8v-2.73zM9 3.75V6h2l.13.01.12.04v-2.3zM5.98 15.98q.9 0 1.6-.3.7-.32 1.19-.86.48-.55.73-1.28.25-.74.25-1.61 0-.83-.25-1.55-.24-.71-.71-1.24t-1.15-.83q-.68-.3-1.55-.3-.92 0-1.64.3-.71.3-1.2.85-.5.54-.75 1.3-.25.74-.25 1.63 0 .85.26 1.56.26.72.74 1.23.48.52 1.17.81.69.3 1.56.3zM7.5 21h12.39L12 16.08V17q0 .41-.3.7-.29.3-.7.3H7.5zm15-.13v-7.24l-5.9 3.54Z"/>
                </svg>
                {t("paymentPlan:calendar.outlook")}
                <ExternalLink className="h-3 w-3 ml-1 opacity-50" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentCalendar;
