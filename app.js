/**
 * VibeCoding ToDo List Application
 * ES6 Vanilla JavaScript with LocalStorage Persistence
 */

class TodoApp {
    constructor() {
        // 상태 관리
        this.todos = [];
        this.currentFilter = 'all';
        
        // DOM 요소
        this.todoForm = document.getElementById('todoForm');
        this.todoInput = document.getElementById('todoInput');
        this.todoList = document.getElementById('todoList');
        this.emptyState = document.getElementById('emptyState');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.countAll = document.getElementById('countAll');
        this.countActive = document.getElementById('countActive');
        this.countCompleted = document.getElementById('countCompleted');
        
        // 이벤트 리스너 등록
        this.initEventListeners();
        
        // 로컬스토리지에서 데이터 로드
        this.loadFromStorage();
        
        // 초기 렌더링
        this.render();
    }
    
    /**
     * 이벤트 리스너 초기화
     */
    initEventListeners() {
        // 폼 제출
        this.todoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTodo();
        });
        
        // 필터 버튼
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;
                this.setFilter(filter);
            });
        });
        
        // 키보드 네비게이션
        this.todoList.addEventListener('keydown', (e) => {
            this.handleKeyboardNavigation(e);
        });
    }
    
    /**
     * 할 일 추가
     */
    addTodo() {
        const text = this.todoInput.value.trim();
        
        if (!text) {
            return;
        }
        
        const todo = {
            id: Date.now().toString(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.todos.unshift(todo);
        this.todoInput.value = '';
        this.todoInput.focus();
        
        this.saveToStorage();
        this.render();
        
        // 추가 애니메이션을 위한 작은 딜레이
        setTimeout(() => {
            const todoElement = this.todoList.querySelector(`[data-id="${todo.id}"]`);
            if (todoElement) {
                todoElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 100);
    }
    
    /**
     * 할 일 토글 (완료/미완료)
     */
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveToStorage();
            this.render();
        }
    }
    
    /**
     * 할 일 삭제
     */
    deleteTodo(id) {
        const index = this.todos.findIndex(t => t.id === id);
        if (index !== -1) {
            // 삭제 애니메이션
            const todoElement = this.todoList.querySelector(`[data-id="${id}"]`);
            if (todoElement) {
                todoElement.style.transition = 'all 0.3s ease-out';
                todoElement.style.opacity = '0';
                todoElement.style.transform = 'translateX(100%)';
                
                setTimeout(() => {
                    this.todos.splice(index, 1);
                    this.saveToStorage();
                    this.render();
                }, 300);
            } else {
                this.todos.splice(index, 1);
                this.saveToStorage();
                this.render();
            }
        }
    }
    
    /**
     * 필터 설정
     */
    setFilter(filter) {
        this.currentFilter = filter;
        
        // 필터 버튼 활성화 상태 업데이트
        this.filterButtons.forEach(button => {
            const isActive = button.dataset.filter === filter;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-selected', isActive);
        });
        
        this.render();
    }
    
    /**
     * 필터링된 할 일 목록 가져오기
     */
    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'active':
                return this.todos.filter(todo => !todo.completed);
            case 'completed':
                return this.todos.filter(todo => todo.completed);
            default:
                return this.todos;
        }
    }
    
    /**
     * 통계 업데이트
     */
    updateCounts() {
        const all = this.todos.length;
        const active = this.todos.filter(t => !t.completed).length;
        const completed = this.todos.filter(t => t.completed).length;
        
        this.countAll.textContent = all;
        this.countActive.textContent = active;
        this.countCompleted.textContent = completed;
    }
    
    /**
     * 렌더링
     */
    render() {
        const filteredTodos = this.getFilteredTodos();
        
        // 빈 상태 표시
        if (filteredTodos.length === 0) {
            this.emptyState.classList.add('visible');
            this.todoList.innerHTML = '';
        } else {
            this.emptyState.classList.remove('visible');
            this.renderTodos(filteredTodos);
        }
        
        // 통계 업데이트
        this.updateCounts();
    }
    
    /**
     * 할 일 목록 렌더링
     */
    renderTodos(todos) {
        this.todoList.innerHTML = todos.map(todo => this.createTodoHTML(todo)).join('');
        
        // 이벤트 리스너 등록
        todos.forEach(todo => {
            const todoElement = this.todoList.querySelector(`[data-id="${todo.id}"]`);
            if (todoElement) {
                // 체크박스
                const checkbox = todoElement.querySelector('.todo-checkbox');
                checkbox.addEventListener('click', () => this.toggleTodo(todo.id));
                checkbox.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.toggleTodo(todo.id);
                    }
                });
                
                // 삭제 버튼
                const deleteBtn = todoElement.querySelector('.btn-delete');
                deleteBtn.addEventListener('click', () => this.deleteTodo(todo.id));
            }
        });
    }
    
    /**
     * 할 일 HTML 생성
     */
    createTodoHTML(todo) {
        return `
            <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                <div 
                    class="todo-checkbox ${todo.completed ? 'checked' : ''}"
                    role="checkbox"
                    aria-checked="${todo.completed}"
                    aria-label="${todo.completed ? '완료됨' : '미완료'}: ${this.escapeHtml(todo.text)}"
                    tabindex="0"
                ></div>
                <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                <button 
                    class="btn-delete" 
                    aria-label="삭제: ${this.escapeHtml(todo.text)}"
                    title="삭제"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </li>
        `;
    }
    
    /**
     * HTML 이스케이프 (XSS 방지)
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    /**
     * 키보드 네비게이션 처리
     */
    handleKeyboardNavigation(e) {
        const target = e.target;
        
        // 체크박스나 삭제 버튼에 포커스된 경우
        if (target.classList.contains('todo-checkbox') || target.classList.contains('btn-delete')) {
            const todoItem = target.closest('.todo-item');
            
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const nextItem = todoItem.nextElementSibling;
                if (nextItem) {
                    const nextCheckbox = nextItem.querySelector('.todo-checkbox');
                    nextCheckbox?.focus();
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prevItem = todoItem.previousElementSibling;
                if (prevItem) {
                    const prevCheckbox = prevItem.querySelector('.todo-checkbox');
                    prevCheckbox?.focus();
                }
            } else if (e.key === 'Delete' && target.classList.contains('todo-checkbox')) {
                e.preventDefault();
                const todoId = todoItem.dataset.id;
                this.deleteTodo(todoId);
            }
        }
    }
    
    /**
     * 로컬스토리지에 저장
     */
    saveToStorage() {
        try {
            localStorage.setItem('vibecoding-todos', JSON.stringify(this.todos));
        } catch (error) {
            console.error('Failed to save to localStorage:', error);
        }
    }
    
    /**
     * 로컬스토리지에서 로드
     */
    loadFromStorage() {
        try {
            const stored = localStorage.getItem('vibecoding-todos');
            if (stored) {
                this.todos = JSON.parse(stored);
            }
        } catch (error) {
            console.error('Failed to load from localStorage:', error);
            this.todos = [];
        }
    }
}

// DOM 로드 완료 후 앱 초기화
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});

// 서비스 워커 등록 (PWA 지원 - 선택사항)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // 현재는 서비스 워커 없음, 필요시 추가 가능
    });
}

