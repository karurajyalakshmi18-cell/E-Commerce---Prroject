let total = 0;

function addToCart(name, price){
  total += price;
  document.getElementById("total").innerText = total;
}

function checkout(){
  alert("Order Placed Successfully!");
}