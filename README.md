# 제국 — 개인 AI 에이전트 (Be My Agent 공모전 데모)

> **Now available as a paid skill:** [Inbox Day Brief on Agensi](https://www.agensi.io/skills/inbox-day-brief-email-triage-deadline-brief-for-agent-2b3ecd86) — the production version of this demo. Your own agent runs it against your connected mail and calendar: email triage, deadline priorities, and a 2-minute morning brief. $5 one-time.

## 라이브 데모

- **데모:** https://ciel7565.github.io/be-my-agent-jeon-chan-ung/
- **저장소:** https://github.com/ciel7565/be-my-agent-jeon-chan-ung

## 제출 정보

- 제출자: Jeon chan ung
- 공모전: 2026 비 마이 에이전트 (Be My Agent)
- 마감: 2026-12-12 (토) 15:00 KST
- 프로젝트 이름: 제국 — 개인 AI 에이전트
- 한 줄 설명: 말만 하면, 일이 됩니다 — 메일 확인부터 일정 정리, 공모전 제출까지 알아서 챙겨주는 개인 AI 에이전트

### Claude Academy 배지 (3개, Jeon chan ung, 2026-12-10 발급)

- Introduction to evals: https://academy.claude.com/badges/98a0bc7d-a93c-414b-97d8-8e87b82f520c
- Claude Code in action: https://academy.claude.com/badges/a1e21edd-7c12-47fc-b3d3-958e0d208db7
- Introduction to Claude Tag: https://academy.claude.com/badges/3b3c99f5-5101-4c91-bd4a-4dfbdc3954bc

> **데모 버전입니다.** 이 저장소의 데모는 오프라인 샘플 데이터만 사용합니다.
> 실제 Gmail·캘린더와 연결되지 않았습니다.

## 이 에이전트는 무엇을 하나요?

"말만 하면, 일이 됩니다" — 개인 AI 에이전트 **제국**의 데모입니다.

1. **Gmail 정리 (샘플)** — 메일을 구직 / 공모전 / 정보보안 지원사업 / 프로모션 / 정보로 나눠 보여줍니다.
2. **오늘 일정 (샘플)** — 하루 일정을 한눈에 보여줍니다.
3. **할 일 체크리스트** — 공모전 제출 전 체크리스트를 체크할 수 있습니다.
4. **메일 자동 분류 체험** — 제목·본문을 붙여넣으면 규칙 기반으로 분류합니다. 서버로 전송되지 않습니다.

## 실행 방법

별도 설치가 필요 없습니다.

1. 이 저장소를 내려받습니다.
2. `index.html` 파일을 브라우저로 엽니다. (또는 위 라이브 데모 링크를 엽니다.)
3. 끝입니다. 인터넷 연결 없이도 데모 화면이 동작합니다.

## 데모 데이터 경고

- 화면에 보이는 메일·일정·할 일은 모두 **샘플**입니다. `[샘플]` 표시가 없는 일정 문구도 데모용입니다.
- 실제 메일 내용, 실제 일정, 실제 개인정보는 이 저장소에 없습니다.
- 데모에 API 키, 비밀번호, 토큰을 입력하지 마세요.

## 구조

```
index.html     # 데모 화면 (단일 페이지)
app.js         # 데모 로직: 샘플 데이터, 규칙 기반 분류 (외부 호출 없음)
README.md      # 이 문서
SUBMISSION.md  # AIFactory 제출용 복사-붙여넣기 텍스트
SECURITY.md    # 보안 방침
.gitignore     # Node 템플릿 (.env 등 무시)
```

## 보안

- 하드코딩된 API 키·시크릿·토큰이 없습니다.
- `.env`, 자격증명 파일은 `.gitignore`로 제외됩니다. (자세한 내용은 `SECURITY.md`)
- 데모는 외부 서버로 데이터를 보내지 않고, 외부에서 데이터를 가져오지도 않습니다.
- 실제 개인정보나 고객 데이터를 데모·저장소에 넣지 마세요.

## TODO (실제 서비스로 만들려면 — 사용자가 직접 해야 합니다)

- [x] GitHub Pages로 배포하고 배포 URL 확보하기 — https://ciel7565.github.io/be-my-agent-jeon-chan-ung/
- [ ] 실제 Gmail / Google Calendar를 OAuth로 연결하기 (이 데모에는 연결 코드가 없습니다)
- [x] Claude Academy 배지 3개 공유 링크를 제출물에 넣기 — SUBMISSION.md 및 위 배지 목록 참조
- [ ] AIFactory에서 최종 제출 버튼을 직접 누르고 완료 화면 캡처하기
- [ ] 제출 완료 여부를 AIFactory 제출 목록에서 직접 확인하기

**주의:** AIFactory 제출·로그인은 이 저장소나 에이전트가 대신할 수 없습니다. 최종 제출은 본인이 직접 해야 합니다.
