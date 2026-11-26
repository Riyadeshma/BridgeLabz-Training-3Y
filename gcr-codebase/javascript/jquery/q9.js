// $v1 = jQuery 1.12.4, $v2 = jQuery 3.6.0 (created via noConflict in the HTML)

// ---------- VERSION 1: carousel + active widget highlight ----------
$v1(function () {
  var $slides = $v1("#carousel .slide");
  var i = 0;
  $slides.eq(i).show();

  // 1. Rotate slides every 3 seconds
  setInterval(function () {
    $slides.eq(i).fadeOut(400, function () {
      i = (i + 1) % $slides.length;
      $slides.eq(i).fadeIn(400);
    });
  }, 3000);

  // 3. Highlight the active widget on click
  $v1(".widget").on("click", function () {
    $v1(".widget").removeClass("active");
    $v1(this).addClass("active");
  });
});

// ---------- VERSION 2: modal popups + tooltips ----------
$v2(function () {

  // 2. Modal popup for notifications
  $v2("#openModal").on("click", function () { $v2("#modal").fadeIn(); });
  $v2("#closeModal").on("click", function () { $v2("#modal").fadeOut(); });

  // 4. Tooltips on hover (position follows the mouse)
  $v2(".tip").on("mouseenter", function (e) {
    $v2("#tooltip").text($v2(this).data("tip")).css({ top: e.pageY + 12, left: e.pageX + 12 }).show();
  }).on("mousemove", function (e) {
    $v2("#tooltip").css({ top: e.pageY + 12, left: e.pageX + 12 });
  }).on("mouseleave", function () {
    $v2("#tooltip").hide();
  });
});

// Prove both versions coexist (check the browser console)
console.log("v1:", $v1.fn.jquery, "| v2:", $v2.fn.jquery);