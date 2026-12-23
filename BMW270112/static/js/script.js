$(function() {
  $(".fixed-banner .close").on("click",function(){
    $(".fixed-banner").fadeOut();
  });
});

$(function(){
  $(window).on("load resize scroll",function(){
    var wh = $(this).scrollTop()+$(this).height()/8*7;
    $(".js-scroll").each(function(){
      var t = $(this).offset().top;
      if(wh >= t){
        $(this).addClass("on");
      }
    });
  });
});

$(function () {
  if ($("#top").length) {
    $(window).on("load", function () {});
    $(".pull-btn a,.pull-btn span").on("click", function (event) {
      event.preventDefault();
      $(this).siblings("a").addClass("on");
      $(this).siblings("span").addClass("on");
      $(this).removeClass("on");
      $(this).parents(".pull").find("dd").stop(true, true).slideToggle(300);
    });
  }
});

$(function(){
  if($("#top").length){
    $(window).on("scroll resize",function(){
      var _ws = $(this).scrollTop();
      var _wh = $(this).height();
      $(".js-target").each(function(){
        var _ts = $(this).offset().top;
        if(_ts < _ws + _wh / 3 * 2 ){
          $(this).addClass("on");
        }
      });
    }).resize();
  }
});

$(function(){
  $('.slider').slick({
      autoplay:true,
      autoplaySpeed:3000,
      dots:true,
  });
});

$(function() {
  $('.slider01').slick({
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: '15%',
    dots: true,
    arrows: false,
    infinite: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: '15%'
        }
      }
    ]
  });
});

