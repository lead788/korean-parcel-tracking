# korean-parcel-tracking — 택배 배송조회 (Korean parcel tracking)

[![npm](https://img.shields.io/npm/v/korean-parcel-tracking.svg)](https://www.npmjs.com/package/korean-parcel-tracking) [![license](https://img.shields.io/npm/l/korean-parcel-tracking.svg)](LICENSE)

**택배사와 운송장번호로 배송 상태를 조회하는 Node.js 라이브러리.** Track Korean parcels by carrier and tracking number.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-parcel-tracking
```

```js
const { trackParcel } = require('korean-parcel-tracking');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await trackParcel({ carrier: 'sample-carrier', trackingNumber: 'sample-trackingNumber' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-parcel-tracking)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await trackParcel({ carrier: 'sample-carrier', trackingNumber: 'sample-trackingNumber' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `trackParcel()` | 택배 배송조회 | 10P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `trackParcel(input, options?)` — 택배 배송조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `carrier` | string | 필수 | 택배사 코드입니다. 예: `cj`, `hanjin`, `lotte`, `logen`, `epost-domestic`. 전체 코드는 위 상태 표 또는 `/rest/parcel_tracking_carriers`의 `code`를 쓰세요. 대소문자는 구분하지 않습니다. |
| `trackingNumber` | string | 필수 | 운송장번호입니다. 영문·숫자·하이픈만 40자 이하로 보냅니다. 하이픈은 자동으로 지우며, 중간에 공백이 있으면 형식 오류입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**지원하는 택배사는요?**

carrier 값은 개발가이드의 택배사 목록을 확인하세요.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

**먼저 요금 없이 확인할 수 있나요?**

`{ test: true }` 옵션으로 요금 없는 고정 응답을 받아 연동을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-geocode | [npm](https://www.npmjs.com/package/korean-geocode) | [GitHub](https://github.com/lead788/korean-geocode) |

## 링크

- [개발가이드](https://apick.app/dev_guide/parcel_tracking?utm_source=github&utm_medium=lib&utm_campaign=korean-parcel-tracking)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-parcel-tracking)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
