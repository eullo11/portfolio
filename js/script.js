// ====== 햄버거 메뉴 =======
const hamburger = document.querySelector('.hamburger');
const navigation = document.querySelector('.navigation');

hamburger.addEventListener('click', () => {
    navigation.classList.toggle('open');
});

// 메뉴 링크를 누르면 메뉴 닫기
const hamburger_link = document.querySelectorAll('.menu a');

hamburger_link.forEach( (e) => {
    e.addEventListener('click', (e) => {
        navigation.classList.remove('open');
    });
});





// ====== 자기소개 탭 =======
const intro_button = document.querySelectorAll('.intro_button');
const intro_intro = document.querySelectorAll('.intro_intro');

// 자기소개_버튼
intro_button[0].addEventListener('click', () => {
    intro_button[0].classList.add('active');
    intro_button[1].classList.remove('active');

    intro_intro[0].classList.add('active');
    intro_intro[1].classList.remove('active');
});

// 학력_버튼
intro_button[1].addEventListener('click', () => {
    intro_button[1].classList.add('active');
    intro_button[0].classList.remove('active');

    intro_intro[1].classList.add('active');
    intro_intro[0].classList.remove('active');
});




// ======** 모달 **=======
// 출처 : https://thinking-atelier.tistory.com/94
// 출처 2 : https://www.w3schools.com/howto/howto_css_modals.asp
// 해당 글에서 이해 후 실제 작성한 코드입니다. (복사 붙여넣기로 진행하지 않았습니다.)
const card = document.querySelectorAll('.project_card');
const modal = document.querySelectorAll('.modal');
const close_button = document.querySelectorAll('.modal_close');

function open_modal(num) {
    modal[num].classList.add('show');
}

function close_modal() {
    modal[0].classList.remove('show');
    modal[1].classList.remove('show');
    modal[2].classList.remove('show');
}

// 카드 열기
card[0].addEventListener('click', () => {
    open_modal(0);
});
card[1].addEventListener('click', () => {
    open_modal(1);
});
card[2].addEventListener('click', () => {
    open_modal(2);
});

// 카드 닫기
close_button[0].addEventListener('click', close_modal);
close_button[1].addEventListener('click', close_modal);
close_button[2].addEventListener('click', close_modal);





// 스위퍼 자바스크립트 코드
// 출처 : https://swiperjs.com/get-started
// 출처 2 : https://swiperjs.com/swiper-api
// 스위퍼 역시 복사 붙여넣기가 아닌,
// 해당 사이트에서 이해 후 작성한 코드 입니다.
const swiper = new Swiper('.project-swiper', {
    slidesPerView: 1,   // 내 사이트에서 한번에 보이는 슬라이드 갯수
    spaceBetween: 20,   // 카드 사이 간격
    loop: true,         // 마지막 카드에서 넘기면 처음으로 돌아가게
    navigation: {
        nextEl: '.swiper-button-next',   // 다음 버튼
        prevEl: '.swiper-button-prev'    // 이전 버튼
    },
});