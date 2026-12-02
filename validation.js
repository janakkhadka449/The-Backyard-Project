
$(document).ready(function () {

    // Set the earliest selectable date to today
    const today = new Date().toISOString().split("T")[0];

    $("#bookingDate").attr("min", today);

    $("#reservationForm").on("submit", function (event) {

        event.preventDefault();

        // Read form information
        const name = $("#customerName").val().trim();
        const email = $("#customerEmail").val().trim();
        const phone = $("#customerPhone").val().trim();
        const date = $("#bookingDate").val();
        const time = $("#bookingTime").val();
        const guests = $("#guestCount").val();
        const requests = $("#specialRequests").val().trim();

        let valid = true;

        // Clear previous errors
        $(".error-message").text("");

        $("#formMessage")
            .removeClass("success error")
            .text("");

        // Name validation
        if (name.length < 2) {
            $("#nameError").text("Please enter your full name.");
            valid = false;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            $("#emailError").text("Please enter a valid email address.");
            valid = false;
        }

        // Phone validation
        const phonePattern = /^[0-9+\s()-]{7,20}$/;

        if (!phonePattern.test(phone)) {
            $("#phoneError").text("Please enter a valid phone number.");
            valid = false;
        }

        // Date validation
        if (!date || date < today) {
            $("#dateError").text("Please select today or a future date.");
            valid = false;
        }

        // Time validation
        if (!time) {
            $("#timeError").text("Please select a reservation time.");
            valid = false;
        }

        // Guest validation
        if (!guests) {
            $("#guestError").text("Please select the number of guests.");
            valid = false;
        }

        // Stop if information is invalid
        if (!valid) {

            $("#formMessage")
                .addClass("error")
                .text("Please correct the errors above.");

            return;

        }

        // Create reservation object
        const reservation = {

            name: name,
            email: email,
            phone: phone,
            date: date,
            time: time,
            guests: guests,
            requests: requests,
            submittedAt: new Date().toISOString()

        };

        // Save the valid reservation
        saveReservation(reservation);

        // Display success message
        $("#formMessage")
            .removeClass("error")
            .addClass("success")
            .text("Thank you! Your demo reservation has been saved.");

        // Clear the form
        $("#reservationForm")[0].reset();

    });

});
