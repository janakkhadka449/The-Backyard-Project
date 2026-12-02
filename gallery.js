
$(document).ready(function () {

    const lightbox = $("#lightbox");
    const lightboxImage = $("#lightboxImage");
    const closeButton = $("#lightboxClose");

    let previousButton = null;

    // Open enlarged image
    $(".gallery-image").on("click", function () {

        previousButton = this;

        const imageUrl = $(this).data("image");
        const imageAlt = $(this).data("alt");

        lightboxImage.attr("src", imageUrl);
        lightboxImage.attr("alt", imageAlt);

        lightbox.prop("hidden", false);
        lightbox.attr("aria-hidden", "false");

        closeButton.trigger("focus");

    });

    // Close image
    function closeLightbox() {

        lightbox.prop("hidden", true);
        lightbox.attr("aria-hidden", "true");

        lightboxImage.attr("src", "");
        lightboxImage.attr("alt", "");

        if (previousButton) {
            previousButton.focus();
        }

    }

    closeButton.on("click", closeLightbox);

    // Close when clicking the dark background
    lightbox.on("click", function (event) {

        if (event.target === this) {
            closeLightbox();
        }

    });

    // Close using Escape key
    $(document).on("keydown", function (event) {

        if (event.key === "Escape" && !lightbox.prop("hidden")) {
            closeLightbox();
        }

    });

});
