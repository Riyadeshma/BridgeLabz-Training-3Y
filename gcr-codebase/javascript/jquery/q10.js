$(function () {

  // Simulated list of already-registered emails (for uniqueness check)
  var existingEmails = ["john@example.com", "mary@example.com", "admin@site.com",
                        "test@test.com", "user@mail.com"];

  // Mark a field valid/invalid with a red border (.css) and an error message
  function setStatus($field, $err, ok, msg) {
    $field.css("border", ok ? "1px solid green" : "2px solid red");
    $err.text(ok ? "" : msg);
    return ok;
  }

  $("#regForm").on("submit", function (e) {
    e.preventDefault();                       // stop real form submission
    $("#success").text("");

    var name = $.trim($("#name").val());
    var email = $.trim($("#email").val()).toLowerCase();
    var pass = $("#password").val();

    // 1. Name must not be empty
    var nameOk = setStatus($("#name"), $("#nameErr"), name !== "", "Name is required.");

    // 2. Email: valid format AND unique
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var emailOk;
    if (!emailRegex.test(email)) {
      emailOk = setStatus($("#email"), $("#emailErr"), false, "Enter a valid email.");
    } else if ($.inArray(email, existingEmails) !== -1) {      // $.inArray returns -1 if not found
      emailOk = setStatus($("#email"), $("#emailErr"), false, "Email already registered.");
    } else {
      emailOk = setStatus($("#email"), $("#emailErr"), true);
    }

    // 3. Password: minimum 8 characters
    var passOk = setStatus($("#password"), $("#passErr"), pass.length >= 8, "Minimum 8 characters.");

    // 4. Success message only if every field is valid
    if (nameOk && emailOk && passOk) {
      existingEmails.push(email);             // remember it for future uniqueness checks
      $("#success").text("Registration successful! Welcome, " + name + ".");
      this.reset();
      $("#regForm input").css("border", "1px solid #aaa");
    }
  });
});