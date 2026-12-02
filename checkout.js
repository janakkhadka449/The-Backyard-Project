
$(document).ready(function () {

    $("#checkout-form").on("submit", function (event) {

        event.preventDefault();

        let basket = JSON.parse(
            localStorage.getItem("backyardBasket")
        ) || [];

        if (basket.length === 0) {
            $("#order-message").text(
                "Please add items to your basket first."
            );
            return;
        }

        let name = $("#customer-name").val().trim();
        let email = $("#customer-email").val().trim();
        let phone = $("#customer-phone").val().trim();
        let notes = $("#order-notes").val().trim();

        if (!name || !email || !phone) {
            $("#order-message").text(
                "Please complete all required fields."
            );
            return;
        }

        let total = basket.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);

        let order = {
            customerName: name,
            email: email,
            phone: phone,
            notes: notes,
            items: basket,
            total: total,
            orderDate: new Date().toISOString()
        };

        let orders = JSON.parse(
            localStorage.getItem("backyardOrders")
        ) || [];

        orders.push(order);

        localStorage.setItem(
            "backyardOrders",
            JSON.stringify(orders)
        );

        localStorage.removeItem("backyardBasket");

        $("#order-message").text(
            "Thank you, " + name +
            "! Your demonstration order has been submitted."
        );

        $("#checkout-form")[0].reset();

        $("#basket-items").html("<p>Your basket is empty.</p>");
        $("#basket-total").text("£0.00");
        $("#basket-count").text("0");

    });

});
