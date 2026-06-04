import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import {
  ApiHttpError,
  apiService,
  type CreateDebtIn,
  ECompoundingFrequency,
  EDebtType,
  EPayoffFrequency,
} from "@/lib/api";

const DEBT_TYPE_I18N_KEYS: Record<EDebtType, string> = {
  [EDebtType.CREDIT_CARD]: "debtTypes.creditCard",
  [EDebtType.STUDENT_LOAN]: "debtTypes.studentLoan",
  [EDebtType.AUTO_LOAN]: "debtTypes.autoLoan",
  [EDebtType.FAMILY_LOAN]: "debtTypes.familyLoan",
  [EDebtType.FRIENDS_LOAN]: "debtTypes.friendsLoan",
  [EDebtType.EMPLOYEE_LOAN]: "debtTypes.employeeLoan",
  [EDebtType.LOAN]: "debtTypes.otherLoan",
  [EDebtType.MORTGAGE]: "debtTypes.mortgage",
  [EDebtType.MEDICAL_LOAN]: "debtTypes.medicalLoan",
  [EDebtType.OTHER]: "debtTypes.other",
};

function percentInputToRatio(percent: number): number {
  return Math.round((percent / 100) * 10000) / 10000;
}

type AddDebtFormData = {
  name: string;
  debtType: EDebtType;
  originalBalance: string;
  currentBalance: string;
  minimumPayment: string;
  interestRate: string;
  dueDate: string;
  lumpSumFee?: string;
  autopay: boolean;
};

interface AddNewDebtModalProps {
  children: React.ReactNode;
  planId: number;
  onDebtCreated?: () => void;
}

export const AddNewDebtModal: React.FC<AddNewDebtModalProps> = ({ children, planId, onDebtCreated }) => {
  const { t } = useTranslation(["modals", "common"]);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const addDebtSchema = useMemo(
    () =>
      z.object({
        name: z.string().min(3, t("modals:addDebt.validation.nameMin")),
        debtType: z.nativeEnum(EDebtType),
        originalBalance: z.string().min(1, t("modals:addDebt.validation.originalBalanceRequired")),
        currentBalance: z.string().min(1, t("modals:addDebt.validation.currentBalanceRequired")),
        minimumPayment: z.string().min(1, t("modals:addDebt.validation.minimumPaymentRequired")),
        interestRate: z.string().min(1, t("modals:addDebt.validation.interestRateRequired")),
        dueDate: z.string().min(1, t("modals:addDebt.validation.dueDateRequired")),
        lumpSumFee: z.string().optional(),
        autopay: z.boolean(),
      }),
    [t],
  );

  const form = useForm<AddDebtFormData>({
    resolver: zodResolver(addDebtSchema),
    defaultValues: {
      name: "",
      debtType: EDebtType.CREDIT_CARD,
      originalBalance: "",
      currentBalance: "",
      minimumPayment: "",
      interestRate: "",
      dueDate: "15",
      lumpSumFee: "",
      autopay: false,
    },
  });

  const onSubmit = async (data: AddDebtFormData) => {
    if (!Number.isFinite(planId)) {
      toast({
        title: t("modals:addDebt.toast.title"),
        description: t("modals:addDebt.toast.invalidPlan"),
        variant: "destructive",
      });
      return;
    }

    const originalBalance = parseFloat(data.originalBalance);
    const currentBalance = parseFloat(data.currentBalance);
    const minimumPayment = parseFloat(data.minimumPayment);
    const interestPercent = parseFloat(data.interestRate);
    const monthlyDueDate = parseInt(data.dueDate, 10);

    if (
      [originalBalance, currentBalance, minimumPayment, interestPercent, monthlyDueDate].some(
        (n) => Number.isNaN(n),
      )
    ) {
      toast({
        title: t("modals:addDebt.toast.title"),
        description: t("modals:addDebt.toast.invalidNumbers"),
        variant: "destructive",
      });
      return;
    }

    const payload: CreateDebtIn = {
      name: data.name.trim(),
      originalBalance,
      currentBalance,
      interestRate: percentInputToRatio(interestPercent),
      debtType: data.debtType,
      compoundingFrequency: ECompoundingFrequency.ANNUALLY,
      payoffFrequency: EPayoffFrequency.MONTHLY,
      minimumPayment,
      monthlyDueDate,
      autoPayoff: data.autopay,
    };

    const lumpStr =
      data.lumpSumFee === undefined || data.lumpSumFee === null ? "" : String(data.lumpSumFee).trim();
    if (lumpStr.length > 0) {
      const lumpPercent = parseFloat(lumpStr);
      if (Number.isNaN(lumpPercent)) {
        toast({
          title: t("modals:addDebt.toast.title"),
          description: t("modals:addDebt.toast.invalidLumpSum"),
          variant: "destructive",
        });
        return;
      }
      payload.lumpSumFeeRate = percentInputToRatio(lumpPercent);
    }

    setSubmitting(true);
    try {
      await apiService.createDebt(planId, payload);
      setOpen(false);
      form.reset();
      onDebtCreated?.();
    } catch (error) {
      if (error instanceof ApiHttpError) {
        const code = error.errorCode;
        if (code === "E006") {
          toast({
            title: t("modals:addDebt.toast.title"),
            description: t("modals:addDebt.toast.invalidDueDate"),
            variant: "destructive",
          });
          return;
        }
        if (code === "E010") {
          toast({
            title: t("modals:addDebt.toast.title"),
            description: t("modals:addDebt.toast.planNotFound"),
            variant: "destructive",
          });
          return;
        }
        if (code === "E003") {
          toast({
            title: t("modals:addDebt.toast.title"),
            description: t("modals:addDebt.toast.maxDebts"),
            variant: "destructive",
          });
          return;
        }
        if (code === "E009") {
          toast({
            title: t("modals:addDebt.toast.title"),
            description: t("modals:addDebt.toast.planNotYours"),
            variant: "destructive",
          });
          return;
        }
        if (code === "E016") {
          toast({
            title: t("modals:addDebt.toast.title"),
            description: t("modals:addDebt.toast.autopaySubscription"),
            variant: "destructive",
          });
          return;
        }
        if (code === "E015") {
          toast({
            title: t("modals:addDebt.toast.title"),
            description: t("modals:addDebt.toast.paymentTooLow"),
            variant: "destructive",
          });
          return;
        }
      }
      toast({
        title: t("modals:addDebt.toast.title"),
        description: t("common:errors.requestNotSuccessful"),
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const dueDateOptions = Array.from({ length: 28 }, (_, i) => ({
    value: (i + 1).toString(),
    label: (i + 1).toString(),
  }));

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("modals:addDebt.title")}</DialogTitle>
          <DialogDescription>{t("modals:addDebt.description")}</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("modals:addDebt.nameLabel")}</FormLabel>
                    <FormControl>
                      <Input placeholder={t("modals:addDebt.namePlaceholder")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="debtType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("modals:addDebt.typeLabel")}</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t("modals:addDebt.typePlaceholder")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {(Object.values(EDebtType) as EDebtType[]).map((value) => (
                          <SelectItem key={value} value={value}>
                            {t(`common:${DEBT_TYPE_I18N_KEYS[value]}`)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="originalBalance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("modals:addDebt.originalBalance")}</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder={t("modals:addDebt.amountPlaceholder")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="currentBalance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("modals:addDebt.currentBalance")}</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder={t("modals:addDebt.amountPlaceholder")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="minimumPayment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("modals:addDebt.minimumPayment")}</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder={t("modals:addDebt.amountPlaceholder")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="interestRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("modals:addDebt.interestRatePercent")}</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder={t("modals:addDebt.amountPlaceholder")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dueDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("modals:addDebt.monthlyDueDate")}</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t("modals:addDebt.dueDatePlaceholder")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {dueDateOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lumpSumFee"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("modals:addDebt.lumpSumFeePercent")}</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder={t("modals:addDebt.lumpSumOptionalPlaceholder")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="autopay"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">{t("modals:addDebt.autopay")}</FormLabel>
                    <div className="text-sm text-muted-foreground">{t("modals:addDebt.autopayDescription")}</div>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
                {t("common:actions.cancel")}
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    {t("modals:addDebt.adding")}
                  </>
                ) : (
                  t("modals:addDebt.submit")
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
