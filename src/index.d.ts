export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface TrackParcelInput {
	/** 택배사 코드입니다. 예: `cj`, `hanjin`, `lotte`, `logen`, `epost-domestic`. 전체 코드는 위 상태 표 또는 `/rest/parcel_tracking_carriers`의 `code`를 쓰세요. 대소문자는 구분하지 않습니다. */
	carrier: string;
	/** 운송장번호입니다. 영문·숫자·하이픈만 40자 이하로 보냅니다. 하이픈은 자동으로 지우며, 중간에 공백이 있으면 형식 오류입니다. */
	trackingNumber: string;
}
/** 택배 배송조회 */
export function trackParcel(input: TrackParcelInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	trackParcel(input: TrackParcelInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof trackParcel;
export default main;
