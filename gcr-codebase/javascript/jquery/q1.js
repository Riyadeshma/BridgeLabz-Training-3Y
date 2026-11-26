$(document).ready(function () {

  // Array of motivational quotes (5 items)
  var quotes = [
    "Believe you can and you're halfway there.",
    "Dream big, work hard, stay focused.",
    "Success is the sum of small efforts repeated daily.",
    "The only way to do great work is to love what you do.",
    "Don't watch the clock; do what it does. Keep going."
  ];

  // 1. Personalized greeting based on current hour
  var hour = new Date().getHours();
  var text = hour < 12 ? "Good Morning!" : hour < 17 ? "Good Afternoon!" : "Good Evening!";
  $("#greeting").text(text);   // .text() sets the heading's content

  // 2. Change greeting to a random motivational quote
  $("#changeBtn").on("click", function () {
    var random = quotes[Math.floor(Math.random() * quotes.length)];
    $("#greeting").text(random);
  });

  // 3. Toggle visibility of welcome message (show/hide with animation)
  $("#toggleBtn").on("click", function () {
    $("#welcomeMsg").slideToggle();
  });

  // 4. Alert when the greeting is clicked
  $("#greeting").on("click", function () {
    alert("You clicked the greeting: " + $(this).text());
  });
});