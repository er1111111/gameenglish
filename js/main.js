$(function () {
  /*=================================================
  ハンバーガ―メニュー
  ===================================================*/
  $(".toggle-btn").on("click", function () {
    // headerにopenクラスがあるか判定する
    if ($("header").hasClass("open")) {
      // headerにopenクラスが存在する場合、openクラスを削除する
      $("header").removeClass("open");
    } else {
      // headerにopenクラスが存在しない場合、openクラスを加える
      $("header").addClass("open");
    }
  });
  // メニューが表示されている時に画面をクリックした場合
  $(".mask,nav").on("click", function () {

    $("header").removeClass("open");
  });
  
   /*=================================================
  アコーディオンアンサー
  ===================================================*/
  $('.faq-question').on('click', function () {
  
      // 他を閉じる（不要なら削除）
      $('.faq-answer').not($(this).next()).slideUp();
  
      // 開閉
      $(this).next('.faq-answer').slideToggle();
    });
     /*=================================================
	PICK UP スライダー
	===================================================*/
// teacher //
	if ($(".teacher-list").length) {
    $(".teacher-list").slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      centerMode: true,
      centerPadding: "24px",
      autoplay: true,
      autoplaySpeed: 3000,
      adaptiveHeight: false,

      arrows: true,
      prevArrow: $(".teacher .prev"),
      nextArrow: $(".teacher .next"),
      dots: true,
      appendDots: $(".teacher .dots"),

      responsive: [{ breakpoint: 768, settings: { centerPadding: "24px" } }],
    });
  }

	// uservoice //
	if ($(".user-list").length) {
    $(".user-list").slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      centerMode: true,
      centerPadding: "24px",
      autoplay: true,
      autoplaySpeed: 3000,
      adaptiveHeight: false,

      arrows: true,
      prevArrow: $(".uservoice .prev"),
      nextArrow: $(".uservoice .next"),
      dots: true,
      appendDots: $(".uservoice .dots"),

      responsive: [{ breakpoint: 768, settings: { centerPadding: "24px" } }],
    });
  }

    function equalizeTeacherHeights() {
	  const $cards = $(".teacher-list .teacher-inner");
	  if (!$cards.length) return;
	  
	  $cards.css("height", "auto");
	  let maxH = 0;
	  
	  $cards.each(function () {
		  maxH = Math.max(maxH, $(this).outerHeight());
		});
		
		$cards.css("height", maxH + "px");
	}
	
	$(window).on("load resize", equalizeTeacherHeights);
	$(".teacher-list").on("init reInit afterChange", equalizeTeacherHeights);
	
	// 初回も実行
	equalizeTeacherHeights();

  function equalizeTeacherHeights() {
	  const $cards = $(".user-list .user-inner");
	  if (!$cards.length) return;
	  
	  $cards.css("height", "auto");
	  let maxH = 0;
	  
	  $cards.each(function () {
		  maxH = Math.max(maxH, $(this).outerHeight());
		});
		
		$cards.css("height", maxH + "px");
	}
	
	$(window).on("load resize", equalizeTeacherHeights);
	$(".user-list").on("init reInit afterChange", equalizeTeacherHeights);
	
	// 初回も実行
	equalizeTeacherHeights();
});



