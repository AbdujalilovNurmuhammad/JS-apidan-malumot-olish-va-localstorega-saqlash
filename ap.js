async function loadProducts() {
    const grid = document.getElementById('product-grid');
    
    // 1. Avval LocalStorage-dan tekshiramiz
    const cachedData = localStorage.getItem('my_products');

    if (cachedData) {
        console.log("Ma'lumot LocalStorage-dan olindi.");
        displayData(JSON.parse(cachedData)); // Matnni qayta obyektga aylantiramiz
        return;
    }

    // 2. Agar LocalStorage bo'sh bo'lsa, API-dan olamiz
    try {
        console.log("Ma'lumot API-dan yuklanmoqda...");
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();

        // 3. Kelgan ma'lumotni LocalStorage-ga saqlaymiz
        localStorage.setItem('my_products', JSON.stringify(data));

        displayData(data);
    } catch (error) {
        grid.innerHTML = `Xatolik: ${error.message}`;
    }
}

// Ma'lumotni ekranga chiqaruvchi alohida funksiya
function displayData(products) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = products.map(item => `
        <div class="card">
            <img src="${item.image}" width="100">
            <h3>${item.title}</h3>
            <p>${item.price} $</p>
        </div>
    `).join('');
}

loadProducts();