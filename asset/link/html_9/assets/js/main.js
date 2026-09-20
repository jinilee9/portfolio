// 모바일 메뉴 열기/닫기
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileNav = document.getElementById('mobileNav');

hamburgerBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  hamburgerBtn.classList.toggle('open', isOpen);
  hamburgerBtn.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// 모바일 서브메뉴 아코디언
document.querySelectorAll('.mobile-gnb > li').forEach(li => {
  const head = li.querySelector('.mobile-gnb-head');
  const hasSub = li.querySelector('.mobile-submenu');
  if (!hasSub) return;
  head.querySelector('.arrow').addEventListener('click', (e) => {
    e.preventDefault();
    li.classList.toggle('open');
  });
});

// 언어 스위치 (KR/EN)
document.querySelectorAll('.lang-switch button, .mobile-lang button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll(`[data-lang]`).forEach(b => {
      if (b.dataset.lang === btn.dataset.lang) b.classList.add('active');
      else if (b.closest('.lang-switch, .mobile-lang') === btn.closest('.lang-switch, .mobile-lang')) b.classList.remove('active');
    });
  });
});

// 스크롤 시 헤더 스타일 
const header = document.getElementById('siteHeader');
const updateHeaderOnScroll = () => {
  if (window.scrollY > 10) {
    header.classList.add('scrolled');
    header.style.boxShadow = '0 2px 16px rgba(0,0,0,0.06)';
  } else {
    header.classList.remove('scrolled');
    header.style.boxShadow = 'none';
  }
};
window.addEventListener('scroll', updateHeaderOnScroll);
updateHeaderOnScroll(); // 페이지 로드 시 초기 상태

// 퀵메뉴 - 맨 위로 버튼
const topBtn = document.getElementById('topBtn');
if (topBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      topBtn.classList.add('visible');
    } else {
      topBtn.classList.remove('visible');
    }
  });
  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 퀵메뉴 노출
$(window).scroll(function () {
  if ($(this).scrollTop() > 500) {
    $('.quick_wrap').addClass('show');
  } else {
    $('.quick_wrap').removeClass('show');
  }
});

$(function () {
  // 메인 비주얼
  setTimeout(function () {
    $('.main_visual').addClass('on');
  }, 100); // 약간의 지연 추가
});

// 변호사 소개
new Swiper('.visual-swiper', {
  loop: true,
  centeredSlides: true,
  slidesPerView: 3,
  slidesPerGroup: 1,
  spaceBetween: 24,
  speed: 500,
  watchSlidesProgress: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false
  },
  navigation: {
    nextEl: '.visual-swiper-wrap .swiper-button-next',
    prevEl: '.visual-swiper-wrap .swiper-button-prev'
  },
  breakpoints: {
    0: { slidesPerView: 1.5, spaceBetween: 6 },
    768: { slidesPerView: 2.2, spaceBetween: 18 },
    1024: { slidesPerView: 3, spaceBetween: 24 }
  }
});

// 성공사례
new Swiper('.review_sect .swiper-container', {
  loop: true,
  slidesPerView: 'auto',
  spaceBetween: 16,
  speed: 4000,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
    pauseOnMouseEnter: false
  },
  allowTouchMove: true,
  observer: true,
  observeParents: true,
  breakpoints: {
    768: {
      spaceBetween: 34
    }
  }
});

// 메인 비주얼 스와이퍼
var swiper = new Swiper('.mySwiper', {
  effect: 'fade',
  loop: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false
  },
  allowTouchMove: false,
  fadeEffect: {
    crossFade: true
  },
  speed: 1000,
  on: {
    slideChangeTransitionStart: function () {
      // 모든 텍스트 초기화
      document.querySelectorAll('.wrap_tit p').forEach(p => {
        p.style.opacity = '0';
        p.style.transform = 'translateY(60px)';
      });
    },
    slideChangeTransitionEnd: function () {
      // 활성 슬라이드 텍스트에만 애니메이션 적용
      const activeSlide = document.querySelector('.swiper-slide-active .wrap_tit');
      if (activeSlide) {
        const ps = activeSlide.querySelectorAll('p');
        ps.forEach((p, idx) => {
          setTimeout(() => {
            p.style.opacity = '1';
            p.style.transform = 'translateY(0)';
          }, 200 + idx * 300); // 순차적으로 0.2s, 0.5s, 0.8s
        });
      }
    }
  }
});

// 첫 로드 시에도 적용
window.addEventListener('load', function () {
  const activeSlide = document.querySelector('.swiper-slide-active .wrap_tit');
  if (activeSlide) {
    const ps = activeSlide.querySelectorAll('p');
    ps.forEach((p, idx) => {
      setTimeout(() => {
        p.style.opacity = '1';
        p.style.transform = 'translateY(0)';
      }, 200 + idx * 300);
    });
  }
});
