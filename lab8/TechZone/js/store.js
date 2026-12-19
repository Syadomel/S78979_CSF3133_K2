/* 1. Store the cart items while the page is open. */
const cart = [];

/* 2. Find the cart interface elements. */
const cartCount = document.getElementById("cartCount");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalElement = document.getElementById("cartTotal");
const toastMessage = document.getElementById("toastMessage");
const cartToastElement = document.getElementById("cartToast");

/* 3. Update the cart badge, item list and total price. */
function updateCart() {
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-cart-message mb-0">Your cart is empty.</p>';
    cartTotalElement.textContent = "RM 0.00";
    return;
  }

  cartItemsContainer.innerHTML = "";

  let total = 0;

  cart.forEach(function (item) {
    total += item.price;

    const itemRow = document.createElement("div");
    itemRow.className = "cart-line";

    const itemName = document.createElement("span");
    itemName.className = "cart-line-name";
    itemName.textContent = item.name;

    const itemPrice = document.createElement("span");
    itemPrice.textContent = "RM " + item.price.toFixed(2);

    itemRow.appendChild(itemName);
    itemRow.appendChild(itemPrice);
    cartItemsContainer.appendChild(itemRow);
  });

  cartTotalElement.textContent = "RM " + total.toFixed(2);
}

/* 4. Add a selected product to the cart and show a Bootstrap toast. */
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartToast = bootstrap.Toast.getOrCreateInstance(cartToastElement);

addToCartButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const productName = button.getAttribute("data-name");
    const productPrice = Number(button.getAttribute("data-price"));

    cart.push({
      name: productName,
      price: productPrice
    });

    updateCart();
    toastMessage.textContent = productName + " added to your cart.";
    cartToast.show();
  });
});

/* 5. Display a message when the checkout button is clicked. */
const checkoutButton = document.getElementById("checkoutButton");

checkoutButton.addEventListener("click", function () {
  if (cart.length === 0) {
    toastMessage.textContent = "Your cart is empty. Please add a product first.";
  } else {
    toastMessage.textContent = "Thank you! Your cart is ready for checkout.";
  }

  cartToast.show();
});

/* 6. Show the current year in the footer. */
document.getElementById("currentYear").textContent = new Date().getFullYear();

/* 7. Close the mobile menu after a navigation link is selected. */
const menuElement = document.getElementById("mainMenu");
const menuLinks = document.querySelectorAll("#mainMenu .nav-link");

menuLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (window.innerWidth < 992 && menuElement.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menuElement).hide();
    }
  });
});
