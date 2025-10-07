# 🚀 VibeCoding ToDo List

Docker로 배포하는 미니 ToDo List 웹앱 - Vanilla JavaScript로 구현한 모던하고 접근성 좋은 할 일 관리 애플리케이션

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Docker](https://img.shields.io/badge/docker-ready-brightgreen.svg)
![Nginx](https://img.shields.io/badge/nginx-alpine-green.svg)

## 📋 목차

- [기능 소개](#-기능-소개)
- [기술 스택](#-기술-스택)
- [프로젝트 구조](#-프로젝트-구조)
- [빠른 시작](#-빠른-시작)
- [Docker 빌드 및 실행](#-docker-빌드-및-실행)
- [기능 검증 체크리스트](#-기능-검증-체크리스트)
- [CI/CD 설정](#-cicd-설정)
- [보안 및 최적화](#-보안-및-최적화)
- [배포 전략](#-배포-전략)
- [라이선스](#-라이선스)

## ✨ 기능 소개

- ✅ **할 일 추가/완료/삭제** - 간단하고 직관적인 인터페이스
- 🎯 **필터링** - 전체/완료/미완료 항목 필터링
- 💾 **로컬스토리지 영속화** - 페이지 새로고침 후에도 데이터 유지
- ♿ **접근성** - ARIA 라벨, 키보드 네비게이션 지원
- 🎨 **모던 UI/UX** - 그라디언트, 애니메이션, 반응형 디자인
- 🐳 **Docker 지원** - Nginx 기반 정적 서버
- 🔒 **보안 헤더** - CSP, X-Frame-Options 등 적용
- ⚡ **최적화** - Gzip 압축, 캐싱 헤더 설정

## 🛠 기술 스택

### Frontend
- **HTML5** - 시맨틱 마크업
- **CSS3** - CSS 변수, Flexbox, 애니메이션
- **JavaScript (ES6)** - 클래스 기반 아키텍처
- **LocalStorage API** - 데이터 영속화

### Infrastructure
- **Docker** - 컨테이너화
- **Nginx Alpine** - 경량 웹 서버
- **GitHub Actions** - CI/CD 파이프라인

## 📁 프로젝트 구조

```
cloud-1007-docker/
├── .github/
│   └── workflows/
│       └── docker-build-push.yml  # CI/CD 워크플로우
├── public/                         # 정적 파일
│   ├── index.html                  # 메인 HTML
│   ├── styles.css                  # 스타일시트
│   ├── app.js                      # 애플리케이션 로직
│   └── assets/                     # 이미지, 폰트 등
├── Dockerfile                      # Docker 이미지 정의
├── nginx.conf                      # Nginx 설정 (보안 + 캐싱)
├── .dockerignore                   # Docker 빌드 제외 파일
└── README.md                       # 프로젝트 문서
```

## 🚀 빠른 시작

### 로컬 개발 (정적 서버)

간단히 `public/` 디렉토리를 정적 서버로 실행:

```bash
# Python 3
cd public && python3 -m http.server 8000

# Node.js (http-server)
npx http-server public -p 8000

# PHP
php -S localhost:8000 -t public
```

브라우저에서 `http://localhost:8000` 접속

### Docker 없이 개발

`public/index.html` 파일을 브라우저로 직접 열어도 동작합니다.

## 🐳 Docker 빌드 및 실행

### 1. Docker 이미지 빌드

```bash
docker build -t vibecoding-todo:1.0 .
```

**빌드 옵션:**

```bash
# 캐시 없이 빌드
docker build --no-cache -t vibecoding-todo:1.0 .

# 다른 태그로 빌드
docker build -t vibecoding-todo:latest .
docker build -t vibecoding-todo:v1.1 .
```

### 2. 컨테이너 실행

```bash
docker run -d -p 8080:80 --name todo vibecoding-todo:1.0
```

**고급 실행 옵션:**

```bash
# 리소스 제한 설정
docker run -d \
  -p 8080:80 \
  --name todo \
  --memory=256m \
  --cpus=0.5 \
  --restart=unless-stopped \
  vibecoding-todo:1.0

# 환경 변수 설정 (필요시)
docker run -d \
  -p 8080:80 \
  --name todo \
  -e TZ=Asia/Seoul \
  vibecoding-todo:1.0

# 로그 확인
docker logs -f todo

# 헬스체크 상태 확인
docker inspect --format='{{.State.Health.Status}}' todo
```

### 3. 접속 확인

```bash
# 웹 브라우저에서
open http://localhost:8080

# curl로 확인
curl http://localhost:8080
curl http://localhost:8080/health
```

### 4. 컨테이너 관리

```bash
# 컨테이너 중지
docker stop todo

# 컨테이너 시작
docker start todo

# 컨테이너 재시작
docker restart todo

# 컨테이너 삭제
docker rm -f todo

# 이미지 삭제
docker rmi vibecoding-todo:1.0

# 실행 중인 컨테이너 확인
docker ps

# 리소스 사용량 확인
docker stats todo
```

## ✅ 기능 검증 체크리스트

웹앱이 정상 동작하는지 확인하세요:

- [ ] **페이지 로드**: `http://localhost:8080` 접속 시 정상 표시
- [ ] **할 일 추가**: 입력창에 텍스트 입력 후 "추가" 버튼 클릭
- [ ] **할 일 완료**: 체크박스 클릭 시 완료 상태 토글
- [ ] **할 일 삭제**: 삭제(X) 버튼 클릭 시 항목 제거
- [ ] **필터 동작**:
  - [ ] "전체" 클릭 시 모든 항목 표시
  - [ ] "미완료" 클릭 시 미완료 항목만 표시
  - [ ] "완료" 클릭 시 완료 항목만 표시
- [ ] **통계 업데이트**: 필터 버튼의 카운트가 실시간 업데이트
- [ ] **영속화**: 페이지 새로고침 후 데이터 유지 확인
- [ ] **키보드 네비게이션**:
  - [ ] Tab 키로 요소 간 이동
  - [ ] Enter/Space로 체크박스 토글
  - [ ] 화살표 키로 할 일 목록 탐색
- [ ] **반응형**: 모바일/데스크톱 화면 크기에서 정상 표시
- [ ] **헬스체크**: `http://localhost:8080/health` 접속 시 "healthy" 응답

### 자동화된 테스트 스크립트

```bash
#!/bin/bash
# test-app.sh

echo "🧪 Testing VibeCoding ToDo App..."

# 컨테이너 실행
docker run -d --name todo-test -p 8080:80 vibecoding-todo:1.0
sleep 5

# 테스트
echo "✓ Testing main page..."
curl -f http://localhost:8080/ | grep -q "VibeCoding ToDo" || exit 1

echo "✓ Testing health endpoint..."
curl -f http://localhost:8080/health | grep -q "healthy" || exit 1

echo "✓ Testing static files..."
curl -f http://localhost:8080/styles.css > /dev/null || exit 1
curl -f http://localhost:8080/app.js > /dev/null || exit 1

echo "✓ Testing security headers..."
curl -I http://localhost:8080/ | grep -q "X-Content-Type-Options: nosniff" || exit 1
curl -I http://localhost:8080/ | grep -q "X-Frame-Options: SAMEORIGIN" || exit 1

# 정리
docker stop todo-test && docker rm todo-test

echo "✅ All tests passed!"
```

## 🔄 CI/CD 설정

### GitHub Actions

프로젝트에 GitHub Actions 워크플로우가 포함되어 있습니다.

#### 필수 Secrets 설정

GitHub Repository → Settings → Secrets and variables → Actions:

```
DOCKER_USERNAME=<your-docker-hub-username>
DOCKER_PASSWORD=<your-docker-hub-token>
```

#### 워크플로우 트리거

- **Push to main**: 자동 빌드 및 배포
- **Push tags (v*.*.*)**: 버전 태그 배포
- **Pull Request**: 빌드 및 테스트만 실행

#### 워크플로우 단계

1. **Lint and Validate** - 코드 검증
2. **Build and Test** - Docker 이미지 빌드 및 테스트
3. **Scan for Vulnerabilities** - Trivy 보안 스캔
4. **Push to Registry** - Docker Hub/GHCR에 푸시
5. **Deploy** - 배포 서버에 자동 배포 (선택사항)

### Docker Hub 배포

```bash
# 수동 푸시
docker login
docker tag vibecoding-todo:1.0 your-username/vibecoding-todo:1.0
docker push your-username/vibecoding-todo:1.0

# 다운로드 및 실행
docker pull your-username/vibecoding-todo:1.0
docker run -d -p 8080:80 your-username/vibecoding-todo:1.0
```

### GitHub Container Registry (GHCR)

```bash
# GHCR 로그인
echo $GITHUB_TOKEN | docker login ghcr.io -u USERNAME --password-stdin

# 태그 및 푸시
docker tag vibecoding-todo:1.0 ghcr.io/username/vibecoding-todo:1.0
docker push ghcr.io/username/vibecoding-todo:1.0
```

## 🔒 보안 및 최적화

### 보안 헤더

Nginx 설정에 다음 헤더가 적용되어 있습니다:

- ✅ `X-Frame-Options: SAMEORIGIN` - 클릭재킹 방지
- ✅ `X-Content-Type-Options: nosniff` - MIME 스니핑 방지
- ✅ `X-XSS-Protection: 1; mode=block` - XSS 방지
- ✅ `Content-Security-Policy` - XSS 및 데이터 주입 방지
- ✅ `Referrer-Policy` - 레퍼러 정보 제어
- ✅ `Permissions-Policy` - 브라우저 기능 제한

### 성능 최적화

- **Gzip 압축**: 텍스트 파일 압축 전송
- **캐싱 전략**:
  - HTML: `no-cache` (항상 최신)
  - CSS/JS: 7일 캐싱
  - 이미지: 30일 캐싱
  - 폰트: 365일 캐싱

### 컨테이너 보안

```bash
# 리소스 제한
docker run -d \
  -p 8080:80 \
  --name todo \
  --memory=256m \              # 메모리 제한
  --cpus=0.5 \                 # CPU 제한
  --read-only \                # 읽기 전용 파일시스템
  --tmpfs /tmp:rw,noexec,nosuid \
  --cap-drop=ALL \             # 모든 capability 제거
  vibecoding-todo:1.0
```

### 취약점 스캔

```bash
# Trivy로 이미지 스캔
docker run --rm \
  -v /var/run/docker.sock:/var/run/docker.sock \
  aquasec/trivy image vibecoding-todo:1.0

# Docker Bench Security
docker run --rm --net host --pid host --cap-add audit_control \
  -v /var/lib:/var/lib \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -v /etc:/etc \
  docker/docker-bench-security
```

## 📦 배포 전략

### 버전 관리 (Semantic Versioning)

```bash
# 메이저 버전
docker tag vibecoding-todo:1.0 vibecoding-todo:1
docker tag vibecoding-todo:1.0 vibecoding-todo:latest

# 마이너 버전
docker build -t vibecoding-todo:1.1 .
docker tag vibecoding-todo:1.1 vibecoding-todo:1
docker tag vibecoding-todo:1.1 vibecoding-todo:latest

# 패치 버전
docker build -t vibecoding-todo:1.1.1 .
```

### 롤링 배포

```bash
# 1. 새 버전 빌드 및 배포
docker pull your-username/vibecoding-todo:1.1
docker run -d -p 8081:80 --name todo-new your-username/vibecoding-todo:1.1

# 2. 헬스체크
curl http://localhost:8081/health

# 3. 트래픽 전환 (로드밸런서 설정)
# nginx/haproxy 설정 변경

# 4. 구 버전 중지
docker stop todo-old
docker rm todo-old
```

### Blue-Green 배포

```bash
# Blue (현재 프로덕션)
docker run -d -p 8080:80 --name todo-blue vibecoding-todo:1.0

# Green (새 버전)
docker run -d -p 8081:80 --name todo-green vibecoding-todo:1.1

# 테스트 후 트래픽 전환
# 로드밸런서나 리버스 프록시 설정 변경

# 롤백 시 Blue로 다시 전환
```

### Docker Compose (프로덕션)

`docker-compose.yml`:

```yaml
version: '3.8'

services:
  todo-app:
    image: vibecoding-todo:1.0
    container_name: vibecoding-todo
    ports:
      - "80:80"
    restart: unless-stopped
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 256M
        reservations:
          cpus: '0.25'
          memory: 128M
    healthcheck:
      test: ["CMD", "wget", "-q", "--spider", "http://localhost/health"]
      interval: 30s
      timeout: 3s
      retries: 3
      start_period: 10s
    labels:
      - "com.vibecoding.app=todo"
      - "com.vibecoding.version=1.0"
```

실행:

```bash
docker-compose up -d
docker-compose ps
docker-compose logs -f
docker-compose down
```

## 🌐 프로덕션 배포 예시

### AWS ECS

```bash
# ECR에 이미지 푸시
aws ecr get-login-password --region ap-northeast-2 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.ap-northeast-2.amazonaws.com

docker tag vibecoding-todo:1.0 <account-id>.dkr.ecr.ap-northeast-2.amazonaws.com/vibecoding-todo:1.0
docker push <account-id>.dkr.ecr.ap-northeast-2.amazonaws.com/vibecoding-todo:1.0

# ECS 태스크 정의 및 서비스 생성
```

### Kubernetes

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: vibecoding-todo
spec:
  replicas: 3
  selector:
    matchLabels:
      app: vibecoding-todo
  template:
    metadata:
      labels:
        app: vibecoding-todo
    spec:
      containers:
      - name: todo
        image: vibecoding-todo:1.0
        ports:
        - containerPort: 80
        resources:
          limits:
            memory: "256Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 80
          initialDelaySeconds: 5
          periodSeconds: 10
---
apiVersion: v1
kind: Service
metadata:
  name: vibecoding-todo-service
spec:
  selector:
    app: vibecoding-todo
  ports:
  - port: 80
    targetPort: 80
  type: LoadBalancer
```

### 단일 서버 배포 (VPS/EC2)

```bash
# SSH 접속
ssh user@your-server

# Docker 설치 (Ubuntu)
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# 이미지 다운로드 및 실행
docker pull your-username/vibecoding-todo:1.0
docker run -d \
  -p 80:80 \
  --name todo \
  --memory=256m \
  --cpus=0.5 \
  --restart=unless-stopped \
  your-username/vibecoding-todo:1.0

# 자동 시작 설정 (systemd)
# /etc/systemd/system/docker-vibecoding-todo.service
```

## 📊 모니터링

### 로그 확인

```bash
# 실시간 로그
docker logs -f todo

# 최근 100줄
docker logs --tail 100 todo

# 타임스탬프 포함
docker logs -t todo
```

### 메트릭 수집

```bash
# 리소스 사용량
docker stats todo

# JSON 형식 출력
docker stats todo --no-stream --format "{{json .}}"
```

### Prometheus + Grafana

```yaml
# docker-compose.yml에 추가
  prometheus:
    image: prom/prometheus
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
    ports:
      - "9090:9090"

  grafana:
    image: grafana/grafana
    ports:
      - "3000:3000"
```

## 🐛 트러블슈팅

### 컨테이너가 시작되지 않음

```bash
# 로그 확인
docker logs todo

# 디버그 모드로 실행
docker run -it --rm vibecoding-todo:1.0 /bin/sh
```

### 포트 충돌

```bash
# 사용 중인 포트 확인
lsof -i :8080
netstat -tuln | grep 8080

# 다른 포트 사용
docker run -d -p 8081:80 --name todo vibecoding-todo:1.0
```

### 헬스체크 실패

```bash
# 헬스체크 상태 확인
docker inspect --format='{{json .State.Health}}' todo | jq

# 수동으로 헬스체크 엔드포인트 확인
docker exec todo wget -qO- http://localhost/health
```

## 📝 개발 로드맵

- [ ] PWA 지원 (오프라인 모드)
- [ ] 다크 모드
- [ ] 할 일 편집 기능
- [ ] 카테고리/태그 기능
- [ ] 검색 기능
- [ ] 드래그 앤 드롭 정렬
- [ ] 데이터 내보내기/가져오기 (JSON)
- [ ] 백엔드 API 연동 옵션

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 👨‍💻 저자

**VibeCoding**
- Website: https://vibecoding.com
- Email: contact@vibecoding.com

## 🙏 감사의 말

- Nginx 팀
- Docker 커뮤니티
- 모든 오픈소스 기여자들

---

⭐ 이 프로젝트가 도움이 되었다면 Star를 눌러주세요!

