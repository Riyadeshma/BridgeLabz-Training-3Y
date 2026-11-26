$(function () {

  // 4. Attribute selector: style every product that HAS a data-discount attribute
  $(".product[data-discount]").css("background-color", "#e8ffe8");

  // 1 & 5. Click product -> highlight it; alert if out of stock
  $(".product").on("click", function () {
    $(".product").removeClass("highlight");     // clear previous highlight
    $(this).addClass("highlight");

    // .data() reads the data-stock attribute
    if ($(this).data("stock") === 0) {
      alert($(this).find("h3").text() + " is OUT OF STOCK!");
    }
  });

  // 2. Hover -> show extra details (mouseenter / mouseleave)
  $(".product").hover(
    function () { $(this).find(".details").stop().slideDown(); },
    function () { $(this).find(".details").stop().slideUp(); }
  );

  // 3. Favorite icon toggles "selected" class
  $(".fav").on("click", function (e) {
    e.stopPropagation();           // don't trigger the product's click handler
    $(this).toggleClass("selected");
  });
});