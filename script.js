document.addEventListener("DOMContentLoaded", () => {
    // ==================== CART HELPERS ====================
    function getCart() {
        try {
            return JSON.parse(localStorage.getItem("cartItems")) || [];
        } catch (e) {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem("cartItems", JSON.stringify(cart));
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        localStorage.setItem("cartCount", String(count));
        updateCartCount(count);
    }

    function updateCartCount(countFromCart) {
        const cartCountEl = document.getElementById("cart-count");
        const count =
            typeof countFromCart === "number"
                ? countFromCart
                : parseInt(localStorage.getItem("cartCount") || "0", 10);

        if (cartCountEl) {
            cartCountEl.textContent = count;
        }
    }

    // ==================== USER / AUTH HELPERS ====================
    function getUsers() {
        try {
            return JSON.parse(localStorage.getItem("users")) || [];
        } catch (e) {
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem("users", JSON.stringify(users));
    }

    function getCurrentUser() {
        try {
            return JSON.parse(localStorage.getItem("loggedInUser"));
        } catch (e) {
            return null;
        }
    }

    function setCurrentUser(user) {
        if (user) {
            localStorage.setItem("loggedInUser", JSON.stringify(user));
        } else {
            localStorage.removeItem("loggedInUser");
        }
        updateAuthButton();
    }

    function updateAuthButton() {
        const authBtn = document.getElementById("auth-btn");
        const user = getCurrentUser();
        const profileUserSpan = document.getElementById("profile-user");

        if (!authBtn) return;

        if (user) {
            const displayName = user.name || "User";
            authBtn.textContent = "Logout";
            authBtn.href = "#";
            authBtn.onclick = (e) => {
                e.preventDefault();
                if (confirm("Do you want to log out?")) {
                    setCurrentUser(null);
                    alert("You have been logged out.");
                    window.location.href = "index.html";
                }
            };
            if (profileUserSpan) {
                profileUserSpan.textContent = "Hi, " + displayName;
            }
        } else {
            authBtn.textContent = "Sign in";
            authBtn.href = "login.html";
            authBtn.onclick = null;
            if (profileUserSpan) {
                profileUserSpan.textContent = "";
            }
        }
    }

    // Init header once
    updateCartCount();
    updateAuthButton();

    // Global product catalog used across pages (search, suggestions, product view)
    const PRODUCTS = [
        { name: "Nazirshail Rice 5kg", price: "৳ 550", image: "images/prod-rice-nazirshail.jpg", description: "Premium quality Nazirshail rice for daily cooking.", longDescription: "Cleaned and well-packed Nazirshail rice from trusted suppliers. Store in a cool, dry place.", weight: "5kg", origin: "Bangladesh", category: "Grocery" },
        { name: "Miniket Rice 5kg", price: "৳ 580", image: "images/prod-rice-miniket.jpg", description: "Fine grain Miniket rice, ideal for pulao and biryani.", longDescription: "Soft, aromatic Miniket rice; excellent for special dishes.", weight: "5kg", origin: "Bangladesh", category: "Grocery" },
        { name: "Sunflower Oil 1L", price: "৳ 260", image: "images/prod-oil-sunflower.jpg", description: "Light and healthy sunflower oil for everyday cooking.", longDescription: "Refined sunflower oil, suitable for frying and dressings.", weight: "1L", origin: "Bangladesh", category: "Grocery" },
        { name: "Mojo Soft Drink 250ml", price: "৳ 20", image: "images/prod-mojo-250.webp", description: "250ml refreshing cola drink.", longDescription: "Carbonated soft drink, best served chilled.", weight: "250ml", origin: "Bangladesh", category: "Beverage" },
        { name: "Mojo Soft Drink 500ml", price: "৳ 35", image: "images/prod-mojo-500.jpg", description: "500ml soft drink bottle.", longDescription: "Larger bottle for sharing.", weight: "500ml", origin: "Bangladesh", category: "Beverage" },
        { name: "Potato Chips Family Pack", price: "৳ 120", image: "images/prod-chips-family.jpg", description: "Crispy salted chips family-size pack.", longDescription: "Big party-size pack, rich crunchy flavor.", weight: "180g", origin: "Bangladesh", category: "Snacks" },
        { name: "Fluoride Toothpaste 150g", price: "৳ 130", image: "images/prod-toothpaste.jpg", description: "Protects teeth from cavities and keeps breath fresh.", longDescription: "Contains fluoride for cavity protection.", weight: "150g", origin: "Bangladesh", category: "Personal" },
        { name: "Anti-Dandruff Shampoo 400ml", price: "৳ 420", image: "images/prod-shampoo-antidandruff.jpg", description: "Keeps hair clean, fresh and dandruff-free.", longDescription: "Formulated to reduce flakes and soothe scalp.", weight: "400ml", origin: "Bangladesh", category: "Personal" },
        { name: "Wireless Earbuds", price: "৳ 1850", image: "images/prod-earbuds.jpg", description: "Bluetooth earbuds with clear sound quality.", longDescription: "Compact earbuds with charging case and Bluetooth 5.0.", weight: "45g", origin: "China", category: "Electronics" },
        { name: "Power Bank 10000mAh", price: "৳ 1650", image: "images/prod-powerbank.jpg", description: "Portable power bank for fast charging.", longDescription: "10000mAh capacity with dual USB output.", weight: "220g", origin: "China", category: "Electronics" },
        { name: "Mini Toy Car Set (6 pcs)", price: "৳ 390", image: "images/prod-toy-cars.jpg", description: "Colourful toy cars for kids aged 3+.", longDescription: "Set of 6 die-cast toy cars, safe for children above 3.", weight: "300g", origin: "China", category: "Toys" },
        { name: "Soft Teddy Bear", price: "৳ 520", image: "images/prod-teddy.jpg", description: "Soft plush teddy bear for children.", longDescription: "High-quality plush teddy, machine-washable.", weight: "350g", origin: "Bangladesh", category: "Toys" },
        { name: "Men's Cotton T-Shirt (M)", price: "৳ 450", image: "images/shirt.webp", description: "Soft round-neck cotton t-shirt.", longDescription: "Breathable cotton t-shirt, comfortable for daily wear.", weight: "250g", origin: "Bangladesh", category: "Home" },
        { name: "Bedsheet Double (3 pcs)", price: "৳ 1450", image: "images/bed-sheets.jpg", description: "High-quality cotton bedsheet with two pillow covers.", longDescription: "Soft, durable bedsheet set for a comfortable sleep.", weight: "1.2kg", origin: "Bangladesh", category: "Home" },

        // Additional products added
        { name: "Green Tea 100g", price: "৳ 220", image: "images/green-tea.jpg", description: "Refreshing green tea leaves for daily brewing.", longDescription: "Premium green tea with natural antioxidants. Brew 2-3 minutes for best flavor.", weight: "100g", origin: "Sri Lanka", category: "Grocery" },
        { name: "Instant Coffee 200g", price: "৳ 480", image: "images/coffee.png", description: "Rich instant coffee for quick brewing.", longDescription: "Full-bodied soluble coffee granules, ideal for busy mornings.", weight: "200g", origin: "Vietnam", category: "Grocery" },
        { name: "Sparkling Water 500ml", price: "৳ 30", image: "images/water-500ml.webp", description: "Refreshing sparkling water.", longDescription: "Lightly carbonated mineral water to refresh and hydrate.", weight: "500ml", origin: "Bangladesh", category: "Beverage" },
        { name: "Chocolate Biscuits Pack", price: "৳ 95", image: "images/biscuit.webp", description: "Crunchy chocolate-covered biscuits.", longDescription: "Perfect snack for tea time and kids' lunchboxes.", weight: "150g", origin: "Bangladesh", category: "Snacks" },
        { name: "Hand Sanitizer 250ml", price: "৳ 150", image: "images/samiitizer.webp", description: "Alcohol-based hand sanitizer.", longDescription: "Kills 99.9% of germs and has a fast-dry formula.", weight: "250ml", origin: "Bangladesh", category: "Personal" },
        { name: "Wireless Mouse", price: "৳ 650", image: "images/mouse.png", description: "Ergonomic wireless mouse for laptops and PCs.", longDescription: "Compact design, long battery life and reliable connection.", weight: "85g", origin: "China", category: "Electronics" },
        { name: "Kids Puzzle Game", price: "৳ 340", image: "images/puzzle.jpg", description: "Educational puzzle for children aged 4+.", longDescription: "Stimulates creativity and problem-solving skills.", weight: "400g", origin: "China", category: "Toys" },
        { name: "Women Cotton Scarf", price: "৳ 380", image: "images/scarf.avif", description: "Lightweight cotton scarf for everyday wear.", longDescription: "Soft, breathable fabric with vibrant prints.", weight: "120g", origin: "Bangladesh", category: "Home" },

        // Basic essentials
        { name: "Refined White Sugar 2kg", price: "৳ 160", image: "images/suger.webp", description: "Pure refined white sugar for cooking and baking.", longDescription: "2kg pack of refined sugar. Store in a cool, dry place.", weight: "2kg", origin: "Bangladesh", category: "Grocery" },
        { name: "Table Salt 1kg", price: "৳ 40", image: "images/salt.webp", description: "Fine table salt for everyday use.", longDescription: "Iodized table salt for cooking and seasoning.", weight: "1kg", origin: "Bangladesh", category: "Grocery" },
        { name: "Fresh Milk 1L", price: "৳ 90", image: "images/milk.jpg", description: "Pure fresh milk, pasteurized.", longDescription: "1 litre pack of pasteurized milk. Keep refrigerated.", weight: "1L", origin: "Bangladesh", category: "Grocery" },
        { name: "Brown Bread Loaf", price: "৳ 55", image: "images/bread.webp", description: "Whole wheat brown bread loaf.", longDescription: "Freshly baked whole wheat bread, perfect for sandwiches.", weight: "400g", origin: "Bangladesh", category: "Snacks" },
        { name: "Eggs 12pcs", price: "৳ 150", image: "images/eggs.jpg", description: "Farm fresh eggs - pack of 12.", longDescription: "High-quality eggs from local farms. Keep refrigerated.", weight: "12pcs", origin: "Bangladesh", category: "Grocery" },
        { name: "Vegetable Oil 2L", price: "৳ 480", image: "images/oil.jpg", description: "Refined vegetable oil for cooking.", longDescription: "2 litre pack for household cooking and frying.", weight: "2L", origin: "Bangladesh", category: "Grocery" },
        { name: "Red Lentil (Masoor) 1kg", price: "৳ 220", image: "images/daal.webp", description: "High-quality red lentil for dal preparations.", longDescription: "Washed and packed red lentil; ideal for daily meals.", weight: "1kg", origin: "Bangladesh", category: "Grocery" },
        { name: "Onion 1kg", price: "৳ 60", image: "images/onion.webp", description: "Fresh onions per kilogram.", longDescription: "Firm and fresh onions for cooking.", weight: "1kg", origin: "Bangladesh", category: "Grocery" },
        { name: "Potato 1kg", price: "৳ 65", image: "images/potato.jpg", description: "Quality potatoes per kilogram.", longDescription: "Great for curries, frying and boiling.", weight: "1kg", origin: "Bangladesh", category: "Grocery" },
        { name: "Frozen Chicken 1kg", price: "৳ 300", image: "images/chicken.webp", description: "Frozen whole chicken pieces 1kg.", longDescription: "Freshly processed frozen chicken, suitable for cooking.", weight: "1kg", origin: "Bangladesh", category: "Grocery" }
    ];

    // Helper: find best matching product from PRODUCTS using multiple heuristics
    function findBestProductMatch(title, priceText, imageSrc) {
        if (!title && !priceText && !imageSrc) return null;

        function normalize(str) {
            return (str || '').toString().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        }

        const nTitle = normalize(title);
        const priceNum = parseInt((priceText || '').replace(/[^\d]/g, ''), 10) || null;
        const imgName = imageSrc ? imageSrc.split('/').pop().toLowerCase() : '';

        let best = null;
        let bestScore = 0;

        PRODUCTS.forEach((p) => {
            let score = 0;
            const pName = normalize(p.name);
            const pPrice = parseInt((p.price || '').toString().replace(/[^\d]/g, ''), 10) || null;
            const pImg = (p.image || '').split('/').pop().toLowerCase();

            if (!pName) return; // skip

            // exact match
            if (pName === nTitle && nTitle) score += 100;

            // partial contains
            if (nTitle && pName.includes(nTitle)) score += 60;
            if (nTitle && nTitle.includes(pName)) score += 60;

            // price match
            if (priceNum && pPrice && priceNum === pPrice) score += 30;

            // image filename match
            if (imgName && pImg && imgName === pImg) score += 40;
            if (imgName && pImg && (pImg.includes(imgName) || imgName.includes(pImg))) score += 20;

            // small boost for shared words
            const titleWords = nTitle.split(' ');
            let shared = 0;
            titleWords.forEach(w => { if (w && pName.includes(w)) shared++; });
            score += Math.min(shared * 5, 20);

            if (score > bestScore) {
                bestScore = score;
                best = p;
            }
        });

        // require a minimal confidence
        return bestScore >= 30 ? best : null;
    }

    // Fallback: ensure logo click always navigates to home (covers cases where anchor is blocked)
    document.querySelectorAll('.logo').forEach((el) => {
        el.addEventListener('click', (e) => {
            // if it's an anchor with href that works, this will simply execute as well
            // ensure navigation to index.html
            try {
                window.location.href = 'index.html';
            } catch (err) {
                // ignore
            }
        });
    });

    // ==================== ADD TO CART ====================
    const addToCartButtons = document.querySelectorAll(".btn-add-cart");

    addToCartButtons.forEach((btn) => {
        btn.addEventListener("click", (event) => {
            event.preventDefault();

            const card = btn.closest(".card") || btn.closest(".product-layout");
            if (!card) return;

            const titleEl = card.querySelector(".card-title");
            const badgeEl = card.querySelector(".badge");
            const priceEl = card.querySelector(".price");

            const title = titleEl ? titleEl.textContent.trim() : "Unknown item";
            const category = badgeEl ? badgeEl.textContent.trim() : "Other";
            const priceText = priceEl ? priceEl.textContent.trim() : "৳ 0";

            const price = parseInt(priceText.replace(/[^\d]/g, ""), 10) || 0;

            let cart = getCart();
            const existing = cart.find((item) => item.title === title);

            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({
                    title,
                    category,
                    price,
                    quantity: 1,
                });
            }

            saveCart(cart);
        });
    });

    // ==================== CART PAGE RENDER ====================
    function renderCartPage() {
        const cartBody = document.getElementById("cart-body");
        if (!cartBody) return; // not on cart page

        const cart = getCart();
        cartBody.innerHTML = "";
        let subtotal = 0;

        if (cart.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 6;
            cell.textContent =
                "Your cart is empty. Go to the shop and add some products.";
            row.appendChild(cell);
            cartBody.appendChild(row);
        } else {
            cart.forEach((item, index) => {
                const row = document.createElement("tr");

                const nameTd = document.createElement("td");
                nameTd.textContent = item.title;

                const catTd = document.createElement("td");
                catTd.textContent = item.category;

                const priceTd = document.createElement("td");
                priceTd.textContent = item.price;

                const qtyTd = document.createElement("td");
                qtyTd.textContent = item.quantity;

                const rowSubtotal = item.price * item.quantity;
                subtotal += rowSubtotal;

                const subTd = document.createElement("td");
                subTd.textContent = rowSubtotal;

                const actionTd = document.createElement("td");
                const removeBtn = document.createElement("button");
                removeBtn.textContent = "Remove";
                removeBtn.className = "btn-small cart-remove";
                removeBtn.dataset.index = String(index);
                actionTd.appendChild(removeBtn);

                row.appendChild(nameTd);
                row.appendChild(catTd);
                row.appendChild(priceTd);
                row.appendChild(qtyTd);
                row.appendChild(subTd);
                row.appendChild(actionTd);

                cartBody.appendChild(row);
            });
        }

        const subtotalEl = document.getElementById("cart-subtotal");
        const deliveryEl = document.getElementById("cart-delivery");
        const totalEl = document.getElementById("cart-total");

        const delivery = subtotal > 0 ? 60 : 0;

        if (subtotalEl) subtotalEl.textContent = "৳ " + subtotal;
        if (deliveryEl) deliveryEl.textContent = "৳ " + delivery;
        if (totalEl) totalEl.textContent = "৳ " + (subtotal + delivery);

        // Remove buttons
        const removeButtons = document.querySelectorAll(".cart-remove");
        removeButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const index = parseInt(btn.dataset.index || "-1", 10);
                if (isNaN(index) || index < 0) return;

                const cart = getCart();
                cart.splice(index, 1);
                saveCart(cart);
                renderCartPage();
            });
        });

        updateCartCount();
    }

    renderCartPage();

    // ==================== CHECKOUT (REQUIRES LOGIN + SAVES ORDER) ====================
    const checkoutBtn = document.querySelector(".cart-checkout-btn");

    function saveOrderForUser(user, total) {
        const users = getUsers();
        let storedUser = users.find((u) => u.email === user.id);

        const order = {
            id: Math.floor(Math.random() * 900000 + 100000),
            total,
            date: new Date().toLocaleString(),
        };

        if (storedUser) {
            storedUser.orders = storedUser.orders || [];
            storedUser.orders.push(order);
        } else {
            // for built-in Salman account, store a record in users too
            storedUser = {
                name: user.name || "Salman",
                email: user.id,
                password: "", // fixed/builtin
                orders: [order],
            };
            users.push(storedUser);
        }

        saveUsers(users);

        // update loggedInUser object as well
        const updatedUser = {
            id: storedUser.email,
            name: storedUser.name,
            orders: storedUser.orders,
        };
        localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            const cart = getCart();
            if (cart.length === 0) {
                alert("Your cart is empty. Please add some products before checkout.");
                return;
            }

            const user = getCurrentUser();
            if (!user) {
                localStorage.setItem("redirectAfterLogin", "cart.html");
                alert("You need to log in before placing your order.");
                window.location.href = "login.html";
                return;
            }

            const subtotal = cart.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );
            const delivery = subtotal > 0 ? 60 : 0;
            const total = subtotal + delivery;

            saveOrderForUser(user, total);

            alert(
                "Order placed successfully!\n\n" +
                    "Customer: " +
                    (user.name || user.id) +
                    "\nTotal: ৳ " +
                    total
            );

            localStorage.removeItem("cartItems");
            localStorage.removeItem("cartCount");
            renderCartPage();
            updateCartCount();
        });
    }

    // ==================== LOGIN FORM ====================
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        const idInput = document.getElementById("login-identifier");
        const pwInput = document.getElementById("login-password");
        const errorEl = document.getElementById("login-error");

        // Password inline toggle handler (button inside the input)
        (function () {
            const toggleBtn = document.getElementById('login-toggle-password');
            if (!toggleBtn || !pwInput) return;

            function applyState(show) {
                try {
                    pwInput.type = show ? 'text' : 'password';
                    toggleBtn.setAttribute('aria-pressed', show ? 'true' : 'false');
                    // change icon (simple): eye for visible, closed-eye for hidden
                    toggleBtn.textContent = show ? '🙈' : '👁';
                } catch (err) {
                    // ignore
                }
            }

            // initialize
            applyState(false);

            toggleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const isShown = pwInput.type === 'text';
                applyState(!isShown);
            });
        })();

        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const identifier = idInput.value.trim();
            const password = pwInput.value;

            const defaultIds = ["salman@gmail.com", "01970171854"];
            const defaultPassword = "1234";

            let users = getUsers();
            let userObj = null;

            // 1) Fixed Salman account
            if (defaultIds.includes(identifier) && password === defaultPassword) {
                const stored = users.find((u) => u.email === identifier);
                userObj = {
                    id: identifier,
                    name: "Salman",
                    orders: stored && stored.orders ? stored.orders : [],
                };
            } else {
                // 2) Users created from signup
                const found = users.find(
                    (u) => u.email === identifier && u.password === password
                );
                if (found) {
                    userObj = {
                        id: found.email,
                        name: found.name,
                        orders: found.orders || [],
                    };
                }
            }

            if (userObj) {
                setCurrentUser(userObj);
                if (errorEl) errorEl.style.display = "none";
                alert("Login successful!");

                const redirect =
                    localStorage.getItem("redirectAfterLogin") || "index.html";
                localStorage.removeItem("redirectAfterLogin");
                // REDIRECT AFTER LOGIN
                window.location.href = redirect;
            } else {
                if (errorEl) errorEl.style.display = "block";
            }
        });
    }

    // ==================== SIGNUP FORM ====================
    const signupForm = document.getElementById("signup-form");
    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("signup-name").value.trim();
            const email = document.getElementById("signup-email").value.trim();
            const password = document
                .getElementById("signup-password")
                .value.trim();
            const error = document.getElementById("signup-error");

            let users = getUsers();

            if (users.some((u) => u.email === email)) {
                if (error) error.style.display = "block";
                return;
            }

            users.push({ name, email, password, orders: [] });
            saveUsers(users);

            alert("Account created successfully. Please sign in.");
            window.location.href = "login.html";
        });
    }

    // ==================== FORGOT PASSWORD FORM ====================
    const forgotForm = document.getElementById("forgot-form");
    if (forgotForm) {
        const msg = document.getElementById("forgot-msg");
        forgotForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (msg) msg.style.display = "block";
        });
    }

    // ==================== PROFILE PAGE ====================
    function loadProfilePage() {
        const infoBox = document.getElementById("profile-info");
        if (!infoBox) return;

        const user = getCurrentUser();
        if (!user) {
            window.location.href = "login.html";
            return;
        }

        // Clear existing
        infoBox.innerHTML = "";

        // Profile header: avatar, name, actions
        const header = document.createElement('div');
        header.className = 'profile-header';

        const avatar = document.createElement('div');
        avatar.className = 'profile-avatar';
        avatar.textContent = (user.name || user.id || '').split(' ').map(s => s[0] || '').slice(0,2).join('').toUpperCase();

        const info = document.createElement('div');
        info.className = 'profile-info-main';
        const nameEl = document.createElement('h2');
        nameEl.textContent = user.name || 'User';
        const emailEl = document.createElement('div');
        emailEl.className = 'profile-email';
        emailEl.textContent = user.id || '';

        info.appendChild(nameEl);
        info.appendChild(emailEl);

        const actions = document.createElement('div');
        actions.className = 'profile-actions';

        const editBtn = document.createElement('button');
        editBtn.className = 'btn-outline';
        editBtn.textContent = 'Edit Profile';

        const logoutBtn = document.createElement('button');
        logoutBtn.className = 'btn-fill';
        logoutBtn.textContent = 'Logout';

        actions.appendChild(editBtn);
        actions.appendChild(logoutBtn);

        header.appendChild(avatar);
        header.appendChild(info);
        header.appendChild(actions);

        infoBox.appendChild(header);

        // Editable form (hidden by default)
        const form = document.createElement('form');
        form.className = 'profile-edit-form';
        form.style.display = 'none';

        const fName = document.createElement('div');
        fName.className = 'form-group';
        fName.innerHTML = `<label>Name</label><input type="text" id="profile-name" value="${user.name || ''}">`;

        const fEmail = document.createElement('div');
        fEmail.className = 'form-group';
        fEmail.innerHTML = `<label>Email</label><input type="text" id="profile-email" value="${user.id || ''}" readonly>`;

        const saveRow = document.createElement('div');
        saveRow.style.marginTop = '12px';
        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'btn-fill';
        saveBtn.textContent = 'Save';
        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'btn-outline';
        cancelBtn.textContent = 'Cancel';
        saveRow.appendChild(saveBtn);
        saveRow.appendChild(cancelBtn);

        form.appendChild(fName);
        form.appendChild(fEmail);
        form.appendChild(saveRow);

        infoBox.appendChild(form);

        // Order history rendering (same as before)
        const tbody = document.getElementById("order-history-body");
        if (!tbody) return;

        const users = getUsers();
        const stored = users.find((u) => u.email === user.id);
        const orders = stored && stored.orders ? stored.orders : user.orders || [];

        tbody.innerHTML = "";

        if (!orders.length) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 3;
            cell.textContent = "No orders yet.";
            row.appendChild(cell);
            tbody.appendChild(row);
        } else {
            orders.forEach((o) => {
                const row = document.createElement("tr");

                const idTd = document.createElement("td");
                idTd.textContent = "#" + o.id;

                const totalTd = document.createElement("td");
                totalTd.textContent = "৳ " + o.total;

                const dateTd = document.createElement("td");
                dateTd.textContent = o.date;

                row.appendChild(idTd);
                row.appendChild(totalTd);
                row.appendChild(dateTd);
                tbody.appendChild(row);
            });
        }

        // Handlers: edit, save, cancel, logout
        editBtn.addEventListener('click', () => {
            form.style.display = '';
            header.style.display = 'none';
        });

        cancelBtn.addEventListener('click', () => {
            form.style.display = 'none';
            header.style.display = '';
        });

        saveBtn.addEventListener('click', () => {
            const newName = document.getElementById('profile-name').value.trim();
            // update users list if exists
            let usersList = getUsers();
            const idx = usersList.findIndex(u => u.email === user.id);
            if (idx !== -1) {
                usersList[idx].name = newName;
                saveUsers(usersList);
            }

            // update loggedInUser
            const updatedUser = Object.assign({}, user, { name: newName });
            localStorage.setItem('loggedInUser', JSON.stringify(updatedUser));

            // reflect in UI
            nameEl.textContent = newName || 'User';
            avatar.textContent = (newName || '').split(' ').map(s => s[0] || '').slice(0,2).join('').toUpperCase();

            form.style.display = 'none';
            header.style.display = '';
            updateAuthButton();
            alert('Profile updated.');
        });

        logoutBtn.addEventListener('click', () => {
            if (confirm('Do you want to log out?')) {
                setCurrentUser(null);
                alert('You have been logged out.');
                window.location.href = 'index.html';
            }
        });
    }

    loadProfilePage();

    // ==================== HOME PAGE SEARCH DROPDOWN ====================
    const homeSearchInput = document.getElementById("home-search-input");
    const homeSearchBtn = document.getElementById("home-search-btn");
    const homeSearchResults = document.getElementById("home-search-results");

    if (homeSearchInput && homeSearchResults) {
        // Simple product list for home search
           const homeProducts = PRODUCTS;


        function renderHomeResults(query) {
            const q = query.trim().toLowerCase();
            homeSearchResults.innerHTML = "";

            if (!q) {
                homeSearchResults.style.display = "none";
                return;
            }

            const matches = homeProducts.filter((p) =>
                p.name.toLowerCase().includes(q)
            );

            if (!matches.length) {
                homeSearchResults.style.display = "none";
                return;
            }

            matches.forEach((p) => {
                const item = document.createElement("a");
                item.className = "home-search-item";
                // prevent default navigation to shop and instead store selected product
                item.href = p.url || "#";
                item.innerHTML = `
                    <img src="${p.image}" alt="${p.name}">
                    <div class="home-search-text">
                        <div class="home-search-title">${p.name}</div>
                        <div class="home-search-price">${p.price}</div>
                    </div>
                `;

                item.addEventListener("click", (e) => {
                    // store the clicked product and navigate to product page
                    e.preventDefault();
                    try {
                        localStorage.setItem("selectedProduct", JSON.stringify(p));
                    } catch (err) {
                        console.warn("Could not store selectedProduct", err);
                    }
                    window.location.href = "product.html";
                });

                homeSearchResults.appendChild(item);
            });

            homeSearchResults.style.display = "block";
        }

        homeSearchInput.addEventListener("input", () => {
            renderHomeResults(homeSearchInput.value);
        });

        if (homeSearchBtn) {
            homeSearchBtn.addEventListener("click", () => {
                renderHomeResults(homeSearchInput.value);
            });
        }

        // hide dropdown when clicking outside
        document.addEventListener("click", (e) => {
            if (
                !homeSearchResults.contains(e.target) &&
                !homeSearchInput.contains(e.target) &&
                !(homeSearchBtn && homeSearchBtn.contains(e.target))
            ) {
                homeSearchResults.style.display = "none";
            }
        });
    }

    // ==================== FILTER + SEARCH ON SHOP PAGE ====================
    const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
    const cards = document.querySelectorAll(".card-grid .card");
    const searchInput = document.getElementById("search-input");

    function applyFilters() {
        const activeBtn = document.querySelector(".filter-btn.active");
        const filterValue = activeBtn ? activeBtn.dataset.filter : "all";
        const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

        // Re-query cards in case the DOM changed
        const visibleCards = document.querySelectorAll(".card-grid .card");

        visibleCards.forEach((card) => {
            const badgeEl = card.querySelector(".badge");
            let badgeText = (badgeEl?.textContent || "").toLowerCase().trim();
            const titleText = (card.querySelector(".card-title")?.textContent || "").toLowerCase();

            // If badge is empty or doesn't clearly match, try to infer category from PRODUCTS via title/price/image
            if (!badgeText) {
                const priceText = card.querySelector('.price')?.textContent || '';
                const imgSrc = card.querySelector('img.card-img')?.src || '';
                const inferred = findBestProductMatch(titleText, priceText, imgSrc);
                if (inferred && inferred.category) {
                    badgeText = (inferred.category || '').toString().toLowerCase();
                }
            }

            const matchesCategory =
                filterValue === "all" || (badgeText && badgeText.includes(filterValue));
            const matchesSearch = titleText.includes(query);

            card.style.display = matchesCategory && matchesSearch ? "" : "none";
        });
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            applyFilters();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", applyFilters);
    }

    const defaultFilter = document.querySelector('.filter-btn[data-filter="all"]');
    if (defaultFilter && !defaultFilter.classList.contains("active")) {
        defaultFilter.classList.add("active");
        applyFilters();
    }

    // Attach handlers to "View details" buttons on shop page
    function attachProductCardHandlers() {
        const viewBtns = document.querySelectorAll('.product-card .btn-outline');
        viewBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = btn.closest('.product-card');
                if (!card) return;

                const title = card.querySelector('.card-title')?.textContent.trim() || '';
                const price = card.querySelector('.price')?.textContent.trim() || '';
                const imageEl = card.querySelector('img.card-img');
                const image = imageEl ? imageEl.src : '';
                const category = card.querySelector('.badge')?.textContent.trim() || '';
                const description = card.querySelector('.card-text')?.textContent.trim() || '';

                const prod = {
                    name: title,
                    price,
                    image,
                    category,
                    description,
                };

                // Try to enrich with canonical metadata from PRODUCTS using fuzzy matching
                try {
                    const match = findBestProductMatch(title, price, image);
                    const merged = match ? Object.assign({}, match, prod) : prod;
                    merged.name = title || merged.name;
                    localStorage.setItem('selectedProduct', JSON.stringify(merged));
                } catch (err) {
                    console.warn('Could not store selectedProduct', err);
                }

                window.location.href = 'product.html';
            });
        });
    }

    attachProductCardHandlers();

    // ==================== PRODUCT PAGE LOADER ====================
    function loadProductPage() {
        const container = document.querySelector('.product-layout');
        if (!container) return; // not on product page

        const stored = localStorage.getItem('selectedProduct');
        if (!stored) return; // no selected product

        let p = null;
        try {
            p = JSON.parse(stored);
        } catch (err) {
            console.warn('Invalid selectedProduct', err);
            return;
        }

        // Populate title, price, badge and description when available
        const card = container.querySelector('.card');
        if (card) {
            const titleEl = card.querySelector('.card-title');
            const priceEl = card.querySelector('.price');
            const badgeEl = card.querySelector('.badge');
            const descEl = card.querySelector('.card-text');

            if (titleEl && p.name) titleEl.textContent = p.name;
            if (priceEl && p.price) priceEl.textContent = p.price;
            if (badgeEl && p.category) badgeEl.textContent = p.category;
            if (descEl && p.description) descEl.textContent = p.description;

            // add/update product image inside the card
            if (p.image) {
                let img = card.querySelector('img');
                if (!img) {
                    img = document.createElement('img');
                    card.insertBefore(img, card.firstChild);
                }
                img.src = p.image;
                img.alt = p.name || '';
            }
        }

        // update product-info section
        const infoTitle = container.querySelector('.product-info h1');
        if (infoTitle && p.name) infoTitle.textContent = p.name;

        const infoDesc = container.querySelector('.product-info .product-description');
        if (infoDesc && (p.longDescription || p.description)) {
            infoDesc.textContent = p.longDescription || p.description;
        }

        // fill structured metadata fields (weight, origin, category)
        const weightEl = document.getElementById('prod-weight');
        const originEl = document.getElementById('prod-origin');
        const categoryEl = document.getElementById('prod-category');

        if (weightEl) weightEl.textContent = p.weight || '-';
        if (originEl) originEl.textContent = p.origin || '-';
        if (categoryEl) categoryEl.textContent = p.category || '-';

        // render suggested products below the product details
        try {
            renderSuggestedProducts(p);
        } catch (err) {
            // ignore
        }

        // make sure add-to-cart on product page can find the product details
        // we keep selectedProduct temporarily available for debugging but remove it
        localStorage.removeItem('selectedProduct');
    }

    loadProductPage();
    
    // Render suggested products on the product page
    function renderSuggestedProducts(selectedProduct) {
        const container = document.getElementById('suggestions');
        if (!container) return;

        container.innerHTML = '';

        // pick candidates excluding the current product
        const candidates = PRODUCTS.filter(p => p.name !== (selectedProduct.name || selectedProduct));

        // simple shuffle
        for (let i = candidates.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
        }

        const picks = candidates.slice(0, 3);

        picks.forEach((p) => {
            const card = document.createElement('article');
            card.className = 'card suggestion-card';
            card.innerHTML = `
                <img src="${p.image}" alt="${p.name}">
                <div class="card-body">
                    <div class="card-title">${p.name}</div>
                    <div class="price">${p.price}</div>
                    <div class="card-actions">
                        <a href="#" class="btn-outline view-similar">View details</a>
                        <a href="#" class="btn-fill btn-add-cart">Add to cart</a>
                    </div>
                </div>
            `;

            // view details handler
            const viewBtn = card.querySelector('.view-similar');
            if (viewBtn) {
                viewBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    try {
                        localStorage.setItem('selectedProduct', JSON.stringify(p));
                    } catch (err) {}
                    window.location.href = 'product.html';
                });
            }

            container.appendChild(card);
        });
    }
});
