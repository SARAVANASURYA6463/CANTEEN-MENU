

let selectedItem = { name: "", price: 0, qty: 1 };
let cart = [];


// this is for item select
function openItemCard(event) {
  let button = event.currentTarget;
  selectedItem.name = button.querySelector("#itemtitle").innerText;
  selectedItem.price = parseInt(button.querySelector("#itemprice").innerText);
  selectedItem.qty = 1;

  document.getElementById("item").innerText = "Item: " + selectedItem.name;
  document.getElementById("price").innerText = selectedItem.price;
  document.getElementById("quantity").innerText = selectedItem.qty;

  document.getElementById("cart").style.display = "block";
}

// incre
function plus() {
  selectedItem.qty++;
  document.getElementById("quantity").innerText = selectedItem.qty;
}

// decre
function minus() {
  if (selectedItem.qty > 1) {
    selectedItem.qty--;
    document.getElementById("quantity").innerText = selectedItem.qty;
  }
}

//  add to cart
function addcart() {
  let existingItem = cart.find(item => item.name === selectedItem.name);
  if (existingItem) {
    existingItem.qty += selectedItem.qty;
  } else {
    cart.push({
      name: selectedItem.name,
      price: selectedItem.price,
      qty: selectedItem.qty
    });
  }
  updateCart();
  document.getElementById("cart").style.display = "none";
}

// update cart table
function updateCart() {
  let tbody = document.getElementById("cartItems");
  tbody.innerHTML = "";
  let totalPrice = 0;

  cart.forEach((item, index) => {
    let total = item.price * item.qty;
    totalPrice += total;
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td>${item.qty}</td>
        <td>${total}</td>
        <td><button class="btn btn-danger btn-sm" onclick="removeItem(${index})">X</button></td>
      </tr>`;
  });

  document.getElementById("totalPrice").innerText = totalPrice;
  document.getElementById("payAmount").innerText = totalPrice;
}

// Remove item from cart
function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

// Cancel selection
function can() {
  document.getElementById("cart").style.display = "none";
}

// Show payment card
function orderpay() {
  document.getElementById("paymentCard").style.display = "block";
}

// Close payment card
function closePayment() {
  document.getElementById("paymentCard").style.display = "none";
}

//QR code

function payment() {
  let amount = document.getElementById("totalPrice").innerText || 0;
  let Fipay = document.getElementById("fipay").innerText = `RS:${amount}`;


  if (isNaN(amount) || amount <= 0) {
    console.error("Invalid amount for QR Code:", amount);
    return;
  }

  let upiUrl = `upi://pay?pa=saravanasuriya6463@okicici&pn=YourName&am=${amount}&cu=INR`;


  QRCode.toCanvas(document.getElementById("qrcode"), upiUrl, function (error) {
    if (error) {
      console.error("QR Code Error:", error);
    } else {
      console.log("QR Code generated!");
    }
  });

  document.getElementById("qrcode-container").style.display = "block";
  document.getElementById("paymentCard").style.display = "none";
}
function cancleforqr() {
  document.getElementById("qrcode-container").style.display = "none";
}

//this is for search

document.getElementById("srch").addEventListener("keyup", function () {
    let input = this.value.toLowerCase();  
    let items = document.querySelectorAll(".menu-item");

    items.forEach(function (item) {
      let text = item.innerText.toLowerCase();  

      if (text.includes(input)) {
        item.style.display = "block"; 
      } else {
        item.style.display = "none";   
      }
    });
  });