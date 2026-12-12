# AGENTS.md — video-chatbot 프로젝트 규칙

이 파일은 워크스페이스 루트 AGENTS.md를 상속받아 이 프로젝트에 구체화합니다.
충돌 시: 프로젝트 규칙 > 워크스페이스 AGENTS.md > 전역 AGENTS.md.
단 보안·GitHub 규칙은 예외 없이 적용됩니다.

## 1. 프로젝트 개요
- 이름: 영상 생성 챗봇 앱 (가제: video-chatbot)
- 목적: 사용자가 텍스트로 영상 제작 요청을 하면 챗봇이 프롬프트를 분석·최적화하고, 최적화된 프롬프트를 사용자에게 제공해 Runway 웹 등에서 영상을 생성할 수 있도록 지원하는 풀스택 서비스
- 스택: Frontend (React + TypeScript + Vite) + Backend (Python + FastAPI) + Gemini 1.5 Flash (무료 등급)
- 배포: Dockerfile + `.github/workflows/` (CI)

## 2. 최우선 조건 — 비용 0원 (pixel_office 참조)
- 개발·시험·배포·운영 예산은 모두 0원입니다.
- Gemini API(무료 등급), Runway 웹 무료 플랜, 호스팅, DB, 저장소, CI를 선택할 때 기능과 편의보다 0원 조건을 먼저 확인합니다.
- 유료 플랜, 자동 전환, 초과 과금 설정은 사용하지 않습니다. 무료 한도에 도달하면 기능을 중단하거나 확인된 무료 대안으로 전환합니다.
- 과금 여부가 [확인필요]인 서비스는 실행과 배포를 보류합니다.

## 3. Git 규칙
- `main` 직접 커밋 금지. 작업 브랜치 + PR로 병합.
- PR 머지는 사용자가 직접 수행.
- 머지된 브랜치는 자동 폐기 (원격 + 로컬).
- Pull Shark x3 목표: PR 3개 이상 머지.

## 4. 보안
- API 키·토큰·비밀번호 커밋 금지.
- `.env*`(단 `.env.example`)·`*.orig`·`node_modules`·`dist`는 `.gitignore`에 포함.
- 비밀값을 문서·로그에 적지 않음.

## 5. 검증·완료
- 프론트: 타입체크 + 빌드. 백엔드: `ruff` + `pytest`.
- 검증하지 않은 항목은 "완료"가 아님.