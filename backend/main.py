from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS 설정 (프론트엔드에서 백엔드로 요청을 보낼 때 보안 뚫어주는 것)
# 실제 배포 때는 구체적인 도메인을 적어야 하지만, 개발 중엔 "*"로 다 열어둡니다.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Hello Global Pulse! 지구 서버가 정상 작동 중입니다."}

@app.get("/pulse")
def get_pulse():
    # 나중에 여기에 AI가 분석한 데이터가 들어갈 자리입니다.
    # 지금은 테스트용 가짜 데이터(서울 좌표)를 보냅니다.
    return {
        "location": "Seoul",
        "lat": 37.5665,
        "lon": 126.9780,
        "intensity": 0.8
    }