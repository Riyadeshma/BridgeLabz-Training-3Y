$(function () {

  var $courses = $(".course");

  // Save original text so highlighting can be reset
  $courses.each(function () { $(this).data("orig", $(this).text()); });

  function updateCount() {
    $("#count").text("Matched courses: " + $courses.filter(":visible").length);
  }
  updateCount();

  // 1. Real-time filtering using .keyup()
  $("#search").on("keyup", function () {
    var term = $.trim($(this).val()).toLowerCase();

    $courses.each(function () {
      var original = $(this).data("orig");
      var match = original.toLowerCase().indexOf(term) !== -1;

      // 3. Toggle visibility: show if match, hide if not
      $(this).toggle(match);

      // 2. Highlight matched text: wrap match in <span>, style it with .css()
      if (term && match) {
        var safe = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");   // escape regex chars
        var html = original.replace(new RegExp("(" + safe + ")", "gi"), "<span class='hl'>$1</span>");
        $(this).html(html).find(".hl").css({ "background-color": "yellow", "font-weight": "bold" });
      } else {
        $(this).text(original);   // reset when no term
      }
    });

    // 4. Dynamic match count
    updateCount();
  });

  // 5. Clear -> reset input, show all courses, remove highlights
  $("#clearBtn").on("click", function () {
    $("#search").val("");
    $courses.each(function () { $(this).text($(this).data("orig")).show(); });
    updateCount();
  });
});