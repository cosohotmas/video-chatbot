# CONVERSATION_LOG — video-chatbot

## 2026-12-05
- 아름아름(중고장터) 프로젝트 접음
- 일기 앱 프로젝트 접음 ("아닌데" 피드백)
- `/Users/aspirinirony/Downloads/영상을 생성해 주는 챗봇 앱.md` 확인
- `pixel_office/docs/기획서.md` 참조하여 풀스택 기획서 작성 시작
- 확인된 요구사항:
  - 챗봇 UI (React 기반): 프롬프트 입력창, 응답창, 버튼
  - OpenAI API 연동: 사용자 입력 → AI 응답 생성
  - AI 영상 생성 API 연동 (Runway ML / Pika / HeyGen 등): 프롬프트 기반 영상 생성
  - 영상 저장 및 공유: S3 또는 로컬 저장, 다운로드 버튼
  - 웹 + 모바일 웹 (풀스택)
  - GitHub Achievement: Pull Shark x3 목표 (PR 3개 이상 머지)
- `docs/기획서.md` 생성 완료

## 2026-12-05 (수정)
- 사용자 가격 정책 검토 결과 반영:
  - OpenAI API → Gemini 1.5 Flash (무료 등급)로 교체
  - 영상 생성 API 직접 연동 제거 → Runway 웹 무료 플랜 사용자 직접 연동 방식(목업)로 변경
  - 보안 강화: 모든 AI 호출은 백엔드(FastAPI)를 경유, 프론트에서 API 키 노출 금지
  - Vite 환경변수: `import.meta.env.VITE_...` 사용 원칙
- backend/main.py: OpenAI → Gemini 교체, 영상 생성 목업(Runway 웹 링크 제공)
- frontend/src/components/ChatInterface.tsx: 최적화된 프롬프트 표시 + 복사 버튼 + Runway 웹 링크
- backend/requirements.txt: openai → google-generativeai 교체
- backend/.env.example: OPENAI_API_KEY → GEMINI_API_KEY 교체
- docs/기획서.md: 1~7절 전체를 Gemini + 목업 기준으로 재작성
- AGENTS.md: 기술 스택 및 비용 0원 조건을 Gemini 기준으로 수정