import os

import google.generativeai as genai
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv()

app = FastAPI(title="Video Chatbot API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Gemini API 설정 (무료 등급)
gemini_api_key = os.getenv("GEMINI_API_KEY")
if gemini_api_key and gemini_api_key != "your-gemini-api-key-here":
    genai.configure(api_key=gemini_api_key)


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    response: str
    videoUrl: str | None = None
    optimizedPrompt: str | None = None


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/api/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    if not req.message.strip():
        raise HTTPException(status_code=400, detail="메시지를 입력해 주세요.")

    # 1단계: Gemini로 프롬프트 최적화 (무료 등급)
    optimized_prompt = None
    ai_response = ""

    if gemini_api_key and gemini_api_key != "your-gemini-api-key-here":
        try:
            model = genai.GenerativeModel("gemini-flash-latest")
            result = model.generate_content(
                f"""사용자가 입력한 텍스트를 AI 영상 생성에 최적화된 영문 프롬프트로 변환하세요.
사용자 입력: "{req.message}"

출력 형식:
1. 한국어로 사용자에게 설명 (어떤 영상을 만들지)
2. "최적화된 프롬프트:" 다음에 영문 프롬프트만 작성

예시:
한국어 설명: 물의 순환을 설명하는 애니메이션 영상입니다.
최적화된 프롬프트: A 1-minute animation explaining the water cycle for elementary school students, bright colors, simple characters, educational style, with subtitles.
"""
            )
            ai_response = result.text or "영상 생성 요청을 처리했습니다."

            # 최적화된 프롬프트 추출 (간단한 파싱)
            if "최적화된 프롬프트:" in ai_response:
                optimized_prompt = ai_response.split("최적화된 프롬프트:")[-1].strip()
        except Exception as e:  # noqa: BLE001
            ai_response = f"Gemini API 연동 중 오류가 발생했습니다: {e!s}"
    else:
        ai_response = "GEMINI_API_KEY가 설정되지 않았습니다. .env 파일에 API 키를 입력해 주세요. 키가 없어도 챗 UI는 테스트할 수 있습니다."

    # 2단계: 영상 생성은 목업(플레이스홀더)로 대체
    # Runway/Pika/HeyGen API는 유료이므로, 앱에서는 직접 연동하지 않음.
    # 사용자가 최적화된 프롬프트를 복사해 Runway 웹 무료 플랜에 붙여넣는 방식 권장.
    video_url = None
    if optimized_prompt:
        video_url = f"https://runwayml.com/create?prompt={optimized_prompt[:100]}"  # Runway 웹 링크 예시

    return ChatResponse(
        response=ai_response,
        videoUrl=video_url,
        optimizedPrompt=optimized_prompt,
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", "8000")))# PR 2: Gemini API 연동
