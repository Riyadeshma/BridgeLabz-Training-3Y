$(function () {

  // Helper: returns the selected banner(s), or all banners
  function getTarget() {
    var val = $("#target").val();
    return val === "all" ? $("#banners .banner") : $("#banners .banner[data-id='" + val + "']");
  }

  $("#hideBtn").on("click", function () { getTarget().hide(); });                 // 1
  $("#showBtn").on("click", function () { getTarget().show(); });                 // 2
  $("#slideUpBtn").on("click", function () { getTarget().slideUp(); });           // 3
  $("#slideDownBtn").on("click", function () { getTarget().slideDown(); });
  $("#fadeInBtn").on("click", function () { getTarget().fadeIn(1000); });         // 4
  $("#fadeOutBtn").on("click", function () { getTarget().fadeOut(1000); });

  // 5. Auto-rotate: fade out current slide, fade in next, every 5 seconds
  var $slides = $("#rotator .slide");
  var current = 0;
  $slides.eq(current).show();                       // show the first slide

  setInterval(function () {
    $slides.eq(current).fadeOut(500, function () {  // callback runs after fadeOut ends
      current = (current + 1) % $slides.length;     // loop back to 0 at the end
      $slides.eq(current).fadeIn(500);
    });
  }, 5000);
});