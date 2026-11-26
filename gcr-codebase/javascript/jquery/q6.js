$(function () {

  var notificationsEnabled = false;

  // 5. Insert a success message into the DOM, then auto-remove it
  function showMessage(text) {
    var $msg = $("<p class='success'></p>").text(text);
    $("#messages").append($msg);
    setTimeout(function () { $msg.fadeOut(function () { $(this).remove(); }); }, 2500);
  }

  // Handler for "Follow" buttons (named function so it can be attached/detached)
  function followHandler() {
    var topic = $(this).closest("li").data("topic");
    if (!notificationsEnabled) {
      alert("Please subscribe to enable notifications first.");
      return;
    }
    showMessage("You are now following: " + topic);
  }

  // 1. Subscribe -> enable notifications
  $("#subscribeBtn").on("click", function () {
    notificationsEnabled = true;
    $("#status").text("Enabled").removeClass("off").addClass("on");
    showMessage("Subscribed successfully!");
  });

  // 2. Unsubscribe -> disable notifications
  $("#unsubscribeBtn").on("click", function () {
    notificationsEnabled = false;
    $("#status").text("Disabled").removeClass("on").addClass("off");
    showMessage("Unsubscribed.");
  });

  // Attach .on() click handler to the existing Follow buttons
  $(".follow").on("click", followHandler);

  // 3. Dynamically add a topic -> attach .on() to its new Follow button
  $("#addTopicBtn").on("click", function () {
    var name = $.trim($("#newTopic").val());
    if (!name) return;
    var $li = $("<li></li>").attr("data-topic", name)
      .append("<span>" + $("<div>").text(name).html() + "</span> ")   // escape HTML
      .append($("<button class='follow'>Follow</button>").on("click", followHandler))
      .append(" ")
      .append("<button class='remove'>Remove</button>");
    $("#topicList").append($li);
    $("#newTopic").val("");
    showMessage("Topic added: " + name);
  });

  // 4. Remove -> detach the Follow click handler with .off(), then remove the item
  //    (delegated so it also works for dynamically added topics)
  $("#topicList").on("click", ".remove", function () {
    var $li = $(this).closest("li");
    $li.find(".follow").off("click");          // .off() detaches the event
    var topic = $li.data("topic");
    $li.fadeOut(function () { $(this).remove(); });
    showMessage("Removed subscription: " + topic);
  });
});