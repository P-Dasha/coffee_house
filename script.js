let cart = []; 
// сохранение
const saveCartToStorage = () => {
    localStorage.setItem("cart", JSON.stringify(cart));
};

// загрузка
const loadCartFromStorage = () => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
};

const buttons = document.querySelectorAll(".add-btn");
const cartContainer = document.getElementById("cart");
const totalElement = document.getElementById("total");
const clearBtn = document.getElementById("clear");
const payBtn = document.getElementById("pay");
const filter = document.getElementById("filter");
const products = document.querySelectorAll(".product");

// добавление
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const product = button.parentElement;

        const item = {
            name: product.dataset.name,
            price: Number(product.dataset.price)
        };
        
        cart.push(item);
        saveCartToStorage();
        renderCart();
    });
});

// отрисовка
const renderCart = () => {
    cartContainer.innerHTML = "";

    cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.textContent = item.name + " - " + item.price + "₽ ";

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Удалить";

        removeBtn.addEventListener("click", () => {
            cart.splice(index, 1);
            saveCartToStorage();
            renderCart();
        });
        div.appendChild(removeBtn);
        cartContainer.appendChild(div);
    });

    updateTotal();
};

// сумма
const updateTotal = () => {
    let total = 0;
    cart.forEach(item => total += item.price);
    totalElement.textContent = "Итого: " + total + "₽";
};

// очистка
clearBtn.addEventListener("click", () => {
    cart = [];
    saveCartToStorage();
    renderCart();
});

// оплата
payBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Корзина пуста");
    } else {
        alert("Покупка прошла успешно!");
        cart = [];
        saveCartToStorage();
        renderCart();
    }
});

// фильтр
filter.addEventListener("change", () => {
    const category = filter.value;
    products.forEach(product => {
        if (category === "all" || product.dataset.category === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
});

// загрузка корзины при старте страницы
document.addEventListener("DOMContentLoaded", () => {
    loadCartFromStorage();
});