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
}

export const apiService = new ApiService();

