document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: "Игровой ПК Titan X", category: "pc", price: 120000, img: "https://avatars.mds.yandex.net/i?id=a4f22fd7ebce7a502503aba5a649d5bf5dbfeef2-4268599-images-thumbs&n=13" },
        { id: 2, name: "Офисный ПК Mini", category: "pc", price: 45000, img: "https://avatars.mds.yandex.net/i?id=7921554cf82bfea1ed316119b0ea6930d458cd88-5335309-images-thumbs&n=13" },
        { id: 3, name: "Ноутбук MacBook Air", category: "laptop", price: 95000, img: "https://avatars.mds.yandex.net/i?id=25ae1e07b915dd000efb10820886c7fef76449e5-8320910-images-thumbs&n=13" },
        { id: 4, name: "Ноутбук ASUS ROG", category: "laptop", price: 145000, img: "https://avatars.mds.yandex.net/i?id=31062354627d521acdce8e64cecf9352024d585a-5259037-images-thumbs&n=13" },
        { id: 5, name: "Смартфон iPhone 15", category: "phone", price: 90000, img: "https://avatars.mds.yandex.net/i?id=bd05df67d92502386c12f0b4b3b11fddcb9f2d03-5236639-images-thumbs&n=13" },
        { id: 6, name: "Смартфон Samsung S24", category: "phone", price: 85000, img: "https://avatars.mds.yandex.net/i?id=e3349010b20a21355127c04ceac6e9357015b0bb-10700059-images-thumbs&n=13" },
        { id: 7, name: "Телевизор 4K Ultra HD", category: "tv", price: 55000, img: "https://avatars.mds.yandex.net/i?id=d0ec0b4cfbba53c1a47a3d8f2821c503c4d7f83b-4417086-images-thumbs&n=13" },
        { id: 8, name: "Бюджетный ТВ Full HD", category: "tv", price: 25000, img: "https://avatars.mds.yandex.net/i?id=a9c61f3d696e661d842ae52e1474ed8897477636-16477815-images-thumbs&n=13" }
    ];

    const themeBtn = document.getElementById('theme-btn');
    const cardsContainer = document.getElementById('cards-container');
    const cardCounter = document.getElementById('card-counter');
    const inputBtn = document.getElementById('input-btn');
    const userInput = document.getElementById('user-input');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    const cartLink = document.getElementById('cart-link');
    const cartCount = document.getElementById('cart-count');
    const cartModal = document.getElementById('cart-modal');
    const closeBtns = document.querySelectorAll('.close-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const matchmakerLink = document.getElementById('matchmaker-link');
    const matchmakerModal = document.getElementById('matchmaker-modal');
    const findMatchBtn = document.getElementById('find-match-btn');
    const matchResult = document.getElementById('match-result');

    let cart = [];
    try {
        const savedCart = localStorage.getItem('techStoreCart');
        if (savedCart) cart = JSON.parse(savedCart);
    } catch (e) {
        console.error("Ошибка чтения корзины", e);
        cart = [];
    }

    let currentCategory = 'all';
    let searchQuery = '';


    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme');
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        if (document.body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });


    function renderProducts() {
        cardsContainer.innerHTML = '';
        const filtered = products.filter(p => {
            const matchCategory = currentCategory === 'all' || p.category === currentCategory;
            const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCategory && matchSearch;
        });

        cardCounter.textContent = `Найдено товаров: ${filtered.length}`;

        if (filtered.length === 0) {
            cardsContainer.innerHTML = '<p>По вашему запросу ничего не найдено. Попробуйте изменить фильтры.</p>';
            return;
        }

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price.toLocaleString()} ₽</p>
                <div class="card-buttons">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">В корзину</button>
                </div>
            `;
            cardsContainer.appendChild(card);
        });
    }


    inputBtn.addEventListener('click', () => {
        searchQuery = userInput.value.trim();
        renderProducts();
    });

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') inputBtn.click();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            renderProducts();
        });
    });


    window.addToCart = function(id) {
        const product = products.find(p => p.id === id);
        if (!product) return;

        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ id: id, quantity: 1 });
        }
        updateCart();
        alert(`${product.name} добавлен в корзину!`);
    };

    window.removeFromCart = function(id) {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    };

    function updateCart() {
        localStorage.setItem('techStoreCart', JSON.stringify(cart));
        
        let totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalCount;

        cartItemsContainer.innerHTML = '';
        let totalPrice = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Корзина пуста</p>';
        } else {
            cart.forEach(item => {
                const product = products.find(p => p.id === item.id);
                if (product) {
                    totalPrice += product.price * item.quantity;
                    const row = document.createElement('div');
                    row.className = 'cart-item-row';
                    row.innerHTML = `
                        <div>
                            <strong>${product.name}</strong><br>
                            <small>${item.quantity} шт. x ${product.price.toLocaleString()} ₽</small>
                        </div>
                        <button class="delete-btn" onclick="removeFromCart(${product.id})">Удалить</button>
                    `;
                    cartItemsContainer.appendChild(row);
                }
            });
        }
        cartTotal.textContent = totalPrice.toLocaleString();
    }


    cartLink.addEventListener('click', (e) => {
        e.preventDefault();
        cartModal.style.display = 'flex';
    });

    matchmakerLink.addEventListener('click', (e) => {
        e.preventDefault();
        matchmakerModal.style.display = 'flex';
        matchResult.textContent = ''; 
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            cartModal.style.display = 'none';
            matchmakerModal.style.display = 'none';
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.style.display = 'none';
        if (e.target === matchmakerModal) matchmakerModal.style.display = 'none';
    });


    findMatchBtn.addEventListener('click', () => {
        const budget = Number(document.getElementById('budget-input').value);
        const purpose = document.getElementById('purpose-select').value;

        if (!budget || budget <= 0 || isNaN(budget)) {
            matchResult.style.color = "red";
            matchResult.textContent = "Пожалуйста, введите корректный бюджет (число больше 0).";
            return;
        }

        let recommended = null;

        if (purpose === 'gaming') {
            recommended = products.filter(p => p.category === 'pc' || p.category === 'laptop').sort((a,b) => b.price - a.price).find(p => p.price <= budget);
        } else if (purpose === 'work') {
            recommended = products.filter(p => p.category === 'laptop' || p.category === 'pc').sort((a,b) => a.price - b.price).find(p => p.price <= budget);
        } else {
            recommended = products.filter(p => p.category === 'tv' || p.category === 'phone').sort((a,b) => b.price - a.price).find(p => p.price <= budget);
        }

        matchResult.style.color = "var(--text-color)";
        
        if (recommended) {
            matchResult.innerHTML = `Мы советуем: <span style="color: var(--accent-color); font-size: 18px;">${recommended.name}</span> за ${recommended.price.toLocaleString()} ₽.`;
        } else {
            matchResult.style.color = "red";
            matchResult.textContent = "К сожалению, в нашем каталоге нет подходящей техники в этот бюджет. Попробуйте увеличить сумму.";
        }
    });


    document.getElementById('scroll-to-catalog').addEventListener('click', () => {
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    renderProducts();
    updateCart();
});