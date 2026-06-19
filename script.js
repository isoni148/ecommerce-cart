const products = [
{ id: 1, name: "Laptop", price: 50000 },
{ id: 2, name: "Mobile", price: 20000 },
{ id: 3, name: "Headphone", price: 2000 }
];
let cart = JSON.parse(localStorage.getItem("cart")) || [];


const productDiv = document.getElementById("products");

products.forEach(product => {
productDiv.innerHTML += `         <div class="product">             <h3>${product.name}</h3>             <p>₹${product.price}</p>             <button onclick="addToCart('${product.name}')">
                Add to Cart             </button>         </div>
    `;
});

function addToCart(productName){

const product = products.find(
    p => p.name === productName
);

cart.push(product);
localStorage.setItem(
"cart",
JSON.stringify(cart)
);

displayCart();

}

function displayCart(){

let cartDiv = document.getElementById("cart");

cartDiv.innerHTML = "";

let total = 0;

cart.forEach((item, index) => {

    total += item.price;

    cartDiv.innerHTML += `
        <p>
            ${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">
                Remove
            </button>
        </p>
    `;
});

cartDiv.innerHTML += `
    <h3>Total: ₹${total}</h3>
`;

}
function removeItem(index){

cart.splice(index, 1);

localStorage.setItem(
    "cart",
    JSON.stringify(cart)
);

displayCart();

}
displayCart();




