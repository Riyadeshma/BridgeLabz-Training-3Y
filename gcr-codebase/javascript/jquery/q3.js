$(function () {

  // 1. Click question -> toggle its own answer (next sibling)
  $(".question").on("click", function () {
    $(this).next(".answer").slideToggle();
  });

  // 2. Hover -> change question color
  $(".question").hover(
    function () { $(this).addClass("hovered"); },
    function () { $(this).removeClass("hovered"); }
  );

  // 3. Double-click -> collapse ALL answers
  $(".question").on("dblclick", function () {
    $(".answer").slideUp();
  });

  // 4. Focus on input -> highlight the parent question
  //    .closest() climbs up to the item, .find() goes down to its question
  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").find(".question").css("background-color", "#ffeaa7");
  });

  // 5. Blur -> reset the background color
  $(".answer input").on("blur", function () {
    $(this).closest(".faq-item").find(".question").css("background-color", "");
  });
});