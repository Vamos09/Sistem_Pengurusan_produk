const table = document.getElementById("productTable");
const form = document.getElementById("productForm");

let products = [];

// FETCH API
fetch("https://dummyjson.com/products?limit=10")
  .then(res => res.json())
  .then(data => {
    products = data.products;
    displayProducts();
  });

function displayProducts() {
  table.innerHTML = "";
  products.forEach((p, index) => {
    table.innerHTML += `
      <tr>
        <td>${p.title}</td>
        <td>${p.category}</td>
        <td>${p.price}</td>
        <td><button class="btn-delete" onclick="deleteProduct(${index})">Hapus</button></td>
      </tr>
    `;
  });
}

// TAMBAH PRODUK
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const category = document.getElementById("category").value;
  const price = document.getElementById("price").value;

  products.push({ title: name, category, price });
  displayProducts();

  console.log("Produk ditambah");
  form.reset();
});

// HAPUS PRODUK
function deleteProduct(index) {
  products.splice(index, 1);
  displayProducts();
}