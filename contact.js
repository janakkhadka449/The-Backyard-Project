
$(document).ready(function () {

    $("#contactForm").on("submit", function (event) {

        event.preventDefault();

        // Get form values
        const name = $("#contactName").val().trim();
        const email = $("#contactEmail").val().trim();
        const subject = $("#contactSubject").val().trim();
        const message = $("#contactMessage").val().trim();

        let valid = true;

        // Clear previous error messages
        $(".error-message").text("");

        $("#contactFormMessage")
            .removeClass("success error")
            .text("");

        // Name validation
        if (name.length < 2) {
            $("#contactNameError")
                .text("Please enter your name.");

            valid = false;
        }

        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            $("#contactEmailError")
                .text("Please enter a valid email address.");

            valid = false;
        }

        // Subject validation
        if (subject.length < 3) {
            $("#contactSubjectError")
                .text("Please enter a subject.");

            valid = false;
        }

        // Message validation
        if (message.length < 10) {
            $("#contactMessageError")
                .text("Message must contain at least 10 characters.");

            valid = false;
        }

        // Stop if form is invalid
        if (!valid) {

            $("#contactFormMessage")
                .addClass("error")
                .text("Please correct the errors above.");

            return;
        }

        // Display success message
        $("#contactFormMessage")
            .addClass("success")
            .text("Thank you! Your demo message has been accepted.");

        // Clear form
        $("#contactForm")[0].reset();

    });

});
