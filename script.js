// Shopping Cart
let cart = [];

function addToCart(name, price) {

    cart.push({name, price});

    displayCart();

    alert(name + " added to cart!");
}


// Display Cart
function displayCart() {

    let cartItems = document.getElementById("cart-items");

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(item) {

        cartItems.innerHTML +=
        "<p>" + item.name + " - ₹" + item.price + "</p>";

        total += item.price;

    });

    document.getElementById("total").innerHTML =
    "Total: ₹" + total;
}


// Login Function
function login() {

    let email = document.querySelector(
        '#login input[type="email"]'
    ).value;

    let password = document.querySelector(
        '#login input[type="password"]'
    ).value;

    if(email === "" || password === "") {

        alert("Please enter email and password");

    } else {

        alert("Login Successful!");

    }
}


// Payment Function
function payNow() {

    if(cart.length === 0) {

        alert("Your cart is empty!");

    } else {

        let method = document.getElementById(
            "payment-method"
        ).value;

        alert("Order placed using " + method);

        cart = [];

        displayCart();

    }
}