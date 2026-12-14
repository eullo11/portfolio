// ===== 1. 햄버거 메뉴 (모바일) =====
const menuToggle = document.querySelector('.menu-toggle');
const gnb = document.querySelector('.gnb');

menuToggle.addEventListener('click', function () {
    gnb.classList.toggle('open');   // open 클래스가 있으면 빼고, 없으면 붙임
});

// 메뉴에서 링크를 누르면 메뉴 닫기 (모바일)
const menuLinks = document.querySelectorAll('.menu a');

menuLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        gnb.classList.remove('open');
    });
});


// ===== 2. 2단 메뉴 (하위 메뉴 열고 닫기) =====
const subToggle = document.querySelector('.sub-toggle');
const submenu = document.querySelector('.submenu');

subToggle.addEventListener('click', function (e) {
    e.preventDefault();             // 링크 이동 막기
    submenu.classList.toggle('open');
});


// ===== 3. 탭 메뉴 =====
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        // 1) 모든 탭에서 active 빼기
        tabBtns.forEach(function (b) {
            b.classList.remove('active');
        });
        tabPanels.forEach(function (p) {
            p.classList.remove('active');
        });

        // 2) 누른 탭만 active 붙이기
        btn.classList.add('active');
        const targetId = btn.dataset.tab;   // data-tab="tab-intro" 값 가져오기
        document.getElementById(targetId).classList.add('active');
    });
});


// ===== 4. 모달 =====
const cards = document.querySelectorAll('.project-card');
const modals = document.querySelectorAll('.modal');
const closeBtns = document.querySelectorAll('.modal-close');

// 카드를 누르면 해당 모달 열기
cards.forEach(function (card) {
    card.addEventListener('click', function () {
        const modalId = card.dataset.modal;   // data-modal="modal-1" 값
        document.getElementById(modalId).classList.add('show');
    });
});

// X 버튼을 누르면 닫기
closeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        btn.closest('.modal').classList.remove('show');
    });
});

// 모달 바깥(검은 배경)을 누르면 닫기
modals.forEach(function (modal) {
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
});


// ===== 5. 직접 만든 애니메이션 : 스크롤하면 나타나기 =====
const revealItems = document.querySelectorAll('.skill-item');

revealItems.forEach(function (item) {
    item.classList.add('reveal');   // 처음엔 숨겨둠
});

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {                // 화면에 들어오면
            entry.target.classList.add('visible');   // 나타나기
        }
    });
});

revealItems.forEach(function (item) {
    observer.observe(item);
});


// ===== 6. 라이브러리 시작 =====
// AOS (스크롤 애니메이션)
AOS.init();

// Swiper (작품 슬라이드)
const swiper = new Swiper('.project-swiper', {
    slidesPerView: 1,        // 한 번에 보이는 카드 수
    spaceBetween: 20,        // 카드 사이 간격
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },
    breakpoints: {
        768: {
            slidesPerView: 2     // 768px 이상이면 2개씩
        }
    }
});