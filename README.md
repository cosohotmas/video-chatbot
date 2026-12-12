# Video Chatbot App

텍스트로 영상 제작 요청을 하면 AI 챗봇이 프롬프트를 분석·최적화하고, AI 영상 생성 API를 연동해 짧은 영상을 생성·공유하는 풀스택 서비스입니다.

## 프로젝트 구조

```
video-chatbot/
├── AGENTS.md
├── CONVERSATION_LOG.md
├── Dockerfile
├── README.md
├── .github/workflows/
│   └── ci.yml
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
├── docs/
│   └── 기획서.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── index.css
        └── components/
            └── ChatInterface.tsx
```

## 최우선 조건 — 비용 0원

개발·시험·배포·운영 예산은 모두 0원입니다. OpenAI API, 영상 생성 API, 호스팅, DB, 저장소, CI를 선택할 때 무료 플랜을 먼저 확인합니다.

## 로컬 실행

### 백엔드
```bash
cd backend
cp .env.example .env
# .env에 OPENAI_API_KEY 등 설정
pip install -r requirements.txt
python main.py
# http://localhost:8000
```

### 프론트엔드
```bash
cd frontend
npm install
npm run dev
# http://localhost:5173
```

### Docker (전체)
```bash
docker build -t video-chatbot .
docker run -p 80:80 -p 8000:8000 video-chatbot
```

## 개발 로드맵 (Pull Shark x3)

| PR | 브랜치 | 내용 |
|----|--------|------|
| PR 1 | `feat/chat-ui` | 챗봇 UI 프로토타입 |
| PR 2 | `feat/openai-integration` | OpenAI API 연동 및 프롬프트 최적화 |
| PR 3 | `feat/video-generation` | AI 영상 생성 API 연동 및 미리보기·다운로드 |

PR 머지는 사용자가 직접 수행합니다.

## 검증

- 백엔드: `ruff check .`, `pytest`
- 프론트엔드: `npm run typecheck`, `npm run build`