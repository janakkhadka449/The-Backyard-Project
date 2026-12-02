
$(document).ready(function () {

    let basket = JSON.parse(localStorage.getItem("backyardBasket")) || [];

    function saveBasket() {
        localStorage.setItem("backyardBasket", JSON.stringify(basket));
    }

    function displayBasket() {
        let total = 0;
        let html = "";

        basket.forEach(function (item, index) {
            let subtotal = item.price * item.quantity;
            total += subtotal;

            html += `
                <div class="basket-item">
                    <h3>${item.name}</h3>
                    <p>£${item.price.toFixed(2)} each</p>

                    <button class="decrease-item" data-index="${index}">−</button>

                    <span>${item.quantity}</span>

                    <button class="increase-item" data-index="${index}">+</button>

                    <button class="remove-item" data-index="${index}">
                        Remove
                    </button>

                    <p>Subtotal: £${subtotal.toFixed(2)}</p>
                </div>
            `;
        });

        $("#basket-items").html(
            html || "<p>Your basket is empty.</p>"
        );

        $("#basket-total").text("£" + total.toFixed(2));
        $("#basket-count").text(
            basket.reduce((sum, item) => sum + item.quantity, 0)
        );

        saveBasket();
    }

    $(document).on("click", ".add-to-basket", function () {
        let name = $(this).data("name");
        let price = Number($(this).data("price"));

        let existing = basket.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            basket.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        displayBasket();
        alert(name + " added to your basket!");
    });

    $(document).on("click", ".increase-item", function () {
        let index = $(this).data("index");
        basket[index].quantity++;
        displayBasket();
    });

    $(document).on("click", ".decrease-item", function () {
        let index = $(this).data("index");

        basket[index].quantity--;

        if (basket[index].quantity <= 0) {
            basket.splice(index, 1);
        }

        displayBasket();
    });

    $(document).on("click", ".remove-item", function () {
        let index = $(this).data("index");
        basket.splice(index, 1);
        displayBasket();
    });

    displayBasket();

});
