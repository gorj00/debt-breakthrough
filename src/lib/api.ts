import { toast } from 'sonner';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

function notifyApiUnreachable(path: string, cause?: unknown): void {
  const detail =
    cause instanceof Error ? cause.message : 'Request could not be completed.';
  toast.error('Cannot reach the server', {
    description: `${API_BASE_URL}${path} — ${detail}`,
  });
}

function notifyApiHttpError(path: string, status: number): void {
  toast.error(`Server responded with ${status}`, {
    description: `${API_BASE_URL}${path}`,
  });
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  userId: number;
}

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  subscriptionType: 'FREE' | 'PLUS' | 'PRO';
  ssoType?: 'GOOGLE' | 'FACEBOOK' | 'X_TWITTER';
  onboardingRequired?: boolean;
  requiresEuDataConsent?: boolean;
  countryId?: number | null;
  currencyId?: number | null;
}

export interface CompleteOnboardingIn {
  countryId: number;
  currencyId: number;
  termsAccepted: boolean;
  gender?: string;
  ageRange?: string;
  maritalStatus?: string;
  incomeRange?: string;
  employmentStatus?: string;
  dependents?: string;
  educationLevel?: string;
  homeOwnership?: string;
  primaryDebtType?: string;
  euDataConsent?: boolean;
}

export interface CompleteOnboardingOut {
  onboardingCompletedAt: string;
  requiresEuDataConsent: boolean;
}

export interface UserProfileOut {
  country: CountryOut | null;
  currency: CurrencyOut | null;
  requiresEuDataConsent: boolean;
  euDataConsent: boolean | null;
  termsAcceptedAt: string | null;
  gender?: string | null;
  ageRange?: string | null;
  maritalStatus?: string | null;
  incomeRange?: string | null;
  employmentStatus?: string | null;
  dependents?: string | null;
  educationLevel?: string | null;
  homeOwnership?: string | null;
  primaryDebtType?: string | null;
}

export interface UpdateUserProfileIn {
  gender?: string;
  ageRange?: string;
  maritalStatus?: string;
  incomeRange?: string;
  employmentStatus?: string;
  dependents?: string;
  educationLevel?: string;
  homeOwnership?: string;
  primaryDebtType?: string;
  euDataConsent?: boolean;
}

export interface PageResponse<T> {
  page: number;
  totalCount: number;
  items: T[];
}

export interface CurrencyOut {
  id: number;
  name: string;
  symbol: string;
  displaySymbol: string;
  symbolPosition: 'PREFIX' | 'SUFFIX';
  decimalPlaces: number;
}

export interface CurrencyListOut {
  items: CurrencyOut[];
}

export interface CountryOut {
  id: number;
  isoCode2: string;
  isoCode3: string;
  name: string;
  niceName: string;
  euMember: boolean;
  defaultCurrency: CurrencyOut | null;
}

export interface CountryListOut {
  items: CountryOut[];
}

export enum EPlanType {
  SNOWBALL = 'SNOWBALL',
  AVALANCHE = 'AVALANCHE',
  AI_DYNAMIC = 'AI_DYNAMIC',
}

export enum EPlanStatus {
  INITIATED = 'INITIATED',
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
  PAID_OFF = 'PAID_OFF',
  BLOCKED = 'BLOCKED',
  PAUSED = 'PAUSED',
}

/** Mirrors `owino.app.entity.EDebtType` (backend source of truth). */
export enum EDebtType {
  CREDIT_CARD = 'CREDIT_CARD',
  STUDENT_LOAN = 'STUDENT_LOAN',
  AUTO_LOAN = 'AUTO_LOAN',
  FAMILY_LOAN = 'FAMILY_LOAN',
  FRIENDS_LOAN = 'FRIENDS_LOAN',
  EMPLOYEE_LOAN = 'EMPLOYEE_LOAN',
  LOAN = 'LOAN',
  MORTGAGE = 'MORTGAGE',
  MEDICAL_LOAN = 'MEDICAL_LOAN',
  OTHER = 'OTHER',
}

/** Mirrors `owino.app.entity.ECompoundingFrequency`. */
export enum ECompoundingFrequency {
  DAILY = 'DAILY',
  MONTHLY = 'MONTHLY',
  QUARTERLY = 'QUARTERLY',
  SEMESTERLY = 'SEMESTERLY',
  ANNUALLY = 'ANNUALLY',
}

/** Mirrors `owino.app.entity.EPayoffFrequency`. */
export enum EPayoffFrequency {
  MONTHLY = 'MONTHLY',
  QUARTERLY = 'QUARTERLY',
  SEMESTERLY = 'SEMESTERLY',
  ANNUALLY = 'ANNUALLY',
}

export interface CreateDebtIn {
  name: string;
  originalBalance: number;
  currentBalance: number;
  interestRate: number;
  lumpSumFeeRate?: number;
  debtType: EDebtType;
  compoundingFrequency: ECompoundingFrequency;
  payoffFrequency: EPayoffFrequency;
  minimumPayment: number;
  monthlyDueDate: number;
  autoPayoff: boolean;
}

export interface CreateDebtOut {
  debtId: number;
}

export interface DebtInitiatedPlanOut {
  debtId: number;
  name: string;
  debtType: EDebtType;
  interestRate: number;
  minimumPayment: number;
  currentBalance: number;
}

export interface DebtListInitiatedPlanOut {
  planId: number;
  currency: CurrencyOut;
  initiatedDebts: DebtInitiatedPlanOut[];
  initiatedDebtsBalancesSum: number;
  initiatedDebtsMinPaymentsSum: number;
}

export enum EDebtStatus {
  ACTIVE = 'ACTIVE',
  PAID_OFF = 'PAID_OFF',
  CLOSED = 'CLOSED',
}

export enum EMonthlyPaymentStatus {
  AWAITING_DUE_DATE = 'AWAITING_DUE_DATE',
  DUE_DATE = 'DUE_DATE',
  BEHIND_DUE_DATE = 'BEHIND_DUE_DATE',
  PAID = 'PAID',
}

export interface DebtOut {
  debtId: number;
  planId: number;
  userId: number;
  name: string;
  originalBalance: number;
  currentBalance: number;
  projectedInterestFromCurrentBalanceStrategy: number;
  currentInterest: number;
  debtType: EDebtType;
  interestRate: number;
  minimumPayment: number;
  monthlyPayment: number;
  nextMonthMonthlyPayment: number;
  autoPayoff: boolean;
  monthlyDueDate: number;
  monthlyPaymentStatus: EMonthlyPaymentStatus;
  status: EDebtStatus;
  progress: number;
  principalPaid: number;
  debtFreeDate: string | null;
  lastPaidDate: string | null;
}

export interface DebtListDisplayedPlanOut {
  planId: number;
  currency: CurrencyOut;
  displayedDebts: DebtOut[];
}

export enum EDebtPlanHorizon {
  ONE_YEAR = 'ONE_YEAR',
  THREE_YEAR = 'THREE_YEAR',
  FIVE_YEAR = 'FIVE_YEAR',
  ALL = 'ALL',
}

export enum EPaymentType {
  DEBT_CREDIT = 'DEBT_CREDIT',
  DEBT_DEBIT = 'DEBT_DEBIT',
}

export enum EPaymentStatus {
  PAID_PLANNED = 'PAID_PLANNED',
  PAID_PLANNED_AUTO = 'PAID_PLANNED_AUTO',
  PAID_MINIMAL = 'PAID_MINIMAL',
  PAID_EXTRA = 'PAID_EXTRA',
  MISSED = 'MISSED',
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
  CLOSING = 'CLOSING',
  UNPAID = 'UNPAID',
}

export interface PaymentIn {
  amount: number;
  status: EPaymentStatus;
  type: EPaymentType;
}

export interface ExtraPaymentIn {
  amount: number;
}

export interface DebtPaymentRowOut {
  actionAt: string;
  amount: number;
  paymentStatus: EPaymentStatus;
}

export interface DebtPaymentListOut {
  payments: DebtPaymentRowOut[];
}

export enum EDebtRecalculationCause {
  PAYMENT_MINIMAL = 'PAYMENT_MINIMAL',
  PAYMENT_LESSER = 'PAYMENT_LESSER',
  PAYMENT_EXTRA = 'PAYMENT_EXTRA',
  PAYMENT_MISSED = 'PAYMENT_MISSED',
  WITHDRAWAL = 'WITHDRAWAL',
  DEBT_UPDATE = 'DEBT_UPDATE',
  PLAN_UPDATE = 'PLAN_UPDATE',
}

export interface DebtPlanLineOut {
  originalBalance: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
  strategyContribution: number;
  totalPaidSoFar: number;
  totalInterestPaidSoFar: number;
  paymentStatus: EPaymentStatus;
  paymentId: number | null;
  recalculationCause: EDebtRecalculationCause | null;
}

export interface DebtPlanRowOut extends DebtPlanLineOut {
  yearMonth: string;
}

export interface DebtPlanOut {
  planId: number;
  debtId: number;
  debtName: string;
  debtType: EDebtType;
  currency: CurrencyOut;
  horizon: EDebtPlanHorizon;
  cutoffAppliedPaymentId: number | null;
  rows: DebtPlanRowOut[];
}

/** Per-debt line in a merged plan month (DebtPlanLineOut + debtId). */
export interface MergedPlanDebtCellOut extends DebtPlanLineOut {
  debtId: number;
}

export interface MergedPlanDebtColumnOut {
  debtId: number;
  debtName: string;
  debtType: EDebtType;
}

export interface MergedPlanRowOut {
  yearMonth: string;
  budgetUsed: number;
  strategyAvailablePool: number;
  debts: MergedPlanDebtCellOut[];
}

export interface MergedPlanOut {
  planId: number;
  currency: CurrencyOut;
  horizon: EDebtPlanHorizon;
  cutoffAppliedPaymentId: number | null;
  debts: MergedPlanDebtColumnOut[];
  rows: MergedPlanRowOut[];
}

export enum ECalendarSyncStatus {
  IN_PROGRESS = 'IN_PROGRESS',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}

export interface GoogleCalendarStatusOut {
  connected: boolean;
  lastSyncAt: string | null;
  lastSyncStatus: ECalendarSyncStatus | null;
  lastSyncError: string | null;
}

export interface GoogleCalendarConnectUrlOut {
  authorizationUrl: string;
}

export interface PlanOut {
  planId: number;
  userId: number;
  name: string;
  type: EPlanType;
  status: EPlanStatus;
  currency: CurrencyOut;
  debtsOriginalTotal: number;
  debtsCurrentTotal: number;
  debtsRemaining: number;
  monthlyBudget: number | null;
  debtFreeDate: string | null;
  planProgress: number;
  debtsCount: number;
}

export interface CreatePlanIn {
  name: string;
  type: EPlanType;
}

export interface CreatePlanOut {
  planId: number;
}

export interface ActivatePlanIn {
  monthlyBudget: number;
}

export interface ActivatePlanOut {
  planId: number;
}

export interface UpdatePlanBudgetIn {
  monthlyBudget: number;
}

export interface UpdatePlanBudgetOut {
  planId: number;
  planSettingId: number;
  monthlyBudget: number;
  projectedDebtFreeYearMonth: string;
}

export interface BudgetForTargetIn {
  targetYearMonth: string;
}

export interface BudgetForTargetOut {
  requiredMonthlyBudget: number;
  minMonthlyBudget: number;
  targetYearMonth: string;
  projectedDebtFreeYearMonth: string;
  monthsUntilTarget: number;
  feasible: boolean;
}

export class ApiHttpError extends Error {
  status: number;
  errorCode?: string;

  constructor(message: string, status: number, errorCode?: string) {
    super(message);
    this.name = 'ApiHttpError';
    this.status = status;
    this.errorCode = errorCode;
  }
}

export interface FindPlansPageParams {
  page?: number;
  size?: number;
  type?: EPlanType;
  status?: EPlanStatus;
  searchTerm?: string;
  sort?: string[];
}

export const PLAN_LIST_SORT_DEFAULT: readonly string[] = ['createdAt,desc'];

export const PLAN_LIST_SORT_BY_UI_KEY = {
  'created-desc': ['createdAt,desc'],
  'created-asc': ['createdAt,asc'],
  'balance-desc': ['debtsCurrentTotal,desc'],
  'balance-asc': ['debtsCurrentTotal,asc'],
  'progress-desc': ['planProgress,asc'],
  'progress-asc': ['planProgress,desc'],
} as const satisfies Record<string, readonly string[]>;

export type PlanListSortUiKey = keyof typeof PLAN_LIST_SORT_BY_UI_KEY;

export interface PlansOverviewSummaryOut {
  totalRemaining: number;
  totalPaid: number;
  totalInterestAlreadySaved: number;
  totalInterestToBeSaved: number;
  totalMonthlyBudget: number;
  activePlansCount: number;
}

export interface PlanDetailSummaryOut {
  planName: string;
  totalRemaining: number;
  totalRemainingInterest: number;
  totalRemainingPrincipal: number;
  totalPaid: number;
  totalPaidInterest: number;
  totalPaidPrincipal: number;
  totalInterestAlreadySaved: number;
  totalInterestToBeSaved: number;
  maximalStrategyContribution: number;
  currentStrategyContribution: number;
  progress: number;
  activeDebtsCount: number;
  paidOffDebts: number;
  closedDebts: number;
  type: EPlanType;
  status: EPlanStatus;
  currency: CurrencyOut;
  budget: number;
  /** ISO-8601 year-month from backend YearMonth, e.g. "2028-06" */
  debtFreeDate: string;
  activeDebtsMinPaymentsSum: number;
}

class ApiService {
  // Token getters - read from localStorage for persistence
  private getAuthToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  private getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  /**
   * Initiates Google OAuth login with the specified tier and billing period
   */
  initiateGoogleLogin(tier: 'FREE' | 'PLUS' | 'PRO', period: 'MONTH' | 'YEAR' = 'MONTH'): void {
    window.location.href = `${API_BASE_URL}/api/auth/login/google?tier=${tier}&period=${period}`;
  }

  /**
   * Refreshes the access token using the refresh token
   */
  async refreshAccessToken(): Promise<TokenResponse | null> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return null;
    }

    const path = '/api/auth/refresh';
    try {
      const response = await fetch(`${API_BASE_URL}${path}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({ refreshToken }),
      });

      if (!response.ok) {
        return null;
      }

      const data: TokenResponse = await response.json();
      this.setTokens(data.accessToken, data.refreshToken);
      return data;
    } catch (error) {
      console.error('Failed to refresh token:', error);
      notifyApiUnreachable(path, error);
      return null;
    }
  }

  /**
   * Gets the current user information
   */
  async getCurrentUser(): Promise<User | null> {
    const token = this.getAuthToken();
    if (!token) {
      return null;
    }

    const path = '/api/auth/me';
    try {
      const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          const refreshed = await this.refreshAccessToken();
          if (refreshed) {
            const retryResponse = await fetch(`${API_BASE_URL}${path}`, {
              headers: {
                'Authorization': `Bearer ${refreshed.accessToken}`,
              },
            });
            if (retryResponse.ok) {
              return await retryResponse.json();
            }
            if (!retryResponse.ok) {
              notifyApiHttpError(path, retryResponse.status);
            }
          }
          this.clearTokens();
        } else {
          notifyApiHttpError(path, response.status);
        }
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get current user:', error);
      notifyApiUnreachable(path, error);
      return null;
    }
  }

  /**
   * Logs out the user by revoking the refresh token
   */
  async logout(): Promise<void> {
    const refreshToken = this.getRefreshToken();
    if (refreshToken) {
      try {
        await fetch(`${API_BASE_URL}/api/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({ refreshToken }),
        });
      } catch (error) {
        console.error('Failed to logout:', error);
      }
    }
    this.clearTokens();
  }

  /**
   * Stores tokens in localStorage for persistence across page refreshes
   * Note: This is the standard approach for JWT tokens in SPAs
   */
  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  }

  /**
   * Clears tokens from localStorage
   */
  clearTokens(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  /**
   * Checks if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.getAuthToken();
  }

  private buildAuthHeaders(token: string, init?: RequestInit): Headers {
    const headers = new Headers(init?.headers);
    headers.set('Authorization', `Bearer ${token}`);
    return headers;
  }

  /**
   * Any HTTP method with Bearer token; on 401 attempts refresh once and retries the same request.
   */
  async authorizedFetch(path: string, init: RequestInit = {}): Promise<Response> {
    const token = this.getAuthToken();
    if (!token) {
      throw new Error('Not authenticated');
    }

    const doFetch = (t: string) =>
      fetch(`${API_BASE_URL}${path}`, {
        ...init,
        headers: this.buildAuthHeaders(t, init),
      });

    try {
      let response = await doFetch(token);
      if (response.status === 401) {
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          response = await doFetch(refreshed.accessToken);
        } else {
          this.clearTokens();
        }
      }
      return response;
    } catch (error) {
      notifyApiUnreachable(path, error);
      throw error;
    }
  }

  /**
   * GET with Bearer token (optional extra `RequestInit` except `method` / `body`).
   */
  async authorizedGet(path: string, init?: Omit<RequestInit, 'method' | 'body'>): Promise<Response> {
    return this.authorizedFetch(path, { ...init, method: 'GET' });
  }

  /**
   * True if `body` should be sent as JSON (`Content-Type: application/json` unless already set).
   */
  private isJsonObjectBody(body: unknown): body is Record<string, unknown> {
    return (
      body !== null &&
      typeof body === 'object' &&
      !(body instanceof FormData) &&
      !(body instanceof Blob) &&
      !(body instanceof ArrayBuffer) &&
      !ArrayBuffer.isView(body) &&
      !(body instanceof URLSearchParams)
    );
  }

  /**
   * POST with Bearer token. Plain objects are JSON-stringified; `FormData`, `Blob`, `string`, etc. pass through as `body`.
   */
  async authorizedPost(
    path: string,
    body?: BodyInit | Record<string, unknown> | null,
    init?: Omit<RequestInit, 'body' | 'method'>
  ): Promise<Response> {
    const next: RequestInit = { ...init, method: 'POST' };
    if (body !== undefined && body !== null) {
      if (this.isJsonObjectBody(body)) {
        const headers = new Headers(init?.headers);
        if (!headers.has('Content-Type')) {
          headers.set('Content-Type', 'application/json');
        }
        next.headers = headers;
        next.body = JSON.stringify(body);
      } else {
        next.body = body as BodyInit;
      }
    }
    return this.authorizedFetch(path, next);
  }

  /**
   * PUT with Bearer token (same body rules as {@link authorizedPost}).
   */
  async authorizedPut(
    path: string,
    body?: BodyInit | Record<string, unknown> | null,
    init?: Omit<RequestInit, 'body' | 'method'>
  ): Promise<Response> {
    const next: RequestInit = { ...init, method: 'PUT' };
    if (body !== undefined && body !== null) {
      if (this.isJsonObjectBody(body)) {
        const headers = new Headers(init?.headers);
        if (!headers.has('Content-Type')) {
          headers.set('Content-Type', 'application/json');
        }
        next.headers = headers;
        next.body = JSON.stringify(body);
      } else {
        next.body = body as BodyInit;
      }
    }
    return this.authorizedFetch(path, next);
  }

  /**
   * DELETE with Bearer token.
   */
  async authorizedDelete(path: string, init?: Omit<RequestInit, 'method'>): Promise<Response> {
    return this.authorizedFetch(path, { ...init, method: 'DELETE' });
  }

  async getCurrencies(): Promise<CurrencyListOut> {
    const response = await this.authorizedGet('/api/v1/currency');
    if (!response.ok) {
      throw new Error(`Failed to load currencies (${response.status})`);
    }
    return response.json();
  }

  async getCountries(): Promise<CountryListOut> {
    const response = await this.authorizedGet('/api/v1/country');
    if (!response.ok) {
      throw new Error(`Failed to load countries (${response.status})`);
    }
    return response.json();
  }

  async completeOnboarding(body: CompleteOnboardingIn): Promise<CompleteOnboardingOut> {
    const response = await this.authorizedPost('/api/v1/user/onboarding', body);
    if (!response.ok) {
      let errorCode: string | undefined;
      let message = `Failed to complete onboarding (${response.status})`;
      try {
        const payload = (await response.json()) as { errorCode?: unknown; message?: unknown };
        if (typeof payload.errorCode === 'string') {
          errorCode = payload.errorCode;
        }
        if (typeof payload.message === 'string') {
          message = payload.message;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(message, response.status, errorCode);
    }
    return response.json();
  }

  async getUserProfile(): Promise<UserProfileOut> {
    const response = await this.authorizedGet('/api/v1/user/profile');
    if (!response.ok) {
      let message = `Failed to load profile (${response.status})`;
      try {
        const payload = (await response.json()) as { message?: unknown };
        if (typeof payload.message === 'string') {
          message = payload.message;
        }
      } catch {
        // ignore
      }
      throw new ApiHttpError(message, response.status);
    }
    return response.json();
  }

  async updateUserProfile(body: UpdateUserProfileIn): Promise<UserProfileOut> {
    const response = await this.authorizedPut('/api/v1/user/profile', body as unknown as Record<string, unknown>);
    if (!response.ok) {
      let message = `Failed to update profile (${response.status})`;
      try {
        const payload = (await response.json()) as { message?: unknown };
        if (typeof payload.message === 'string') {
          message = payload.message;
        }
      } catch {
        // ignore
      }
      throw new ApiHttpError(message, response.status);
    }
    return response.json();
  }

  async getPlansPage(params: FindPlansPageParams = {}): Promise<PageResponse<PlanOut>> {
    const {
      page = 0,
      size = 12,
      type,
      status,
      searchTerm,
      sort = [...PLAN_LIST_SORT_DEFAULT],
    } = params;

    const query = new URLSearchParams();
    query.set('page', String(page));
    query.set('size', String(size));
    if (type != null) {
      query.set('type', type);
    }
    if (status != null) {
      query.set('status', status);
    }
    const term = searchTerm?.trim();
    if (term) {
      query.set('searchTerm', term);
    }
    for (const s of sort) {
      query.append('sort', s);
    }

    const response = await this.authorizedGet(`/api/v1/plan?${query.toString()}`);
    if (!response.ok) {
      throw new Error(`Failed to load plans (${response.status})`);
    }
    return response.json();
  }

  async getPlansOverview(): Promise<PlansOverviewSummaryOut> {
    const response = await this.authorizedGet('/api/v1/plan/overview');
    if (!response.ok) {
      throw new Error(`Failed to load plan overview (${response.status})`);
    }
    return response.json();
  }

  async getPlanDetailOverview(planId: number): Promise<PlanDetailSummaryOut> {
    const response = await this.authorizedGet(`/api/v1/plan/${planId}/overview`);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to load plan detail overview (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async getInitiatedPlanDebts(planId: number): Promise<DebtListInitiatedPlanOut> {
    const response = await this.authorizedGet(`/api/v1/plan/${planId}/initiated-debts`);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to load initiated plan debts (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async getDisplayedPlanDebts(planId: number): Promise<DebtListDisplayedPlanOut> {
    const response = await this.authorizedGet(`/api/v1/plan/${planId}/displayed-debts`);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to load displayed plan debts (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async getDebtPlan(
    planId: number,
    debtId: number,
    params: { horizon?: EDebtPlanHorizon; cutoffAppliedPaymentId?: number; unpaidOnly?: boolean } = {},
  ): Promise<DebtPlanOut> {
    const query = new URLSearchParams();
    if (params.horizon != null) {
      query.set('horizon', params.horizon);
    }
    if (params.cutoffAppliedPaymentId != null) {
      query.set('cutoffAppliedPaymentId', String(params.cutoffAppliedPaymentId));
    }
    if (params.unpaidOnly) {
      query.set('unpaidOnly', 'true');
    }
    const qs = query.toString();
    const path = `/api/v1/plan/${planId}/debt/${debtId}/debt-plan${qs ? `?${qs}` : ''}`;
    const response = await this.authorizedGet(path);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to load debt plan (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async getMergedPlan(
    planId: number,
    params: { horizon?: EDebtPlanHorizon; cutoffAppliedPaymentId?: number; unpaidOnly?: boolean } = {},
  ): Promise<MergedPlanOut> {
    const query = new URLSearchParams();
    if (params.horizon != null) {
      query.set('horizon', params.horizon);
    }
    if (params.cutoffAppliedPaymentId != null) {
      query.set('cutoffAppliedPaymentId', String(params.cutoffAppliedPaymentId));
    }
    if (params.unpaidOnly) {
      query.set('unpaidOnly', 'true');
    }
    const qs = query.toString();
    const path = `/api/v1/plan/${planId}/merged-plan${qs ? `?${qs}` : ''}`;
    const response = await this.authorizedGet(path);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to load merged plan (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async getDebtPayments(
    planId: number,
    debtId: number,
    params: { fromDate?: string; toDate?: string } = {},
  ): Promise<DebtPaymentListOut> {
    const query = new URLSearchParams();
    if (params.fromDate != null) {
      query.set('fromDate', params.fromDate);
    }
    if (params.toDate != null) {
      query.set('toDate', params.toDate);
    }
    const qs = query.toString();
    const path = `/api/v1/plan/${planId}/debt/${debtId}/payments${qs ? `?${qs}` : ''}`;
    const response = await this.authorizedGet(path);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to load debt payments (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async createPlan(payload: CreatePlanIn): Promise<CreatePlanOut> {
    const response = await this.authorizedPost('/api/v1/plan', payload as unknown as Record<string, unknown>);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to create plan (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async activatePlan(planId: number, payload: ActivatePlanIn): Promise<ActivatePlanOut> {
    const path = `/api/v1/plan/${planId}/activate`;
    const response = await this.authorizedPut(path, payload as unknown as Record<string, unknown>);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to activate plan (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async updatePlanBudget(planId: number, payload: UpdatePlanBudgetIn): Promise<UpdatePlanBudgetOut> {
    const path = `/api/v1/plan/${planId}/budget`;
    const response = await this.authorizedPut(path, payload as unknown as Record<string, unknown>);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to update plan budget (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async calculateBudgetForTarget(planId: number, payload: BudgetForTargetIn): Promise<BudgetForTargetOut> {
    const path = `/api/v1/plan/${planId}/budget-for-target`;
    const response = await this.authorizedPost(path, payload as unknown as Record<string, unknown>);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to calculate budget for target (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async createPayment(planId: number, debtId: number, payload: PaymentIn): Promise<void> {
    const path = `/api/v1/plan/${planId}/debt/${debtId}/payment`;
    const response = await this.authorizedPost(path, payload as unknown as Record<string, unknown>);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to create payment (${response.status})`, response.status, errorCode);
    }
  }

  async createExtraPayment(planId: number, debtId: number, payload: ExtraPaymentIn): Promise<void> {
    const path = `/api/v1/plan/${planId}/debt/${debtId}/extra-payment`;
    const response = await this.authorizedPost(path, payload as unknown as Record<string, unknown>);
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to create extra payment (${response.status})`, response.status, errorCode);
    }
  }

  async createDebt(planId: number, payload: CreateDebtIn): Promise<CreateDebtOut> {
    const response = await this.authorizedPost(
      `/api/v1/plan/${planId}/debt`,
      payload as unknown as Record<string, unknown>,
    );
    if (!response.ok) {
      let errorCode: string | undefined;
      try {
        const body = (await response.json()) as { errorCode?: unknown };
        if (typeof body.errorCode === 'string') {
          errorCode = body.errorCode;
        }
      } catch {
        errorCode = undefined;
      }
      throw new ApiHttpError(`Failed to create debt (${response.status})`, response.status, errorCode);
    }
    return response.json();
  }

  async getGoogleCalendarStatus(): Promise<GoogleCalendarStatusOut> {
    const response = await this.authorizedGet('/api/v1/calendar/google/status');
    if (!response.ok) {
      throw new ApiHttpError(`Failed to load Google Calendar status (${response.status})`, response.status);
    }
    return response.json();
  }

  async getGoogleCalendarConnectUrl(planId: number): Promise<GoogleCalendarConnectUrlOut> {
    const response = await this.authorizedGet(
      `/api/v1/calendar/google/connect-url?planId=${encodeURIComponent(String(planId))}`,
    );
    if (!response.ok) {
      throw new ApiHttpError(`Failed to get Google Calendar connect URL (${response.status})`, response.status);
    }
    return response.json();
  }

  async disconnectGoogleCalendar(): Promise<void> {
    const response = await this.authorizedDelete('/api/v1/calendar/google/disconnect');
    if (!response.ok) {
      throw new ApiHttpError(`Failed to disconnect Google Calendar (${response.status})`, response.status);
    }
  }

  async requestPlanCalendarSync(planId: number): Promise<void> {
    const response = await this.authorizedPost(`/api/v1/plan/${planId}/calendar/sync`, {});
    if (!response.ok) {
      throw new ApiHttpError(`Failed to request calendar sync (${response.status})`, response.status);
    }
  }
}

export const apiService = new ApiService();

