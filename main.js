let products = ["Milk", "Bread", "Eggs"];
let prices = [250, 150, 300];

products.push("Juice");
prices.push(200);

products.pop();
prices.pop();

products.unshift("Rice");
prices.unshift(500);

products.shift();
prices.shift();

let extractedProduct = products.splice(1, 1);
let extractedPrice = prices.splice(1, 1);

let totalBill = prices[0] + prices[1] + prices[2];

alert("Shopping Bill\n\n" +
    products[0] + " = Rs. " + prices[0] + "\n" +
    products[1] + " = Rs. " + prices[1] + "\n" +
    products[2] + " = Rs. " + prices[2] + "\n\n" +
    "Total Bill = Rs. " + totalBill
);
