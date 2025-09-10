$(function () {
    // 메뉴 열기
    $('.open').click(function (e) {
        e.preventDefault();
        $('.side_menu').css({ left: 0 });

        $(document).off('click.menuClose').on('click.menuClose', function (event) {
            if (
                $(event.target).closest('.side_menu').length === 0 &&
                !$(event.target).closest('.open').length
            ) {
                $('.side_menu').css({ left: '-100%' });
                $(document).off('click.menuClose');
            }
        });
    });

    // 닫기 버튼 클릭
    $('.close').click(function () {
        $('.side_menu').css({ left: '-100%' });
        $(document).off('click.menuClose');
    });

    // 섹션 스크롤 버튼
    $('.aboutme').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: $('.part1').offset().top }, 800);  
    });
    $('.skill').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: $('.part2').offset().top }, 800);  
    });
    $('.website').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: $('.part3').offset().top }, 800);  
    });
    $('.figma').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: $('.part4').offset().top }, 800);  
    });
    $('.video').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: $('.part5').offset().top }, 800);  
    });
    $('.portfolio').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: $('.part6').offset().top }, 800);  
    });
    $('.mypage').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: $('.part7').offset().top }, 800);  
    });

    // 타이틀 페이드
    const $title = $('.theme');
    const fadeDistance = 200;

    $(window).on('scroll', function(){
        const s = $(this).scrollTop();
        let opacity = 1 - (s / fadeDistance);
        if(opacity < 0) opacity = 0;
        $title.css('opacity', opacity);
    });

    // 휠 + 방향키 스크롤
    let isScrolling = false;

    function moveToSection($target){
        if(!$target.length) return;
        isScrolling = true;
        $('html, body').animate({
            scrollTop: $target.offset().top
        }, 800, function(){ isScrolling = false; });
    }

    // 마우스 휠
    $('.sec').on('wheel', function(e){
        if(isScrolling) return;
        e.preventDefault();
        const delta = e.originalEvent.deltaY;
        if(delta > 0) moveToSection($(this).next('.sec'));
        else moveToSection($(this).prev('.sec'));
    });

    // 방향키 ↑ ↓
    $(document).on('keydown', function(e){
        if(isScrolling) return;
        const $current = $('.sec').filter(function(){
            return $(this).offset().top >= $(window).scrollTop() - 10;
        }).first();

        if(e.key === "ArrowDown"){
            e.preventDefault();
            moveToSection($current.next('.sec'));
        }
        else if(e.key === "ArrowUp"){
            e.preventDefault();
            moveToSection($current.prev('.sec'));
        }
    });


    // Swiper

    var swiper = new Swiper(".Swiper", {
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

    const progressCircle = document.querySelector(".autoplay-progress svg");
    const progressContent = document.querySelector(".autoplay-progress span");
    var swiper = new Swiper(".pptSwiper", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
      },
      on: {
        autoplayTimeLeft(s, time, progress) {
          progressCircle.style.setProperty("--progress", 1 - progress);
          progressContent.textContent = `${Math.ceil(time / 1000)}s`;
        }
      }
    });
});