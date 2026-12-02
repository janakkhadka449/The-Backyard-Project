
$(document).ready(function () {

    // Open and close the mobile navigation

    $("#menuToggle").on("click", function () {

        $("#navLinks").toggleClass("active");

        const expanded =
            $(this).attr("aria-expanded") === "true";

        $(this).attr("aria-expanded", !expanded);

        $(this).text(expanded ? "☰" : "✕");

        $(this).attr(
            "aria-label",
            expanded ? "Open navigation menu" : "Close navigation menu"
        );

    });

    // Close navigation after clicking a link

    $("#navLinks a").on("click", function () {

        $("#navLinks").removeClass("active");

        $("#menuToggle")
            .attr("aria-expanded", "false")
            .attr("aria-label", "Open navigation menu")
            .text("☰");

    });

});
