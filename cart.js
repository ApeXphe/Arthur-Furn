window.addEventListener("DOMContentLoaded", () => {

    const cart = document.getElementById("cart");
    const cartIcon = document.querySelector(".cart-icon");

    console.log(cart);
    console.log(cartIcon);

    if (cart && cartIcon) {

        cartIcon.addEventListener("click", () => {

            cart.classList.toggle("active");

        });

    }

});