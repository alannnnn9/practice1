// Основной JavaScript файл для книжного клуба

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function () {
    // Инициализация мобильного меню
    initMobileMenu();

    // Инициализация активных ссылок
    setActiveNavLink();

    // Инициализация табов
    initTabs();

    // Инициализация фильтров
    initFilters();

    // Инициализация модальных окон
    initModals();

    // Инициализация форм
    initForms();
});

// Мобильное меню
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');

    if (menuBtn && mainNav) {
        menuBtn.addEventListener('click', function () {
            mainNav.classList.toggle('active');
            menuBtn.innerHTML = mainNav.classList.contains('active')
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });

        // Закрытие меню при клике на ссылку
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
}

// Установка активной ссылки в навигации
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        }
    });
}

// Инициализация табов
function initTabs() {
    const tabs = document.querySelectorAll('.tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const tabId = this.dataset.tab;

            // Удаляем активный класс у всех табов
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Показываем соответствующий контент
            const tabContents = document.querySelectorAll('.tab-content');
            tabContents.forEach(content => {
                content.classList.add('hidden');
                if (content.id === tabId) {
                    content.classList.remove('hidden');
                }
            });
        });
    });
}

// Инициализация фильтров
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const filterValue = this.dataset.filter;

            // Удаляем активный класс у всех кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Фильтрация элементов
            filterElements(filterValue);
        });
    });
}

// Функция фильтрации элементов
function filterElements(filterValue) {
    const items = document.querySelectorAll('.filter-item');

    items.forEach(item => {
        if (filterValue === 'all') {
            item.classList.remove('hidden');
        } else {
            const itemType = item.dataset.type;
            if (itemType === filterValue) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        }
    });
}

// Инициализация модальных окон
function initModals() {
    // Открытие модального окна
    const openModalButtons = document.querySelectorAll('[data-modal-target]');
    const closeModalButtons = document.querySelectorAll('[data-close-modal]');
    const overlay = document.getElementById('modal-overlay');

    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modalId = button.dataset.modalTarget;
            const modal = document.getElementById(modalId);
            openModal(modal);
        });
    });

    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal);
        });
    });

    if (overlay) {
        overlay.addEventListener('click', () => {
            const modals = document.querySelectorAll('.modal.active');
            modals.forEach(modal => {
                closeModal(modal);
            });
        });
    }

    // Закрытие по ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal.active');
            modals.forEach(modal => {
                closeModal(modal);
            });
        }
    });
}

function openModal(modal) {
    if (modal == null) return;
    modal.classList.add('active');
    document.getElementById('modal-overlay')?.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    if (modal == null) return;
    modal.classList.remove('active');
    document.getElementById('modal-overlay')?.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Инициализация форм
function initForms() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Простая валидация
            if (validateForm(this)) {
                // В реальном проекте здесь была бы отправка на сервер
                showNotification('Форма успешно отправлена!', 'success');
                this.reset();
            }
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required]');

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');

            // Убираем класс ошибки при вводе
            input.addEventListener('input', () => {
                input.classList.remove('error');
            });
        } else {
            input.classList.remove('error');
        }
    });

    return isValid;
}

// Показать уведомление
function showNotification(message, type = 'info') {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#27ae60' : '#3498db'};
        color: white;
        border-radius: 4px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Удаляем через 3 секунды
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Добавляем стили для анимации
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .error {
        border-color: #e74c3c !important;
    }
`;
document.head.appendChild(style);

// Функция для загрузки данных (имитация)
function loadData(endpoint) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const mockData = {
                'books': [
                    { id: 1, title: 'Мастер и Маргарита', author: 'М. Булгаков', rating: 4.2 },
                    { id: 2, title: '1984', author: 'Дж. Оруэлл', rating: 4.8 },
                    { id: 3, title: 'Норвежский лес', author: 'Х. Мураками', rating: 4.1 }
                ],
                'discussions': [
                    { id: 1, title: 'Обсуждение Мастера и Маргариты', posts: 156 },
                    { id: 2, title: 'Современная японская литература', posts: 89 }
                ]
            };

            resolve(mockData[endpoint] || []);
        }, 500);
    });
}

// Экспорт функций для использования в других файлах
window.BookClub = {
    loadData,
    showNotification,
    openModal,
    closeModal
};