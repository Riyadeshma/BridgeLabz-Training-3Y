$(function () {

  var counter = 5;

  // Helper to build a post element
  function createPost(title, extraClass) {
    return $("<article class='post'></article>").addClass(extraClass || "")
      .append($("<h3></h3>").text(title))
      .append("<p>This is the content of " + $("<i>").text(title).html() + ".</p>");
  }

  // 1. Append a new post at the END of the list
  $("#addBtn").on("click", function () {
    counter++;
    $("#posts").append(createPost("New Post #" + counter));
  });

  // 2. Prepend a featured post at the TOP of the list
  $("#prependBtn").on("click", function () {
    counter++;
    $("#posts").prepend(createPost("Featured Post #" + counter, "featured"));
  });

  // 3. Remove the last post
  $("#removeBtn").on("click", function () {
    $("#posts .post:last").remove();
  });

  // Select a post (delegated so it works for dynamically added posts)
  $("#posts").on("click", ".post", function () {
    $(".post").removeClass("selected");
    $(this).addClass("selected");
  });

  // 4. Tags placed relative to the title using .before() / .after()
  function makeTag() {
    return $("<span class='tag'></span>").text($.trim($("#tagInput").val()));
  }
  $("#tagBefore").on("click", function () {
    if (!$("#tagInput").val() || !$(".post.selected").length) return alert("Select a post and enter a tag.");
    $(".post.selected h3").before(makeTag());   // inserts BEFORE the h3
  });
  $("#tagAfter").on("click", function () {
    if (!$("#tagInput").val() || !$(".post.selected").length) return alert("Select a post and enter a tag.");
    $(".post.selected h3").after(makeTag());    // inserts AFTER the h3
  });

  // 5. Highlight posts that contain the keyword
  $("#hlBtn").on("click", function () {
    var kw = $.trim($("#keyword").val()).toLowerCase();
    $(".post").removeClass("kw");
    if (!kw) return;
    $(".post").filter(function () {
      return $(this).text().toLowerCase().indexOf(kw) !== -1;
    }).addClass("kw");
  });
});