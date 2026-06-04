import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ExternalLink,
  Loader2,
  Plus,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import { ApiHttpError, apiService, type CurrencyOut } from "@/lib/api";
import { horizonUiToApi, type DebtPlanHorizonUi, type DebtPlanRowType } from "@/lib/debtPlan";
import {
  getPlanRecalculationMessage,
  mergedPlanApiToTableRows,
  mergedPlanRowHasUnpaid,
  type MergedPlanCellDisplay,
  type MergedPlanColumn,
  type MergedPlanTableRow,
} from "@/lib/mergedPlan";
import {
  getDebtPlanFillerRowClass,
  getDebtPlanFillerTextClass,
  getDebtPlanStatusIcon,
  getDebtPlanStatusLabel,
  getDebtPlanStatusStyles,
} from "@/lib/debtPlanStatusUi";
import { formatCurrencyAmount } from "@/lib/formatCurrency";
import { useTranslation } from "react-i18next";

interface MergedPlanTrackingTableProps {
  planId: number;
  currency: CurrencyOut;
  isOpen: boolean;
  horizon: DebtPlanHorizonUi;
}

const mergedPlanHeaderCellClass =
  "sticky top-0 z-30 h-12 px-4 align-middle font-semibold text-foreground whitespace-nowrap bg-background shadow-[inset_0_-1px_0_hsl(var(--border))]";

function MergedPlanTableColGroup({
  columns,
  showDebtDetails,
}: {
  columns: MergedPlanColumn[];
  showDebtDetails: boolean;
}) {
  return (
    <colgroup>
      <col style={{ width: "7rem" }} />
      {columns.flatMap((col) => {
        const cols = [<col key={`${col.debtId}-payment`} style={{ minWidth: "9.5rem" }} />];
        if (showDebtDetails) {
          cols.push(
            <col key={`${col.debtId}-principal`} style={{ minWidth: "6.5rem" }} />,
            <col key={`${col.debtId}-interest`} style={{ minWidth: "6.5rem" }} />,
          );
        }
        return cols;
      })}
      <col style={{ width: "6.5rem" }} />
      <col style={{ width: "6.5rem" }} />
      <col style={{ width: "6.5rem" }} />
      <col style={{ width: "6.5rem" }} />
      <col style={{ width: "7.5rem" }} />
    </colgroup>
  );
}

function MergedPlanDebtColumnCell({
  cells,
  showDebtDetails,
  fmt,
  unpaidTextClass,
}: {
  cells: MergedPlanCellDisplay[];
  showDebtDetails: boolean;
  fmt: (amount: number) => string;
  unpaidTextClass: string;
}) {
  if (cells.length === 0) {
    return (
      <>
        <TableCell className={`text-right whitespace-nowrap border-l-2 border-border ${unpaidTextClass}`}>
          -
        </TableCell>
        {showDebtDetails && (
          <>
            <TableCell className={`text-right whitespace-nowrap ${unpaidTextClass}`}>-</TableCell>
            <TableCell className={`text-right whitespace-nowrap ${unpaidTextClass}`}>-</TableCell>
          </>
        )}
      </>
    );
  }

  return (
    <>
      <TableCell className={`text-right align-top whitespace-nowrap border-l-2 border-border ${unpaidTextClass}`}>
        <div className="flex flex-col items-end gap-2">
          {cells.map((cell, cellIndex) => (
            <div key={cell.paymentId ?? cellIndex} className="flex flex-col items-end gap-1">
              <span>{cell.status === "completed" ? "-" : fmt(cell.payment)}</span>
              {cell.status !== "completed" && (
                <span
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-xs font-medium border ${getDebtPlanStatusStyles(cell.status)}`}
                >
                  {getDebtPlanStatusIcon(cell.status)}
                  {getDebtPlanStatusLabel(cell.status)}
                </span>
              )}
            </div>
          ))}
        </div>
      </TableCell>
      {showDebtDetails && (
        <>
          <TableCell className={`text-right align-top whitespace-nowrap ${unpaidTextClass || "text-primary"}`}>
            <div className="flex flex-col items-end gap-2">
              {cells.map((cell, cellIndex) => (
                <span key={cell.paymentId ?? cellIndex}>
                  {cell.status === "completed" ? "-" : fmt(cell.principal)}
                </span>
              ))}
            </div>
          </TableCell>
          <TableCell className={`text-right align-top whitespace-nowrap ${unpaidTextClass || "text-orange-500"}`}>
            <div className="flex flex-col items-end gap-2">
              {cells.map((cell, cellIndex) => (
                <span key={cell.paymentId ?? cellIndex}>
                  {cell.status === "completed" ? "-" : fmt(cell.interest)}
                </span>
              ))}
            </div>
          </TableCell>
        </>
      )}
    </>
  );
}

export function MergedPlanTrackingTable({
  planId,
  currency,
  isOpen,
  horizon,
}: MergedPlanTrackingTableProps) {
  const { t } = useTranslation(["paymentPlan", "common"]);
  const [visibleRows, setVisibleRows] = useState(10);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [columns, setColumns] = useState<MergedPlanColumn[]>([]);
  const [allRows, setAllRows] = useState<MergedPlanTableRow[]>([]);
  const [showDebtDetails, setShowDebtDetails] = useState(false);
  const [cutoffAppliedPaymentId, setCutoffAppliedPaymentId] = useState<number | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setCutoffAppliedPaymentId(null);
      return;
    }

    let cancelled = false;
    setFetchLoading(true);
    setFetchError(null);

    apiService
      .getMergedPlan(planId, {
        horizon: horizonUiToApi(horizon),
        ...(cutoffAppliedPaymentId != null ? { cutoffAppliedPaymentId } : {}),
      })
      .then((out) => {
        if (cancelled) return;
        const tableData = mergedPlanApiToTableRows(out);
        setColumns(tableData.columns);
        setAllRows(tableData.rows);
        setVisibleRows(10);
      })
      .catch((err) => {
        if (cancelled) return;
        const message =
          err instanceof ApiHttpError
            ? `${err.message}${err.errorCode ? ` (${err.errorCode})` : ""}`
            : t("common:errors.failedToLoadMergedPlan");
        setFetchError(message);
        setColumns([]);
        setAllRows([]);
      })
      .finally(() => {
        if (!cancelled) setFetchLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, planId, horizon, cutoffAppliedPaymentId]);

  const displayedRows = allRows.slice(0, visibleRows);
  const hasMore = visibleRows < allRows.length;
  const fmt = (amount: number) => formatCurrencyAmount(amount, currency);
  const debtColumnCount = showDebtDetails ? 3 : 1;
  const totalColumnCount = 5;
  const fillerColSpan = 1 + columns.length * debtColumnCount + totalColumnCount;
  const firstUnpaidIndex = displayedRows.findIndex((r) => mergedPlanRowHasUnpaid(r));

  const loadMore = () => {
    setLoadMoreLoading(true);
    setTimeout(() => {
      setVisibleRows((prev) => Math.min(prev + 10, allRows.length));
      setLoadMoreLoading(false);
    }, 300);
  };

  const renderFillerRow = (row: MergedPlanTableRow) => {
    const textClass = getDebtPlanFillerTextClass(row.rowType as DebtPlanRowType);
    return (
      <TableRow key={row.id} className={getDebtPlanFillerRowClass(row.rowType as DebtPlanRowType)}>
        <TableCell colSpan={fillerColSpan} className="text-center py-2">
          <div className={`flex items-center justify-center gap-4 text-sm ${textClass}`}>
            <div className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              <span className="font-medium">
                {row.recalculationCause != null
                  ? getPlanRecalculationMessage(row.recalculationCause)
                  : row.fillerMessage}
              </span>
            </div>
            {row.snapshotPaymentId != null && cutoffAppliedPaymentId !== row.snapshotPaymentId ? (
              <button
                type="button"
                onClick={() => setCutoffAppliedPaymentId(row.snapshotPaymentId!)}
                className={`inline-flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity bg-transparent border-0 p-0 cursor-pointer ${textClass}`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="underline underline-offset-2 hover:no-underline">{t("common:actions.viewSnapshot")}</span>
              </button>
            ) : null}
          </div>
        </TableCell>
      </TableRow>
    );
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full min-w-0 gap-4">
      {cutoffAppliedPaymentId != null && (
        <div
          role="status"
          className="shrink-0 flex flex-col gap-3 rounded-lg border-2 border-amber-400 bg-amber-50 px-4 py-3 shadow-md ring-1 ring-amber-400/30 sm:flex-row sm:items-center sm:justify-between dark:border-amber-600 dark:bg-amber-950/50 dark:ring-amber-500/20"
        >
          <div className="flex items-start gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-200 dark:bg-amber-800/70">
              <AlertTriangle className="h-5 w-5 text-amber-900 dark:text-amber-100" aria-hidden />
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-950 dark:text-amber-50">
                {t("paymentPlan:mergedPlan.snapshotMode")}
              </p>
              <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                {t("paymentPlan:mergedPlan.viewingAsOf", { id: cutoffAppliedPaymentId })}
              </p>
            </div>
          </div>
          <Button
            type="button"
            size="default"
            className="h-10 w-full shrink-0 border-amber-800 bg-amber-700 px-5 text-sm font-semibold text-white shadow-sm hover:bg-amber-800 dark:border-amber-500 dark:bg-amber-600 dark:hover:bg-amber-500 sm:w-auto"
            onClick={() => setCutoffAppliedPaymentId(null)}
          >
            <ArrowLeft className="h-4 w-4" />
            {t("paymentPlan:mergedPlan.backToCurrent")}
          </Button>
        </div>
      )}

      <div className="shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Switch
            id="show-debt-details"
            checked={showDebtDetails}
            onCheckedChange={setShowDebtDetails}
          />
          <Label htmlFor="show-debt-details" className="cursor-pointer">
            {t("paymentPlan:mergedPlan.showDebtDetails")}
          </Label>
        </div>
      </div>

      {fetchLoading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : fetchError ? (
        <p className="text-center text-destructive py-8 text-sm">{fetchError}</p>
      ) : allRows.length === 0 ? (
        <p className="text-center text-muted-foreground py-8 text-sm">{t("paymentPlan:mergedPlan.noScheduleRows")}</p>
      ) : (
        /* w-0 min-w-full: flex child must not expand to table width — enables horizontal overflow */
        <div className="flex-1 min-h-0 w-0 min-w-full overflow-x-auto overflow-y-auto">
          <table className="w-max min-w-full caption-bottom text-sm border-separate border-spacing-0">
            <MergedPlanTableColGroup columns={columns} showDebtDetails={showDebtDetails} />
              <thead>
                <tr className="hover:bg-transparent">
                  <th className={`${mergedPlanHeaderCellClass} text-left`}>{t("common:table.month")}</th>
                  {columns.map((col) => (
                    <React.Fragment key={col.debtId}>
                      <th className={`${mergedPlanHeaderCellClass} text-right border-l-2 border-border`}>
                        {col.debtName}
                      </th>
                      {showDebtDetails && (
                        <>
                          <th className={`${mergedPlanHeaderCellClass} text-right`}>{t("common:table.principal")}</th>
                          <th className={`${mergedPlanHeaderCellClass} text-right`}>{t("common:table.interest")}</th>
                        </>
                      )}
                    </React.Fragment>
                  ))}
                  <th className={`${mergedPlanHeaderCellClass} text-right border-l-4 border-border`}>
                    {t("common:table.strategyEffect")}
                  </th>
                  <th className={`${mergedPlanHeaderCellClass} text-right`}>{t("common:table.totalPayment")}</th>
                  <th className={`${mergedPlanHeaderCellClass} text-right`}>{t("common:table.totalPrincipal")}</th>
                  <th className={`${mergedPlanHeaderCellClass} text-right`}>{t("common:table.totalInterest")}</th>
                  <th className={`${mergedPlanHeaderCellClass} text-right`}>{t("common:table.totalRemainingBalance")}</th>
                </tr>
              </thead>
              <TableBody>
                {displayedRows.map((row, index) => {
                  if (row.rowType !== "normal") {
                    return renderFillerRow(row);
                  }

                  const isUnpaid = mergedPlanRowHasUnpaid(row);
                  const isFirstUnpaid = index === firstUnpaidIndex;
                  const unpaidTextClass = isUnpaid ? "text-muted-foreground/70" : "";

                  return (
                    <TableRow
                      key={row.id}
                      className={`transition-colors ${isUnpaid ? "bg-muted/40" : "hover:bg-muted/30"} ${isFirstUnpaid ? "border-t-2 border-t-border" : ""}`}
                    >
                      <TableCell className={`font-medium whitespace-nowrap ${unpaidTextClass}`}>
                        {row.month}
                      </TableCell>
                      {columns.map((col) => (
                        <React.Fragment key={col.debtId}>
                          <MergedPlanDebtColumnCell
                            cells={row.cellsByDebtId.get(col.debtId) ?? []}
                            showDebtDetails={showDebtDetails}
                            fmt={fmt}
                            unpaidTextClass={unpaidTextClass}
                          />
                        </React.Fragment>
                      ))}
                      <TableCell
                        className={`text-right whitespace-nowrap border-l-4 border-border bg-muted/50 dark:bg-muted/30 ${unpaidTextClass}`}
                      >
                        {fmt(row.strategyContribution)}
                      </TableCell>
                      <TableCell className={`text-right whitespace-nowrap bg-muted/50 dark:bg-muted/30 ${unpaidTextClass}`}>
                        {fmt(row.totalPayment)}
                      </TableCell>
                      <TableCell
                        className={`text-right whitespace-nowrap bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "text-primary"}`}
                      >
                        {fmt(row.totalPrincipal)}
                      </TableCell>
                      <TableCell
                        className={`text-right whitespace-nowrap bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "text-orange-500"}`}
                      >
                        {fmt(row.totalInterest)}
                      </TableCell>
                      <TableCell
                        className={`text-right whitespace-nowrap bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "font-medium"}`}
                      >
                        {fmt(row.totalRemainingBalance)}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            {hasMore && (
              <tbody>
                <tr>
                  <td colSpan={fillerColSpan} className="p-0 border-0">
                    <div className="flex justify-center py-8">
                      <Button variant="outline" onClick={loadMore} disabled={loadMoreLoading} className="min-w-[200px]">
                        {loadMoreLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            {t("common:actions.loading")}
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4 mr-2" />
                            {t("common:actions.loadMore")}
                          </>
                          )}
                      </Button>
                    </div>
                  </td>
                </tr>
              </tbody>
            )}
          </table>
        </div>
      )}
    </div>
  );
}
