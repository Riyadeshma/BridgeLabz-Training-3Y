$(function () {

  // 1. Click a manager -> highlight all direct reports (matching data-manager)
  $(".manager .name").on("click", function () {
    $(".employee").removeClass("hl");
    var id = $(this).parent().data("id");
    $(".employee[data-manager='" + id + "']").addClass("hl");
  });

  // 2. Hover employee name -> show contact info in the NEXT sibling element
  $(".name").hover(
    function () { $(this).next(".contact").fadeIn(); },
    function () { $(this).next(".contact").fadeOut(); }
  );

  // 3. Click department title -> change background of all members
  //    .siblings() finds the <ul>, .children() gets its <li> members
  $(".dept-title").on("click", function () {
    $(this).siblings(".team").children().css("background-color", "#d6eaf8");
  });

  // 4. Random employee -> highlight its siblings (same list level)
  $("#randomBtn").on("click", function () {
    $(".employee").removeClass("sibling-hl");
    var $all = $(".employee");
    var $pick = $all.eq(Math.floor(Math.random() * $all.length));
    $pick.siblings().addClass("sibling-hl");
    alert("Selected: " + $pick.find(".name").text());
  });

  // 5. Collapse/expand: .parent() goes to the department, .find() finds its team
  $(".toggle-team").on("click", function () {
    $(this).parent().find(".team").slideToggle();
  });
});