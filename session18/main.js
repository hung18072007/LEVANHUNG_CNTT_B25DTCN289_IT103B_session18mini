let products = [
    { id: 1, name: "Kẹo cao su", category: "Thực phẩm", price: 1000, quantity: 20, description: "Ngon" },
    { id: 2, name: "Gucci", category: "Thời trang", price: 12000000, quantity: 2, description: "Chất" },
    { id: 3, name: "Ipad", category: "Đồ điện tử", price: 30000000, quantity: 5, description: "Dùng tốt" }
]

let nextId = 4;
let idUpdate = null;

let formTitle = document.getElementById("formTitle");
let form = document.querySelector("#productForm");

let nameInput = document.getElementById("productName")
let categoryChoice = document.querySelector("#productCategory")
let priceInput = document.getElementById("productPrice")
let quantityInput = document.getElementById("productQuantity")
let descriptionInput = document.querySelector("#productDescription");

let btnSubmit = document.getElementById("submitBtn")
let btnCancel = document.getElementById("cancelBtn")
let btnClear = document.getElementById("clearAllBtn")

let searchInput = document.getElementById("searchInput")
let filterChoice = document.getElementById("filterCategory")

let tableBody = document.getElementById("tbodyProduct");

let totalProduct = document.getElementById("totalProducts");
let totalValue = document.getElementById("totalValue");
let totalQuantity = document.getElementById("totalQuantity");



let init = () => {
    renderProducts(products);
}



let renderProducts = (list = products) => {

    let html = ""

    list.forEach(product => {

        let color =
            product.quantity < 10
                ? "style='color:red'"
                : ""

        html += `
        <tr ${color}>
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.price.toLocaleString("vi-VN")}</td>
        <td>${product.quantity}</td>
        <td>${product.description || ""}</td>
        <td>
            <button onclick="editProduct(${product.id})">
            Sửa
            </button>

            <button onclick="deleteProduct(${product.id})">
            Xóa
            </button>
        </td>
        </tr>
        `
    });

    tableBody.innerHTML = html;

    updateStats();
}



let validateForm = (name, price, quantity) => {

    if (name === "") {
        alert("Không được để trống");
        return false;
    }

    if (price < 0) {
        alert("Giá >= 0");
        return false;
    }

    if (quantity < 0) {
        alert("Số lượng >= 0");
        return false;
    }

    return true;
}



form.addEventListener('submit', (e) => {

    e.preventDefault();

    let name = nameInput.value.trim();
    let category = categoryChoice.value;
    let price = Number(priceInput.value);
    let quantity = Number(quantityInput.value);
    let description = descriptionInput.value;

    if (!validateForm(name, price, quantity)) return;


    if (idUpdate == null) {

        let product = {
            id: nextId++,
            name,
            category,
            price,
            quantity,
            description
        }

        products.push(product);

        alert("Thêm thành công");

    } else {

        let p = products.find(
            product => product.id === idUpdate
        );

        p.name = name;
        p.price = price;
        p.quantity = quantity;
        p.category = category;
        p.description = description;

        idUpdate = null;

        formTitle.textContent = "Thêm sản phẩm";
        btnSubmit.textContent = "Thêm Sản Phẩm";

        btnCancel.style.display = "none";
    }

    renderProducts(products);

    form.reset();
})



let deleteProduct = (id) => {

    let check = confirm("Bạn có muốn xóa không");

    if (!check) return;

    products =
        products.filter(
            product => product.id !== id
        );

    renderProducts(products);
}



let editProduct = (id) => {

    let p =
        products.find(
            product => product.id === id
        );

    if (!p) return;

    nameInput.value = p.name;
    priceInput.value = p.price;
    categoryChoice.value = p.category;
    quantityInput.value = p.quantity;
    descriptionInput.value = p.description;

    formTitle.textContent = "Sửa sản phẩm";
    btnSubmit.textContent = "Cập nhật";

    btnCancel.style.display = "inline";

    idUpdate = id;
}



btnCancel.addEventListener("click", () => {

    form.reset();

    idUpdate = null;

    formTitle.textContent = "Thêm sản phẩm";
    btnSubmit.textContent = "Thêm Sản Phẩm";

    btnCancel.style.display = "none";
})



btnClear.addEventListener("click", () => {

    let check = confirm("Xóa tất cả ?");

    if (!check) return;

    products = [];

    nextId = 1;

    renderProducts(products);
})



let updateStats = () => {

    totalProduct.textContent =
        products.length;

    let totalQ =
        products.reduce(
            (sum, p) =>
                sum + p.quantity,
            0
        );

    let totalV =
        products.reduce(
            (sum, p) =>
                sum + p.price * p.quantity,
            0
        );

    totalQuantity.textContent =
        totalQ;

    totalValue.textContent =
        totalV.toLocaleString("vi-VN");
}



init();