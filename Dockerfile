# 멀티 스테이지 빌드 - Stage 1: 기본 이미지
FROM nginx:alpine AS base

# 메타데이터
LABEL maintainer="VibeCoding <contact@vibecoding.com>"
LABEL description="VibeCoding ToDo List - Dockerized Static Web Application"
LABEL version="1.0"

# 불필요한 패키지 제거 및 보안 업데이트
RUN apk update && \
    apk upgrade && \
    apk add --no-cache wget && \
    rm -rf /var/cache/apk/*

# Nginx 기본 컨텐츠 제거
RUN rm -rf /usr/share/nginx/html/*

# 커스텀 Nginx 설정 복사
COPY nginx.conf /etc/nginx/nginx.conf

# 정적 파일 복사
COPY public/ /usr/share/nginx/html/

# 파일 권한 설정 (보안 강화)
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chmod -R 755 /usr/share/nginx/html

# 헬스체크 설정
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://localhost:80/health || exit 1

# 포트 노출
EXPOSE 80

# Nginx를 포그라운드로 실행 (Docker 컨테이너용)
CMD ["nginx", "-g", "daemon off;"]

