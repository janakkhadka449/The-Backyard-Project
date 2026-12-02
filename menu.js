
$(document).ready(function () {

    // Listen for menu category button clicks

    $(".filter-btn").on("click", function () {

        // Get the selected category
        const selectedCategory = $(this).data("filter");

        // Update active button
        $(".filter-btn")
            .removeClass("active")
            .attr("aria-pressed", "false");

        $(this)
            .addClass("active")
            .attr("aria-pressed", "true");

        // Show or hide menu items
        $(".menu-item").each(function () {

            const itemCategory = $(this).data("category");

            if (
                selectedCategory === "all" ||
                selectedCategory === itemCategory
            ) {
                $(this).stop(true, true).fadeIn(250);
            } else {
                $(this).stop(true, true).fadeOut(250);
            }

        });

    });

});
