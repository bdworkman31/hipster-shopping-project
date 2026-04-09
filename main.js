var viewCartButton = document.getElementsByClassName("view-cart")[0];
var shoppingCart = document.getElementsByClassName("shopping-cart")[0];
var products = document.getElementsByClassName("products")[0];
var clrBtn = document.getElementsByClassName("btn clear-cart")[0];

var cart = [];

viewCartButton.addEventListener("click", function () {
  if (shoppingCart.classList.contains("show")) {
    shoppingCart.className = "shopping-cart";
  } else {
    shoppingCart.className += " show";
  }
});

products.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-to-cart")) {
    var itemName = e.target.closest(".item").getAttribute("data-name");
    var itemPrice = e.target.closest(".item").getAttribute("data-price");

    var product = {
      name: itemName,
      price: parseInt(itemPrice),
      count: 0,
    };

    const existingItem = cart.find(function (item) {
      return item.name === itemName;
    });

    if (existingItem) {
      existingItem.count += 1;
    } else {
      product.count = 1;
      cart.push(product);
    }

    renderCart();
  }
});

var renderCart = function () {
  var total = document.getElementsByClassName("total")[0];

  var cartList = document.getElementsByClassName("cart-list")[0];

  //TODO #1
  while (cartList.hasChildNodes()) {
    cartList.removeChild(cartList.firstChild);
  }

  while (total.hasChildNodes()) {
    total.removeChild(total.firstChild);
  }

  //TODO #2
  var items = "";
  var totalPrice = 0;

  for (var i = 0; i < cart.length; i++) {
    var lineTotal = cart[i].price * cart[i].count;
    totalPrice += lineTotal;

    items +=
      "<div>" +
      "<div class='price-current'>" +
      cart[i].name +
      " - $" +
      lineTotal +
      " (" +
      cart[i].count +
      ")" +
      " <button class='remove-item' data-index='" +
      i +
      "'>-</button>" +
      "</div>" +
      "</div>";
  }

  //Append the new div to the page

  cartList.innerHTML = items;
  total.innerHTML = totalPrice;
};

//Clear the Cache of the prices

clrBtn.addEventListener("click", function () {
  cart = [];
  renderCart();
});


var cartList = document.getElementsByClassName("cart-list")[0];

cartList.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove-item")) {
    var index = parseInt(e.target.getAttribute("data-index"));

    cart[index].count -= 1;

    renderCart();
  }
});
