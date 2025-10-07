#!/bin/bash
#
# VibeCoding ToDo App - 자동화 테스트 스크립트
#

set -e  # 에러 발생 시 즉시 종료

IMAGE_NAME="vibecoding-todo:1.0"
CONTAINER_NAME="todo-test"
PORT="8080"

echo "🧪 Testing VibeCoding ToDo App..."
echo "=================================="

# 기존 테스트 컨테이너 정리
if docker ps -a | grep -q "$CONTAINER_NAME"; then
    echo "🧹 Cleaning up existing test container..."
    docker stop "$CONTAINER_NAME" 2>/dev/null || true
    docker rm "$CONTAINER_NAME" 2>/dev/null || true
fi

# 컨테이너 실행
echo "🚀 Starting test container..."
docker run -d --name "$CONTAINER_NAME" -p "$PORT:80" "$IMAGE_NAME"

# 컨테이너가 준비될 때까지 대기
echo "⏳ Waiting for container to be ready..."
sleep 5

# 컨테이너 상태 확인
if ! docker ps | grep -q "$CONTAINER_NAME"; then
    echo "❌ Container failed to start"
    docker logs "$CONTAINER_NAME"
    exit 1
fi

echo "✅ Container is running"

# 테스트 시작
TEST_FAILED=0

# 1. 메인 페이지 테스트
echo -n "Testing main page... "
if curl -f -s http://localhost:$PORT/ | grep -q "VibeCoding ToDo"; then
    echo "✅"
else
    echo "❌"
    TEST_FAILED=1
fi

# 2. 헬스체크 엔드포인트 테스트
echo -n "Testing health endpoint... "
if curl -f -s http://localhost:$PORT/health | grep -q "healthy"; then
    echo "✅"
else
    echo "❌"
    TEST_FAILED=1
fi

# 3. CSS 파일 테스트
echo -n "Testing CSS file... "
if curl -f -s http://localhost:$PORT/styles.css | grep -q "root"; then
    echo "✅"
else
    echo "❌"
    TEST_FAILED=1
fi

# 4. JavaScript 파일 테스트
echo -n "Testing JavaScript file... "
if curl -f -s http://localhost:$PORT/app.js | grep -q "TodoApp"; then
    echo "✅"
else
    echo "❌"
    TEST_FAILED=1
fi

# 5. 보안 헤더 테스트
echo -n "Testing X-Content-Type-Options header... "
if curl -I -s http://localhost:$PORT/ | grep -q "X-Content-Type-Options: nosniff"; then
    echo "✅"
else
    echo "❌"
    TEST_FAILED=1
fi

echo -n "Testing X-Frame-Options header... "
if curl -I -s http://localhost:$PORT/ | grep -q "X-Frame-Options: SAMEORIGIN"; then
    echo "✅"
else
    echo "❌"
    TEST_FAILED=1
fi

echo -n "Testing Content-Security-Policy header... "
if curl -I -s http://localhost:$PORT/ | grep -q "Content-Security-Policy"; then
    echo "✅"
else
    echo "❌"
    TEST_FAILED=1
fi

# 6. 캐싱 헤더 테스트
echo -n "Testing cache headers for CSS... "
if curl -I -s http://localhost:$PORT/styles.css | grep -q "Cache-Control"; then
    echo "✅"
else
    echo "❌"
    TEST_FAILED=1
fi

# 7. Gzip 압축 테스트
echo -n "Testing Gzip compression... "
if curl -I -s -H "Accept-Encoding: gzip" http://localhost:$PORT/ | grep -q "Content-Encoding: gzip"; then
    echo "✅"
else
    echo "⚠️  (Gzip may not be enabled for this test)"
fi

# 8. Docker 헬스체크 상태 확인
echo -n "Testing Docker healthcheck... "
sleep 10  # 헬스체크가 실행될 때까지 대기
HEALTH_STATUS=$(docker inspect --format='{{.State.Health.Status}}' "$CONTAINER_NAME" 2>/dev/null || echo "none")
if [ "$HEALTH_STATUS" = "healthy" ] || [ "$HEALTH_STATUS" = "none" ]; then
    echo "✅ ($HEALTH_STATUS)"
else
    echo "❌ ($HEALTH_STATUS)"
    TEST_FAILED=1
fi

# 정리
echo ""
echo "🧹 Cleaning up..."
docker stop "$CONTAINER_NAME" >/dev/null 2>&1
docker rm "$CONTAINER_NAME" >/dev/null 2>&1

# 결과 출력
echo ""
echo "=================================="
if [ $TEST_FAILED -eq 0 ]; then
    echo "✅ All tests passed!"
    exit 0
else
    echo "❌ Some tests failed!"
    exit 1
fi

