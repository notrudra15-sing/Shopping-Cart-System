const cartIcon = document.querySelector("#cart-icon");
const cartPanel = document.querySelector("#cart-panel");
const closeCart = document.querySelector("#close-cart");

const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const cartCount = document.querySelector(".cart-item-count");

const checkoutBtn = document.querySelector("#checkout-btn");

// This array will store the products added to the cart
let cart = [];


// 1. Open the cart
cartIcon.addEventListener("click", function() {
    cartPanel.classList.add("active");
});


// 2. Close the cart
closeCart.addEventListener("click", function() {
    cartPanel.classList.remove("active");
});


// 3. Add products to the cart
const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Find the product box
        const product = button.closest(".product-box");

        // Get product information
        const id = product.dataset.id;

        const title = product.querySelector(".product-title").textContent;

        const priceText = product.querySelector(".price").textContent;

        const price = Number(priceText.replace("₹", "").trim());

        const image = product.querySelector("img").src;


        // Check if this product is already in the cart
        let found = false;

        for (let i = 0; i < cart.length; i++) {

            if (cart[i].id === id) {

                // If already present, increase quantity
                cart[i].quantity++;

                found = true;

                break;
            }
        }


        // If product is not in cart, add it
        if (found === false) {

            const newProduct = {
                id: id,
                title: title,
                price: price,
                image: image,
                quantity: 1
            };

            cart.push(newProduct);
        }


        // Update the cart
        updateCart();

    });

});


// 4. Display cart products and calculate total
function updateCart() {

    // Clear the old cart display
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;


    // Go through every product in the cart
    for (let i = 0; i < cart.length; i++) {

        const product = cart[i];

        // Calculate total price
        total = total + product.price * product.quantity;

        // Calculate total number of items
        count = count + product.quantity;


        // Show product inside the cart
        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.title}">

                <div>
                    <h4>${product.title}</h4>

                    <p>₹ ${product.price}</p>

                    <button class="minus-btn" data-index="${i}">-</button>

                    ${product.quantity}

                    <button class="plus-btn" data-index="${i}">+</button>

                    <button class="remove-btn" data-index="${i}">Remove</button>
                </div>

            </div>
        `;
    }


    // Show total price
    cartTotal.textContent = total;

    // Show total item count
    cartCount.textContent = count;


    // Show or hide the cart count
    if (count > 0) {
        cartCount.style.visibility = "visible";
    } else {
        cartCount.style.visibility = "hidden";
    }


    // Add functionality to the plus buttons
    const plusButtons = document.querySelectorAll(".plus-btn");

    plusButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const index = button.dataset.index;

            cart[index].quantity++;

            updateCart();
        });

    });


    // Add functionality to the minus buttons
    const minusButtons = document.querySelectorAll(".minus-btn");

    minusButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const index = button.dataset.index;

            cart[index].quantity--;

            // Remove product if quantity becomes zero
            if (cart[index].quantity === 0) {
                cart.splice(index, 1);
            }

            updateCart();
        });

    });


    // Add functionality to the remove buttons
    const removeButtons = document.querySelectorAll(".remove-btn");

    removeButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const index = button.dataset.index;

            cart.splice(index, 1);

            updateCart();
        });

    });

}


// 5. Proceed to payment
checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

    } else {

        window.location.href = "payment.html?total=" + cartTotal.textContent;

    }

});
