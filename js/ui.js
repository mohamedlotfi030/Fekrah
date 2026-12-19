const UI = {
    toggleCart(show) {
        const drawer = document.getElementById("cartDrawer");
        const overlay = document.getElementById("cartOverlay");
        if (show) {
            drawer.classList.add("active");
            overlay.classList.add("active");
            this.renderCart();
        } else {
            drawer.classList.remove("active");
            overlay.classList.remove("active");
        }
    },

    // فتح السلة مؤقتًا عند إضافة منتج
    showCartTemporary() {
        this.toggleCart(true);
        setTimeout(() => {
            this.toggleCart(false);
        }, 3000); // تغلق بعد 3 ثواني
    },

    renderCart() {
        const container = document.getElementById("cartItemsList");
        if (!container) return;
        if (Cart.items.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#888; padding:40px 0;">السلة فارغة</p>';
            return;
        }
        const total = Cart.total();
        const unpriced = Cart.unpricedCount();
        const footer = (total > 0 || unpriced > 0) ? `
            <div style="border-top:1px solid #333; margin-top:6px; padding-top:12px; color:#fff;">
                ${total > 0 ? '<div style="display:flex; justify-content:space-between; font-weight:800; color:#d49b27;"><span>الإجمالي:</span><span>' + Cart.money(total) + '</span></div>' : ''}
                ${unpriced > 0 ? '<div style="color:#94a3b8; font-size:.8rem; margin-top:6px;">' + unpriced + ' منتج سعره عند الطلب، مش محسوب في الإجمالي.</div>' : ''}
            </div>` : '';
        container.innerHTML = Cart.items.map((item, i) => {
            const line = (Number(item.price) > 0) ? Cart.money(Number(item.price) * (Number(item.qty) || 1)) : 'السعر عند الطلب';
            return `
            <div style="display:flex; align-items:center; gap:12px; border-bottom:1px solid #222; padding:12px 0;">
                <img src="${(window.FKIMG ? FKIMG.best(item.image) : item.image)}" data-o="${item.image}" width="50" height="50" decoding="async" loading="lazy" style="background:#fff; border-radius:5px; object-fit:contain;" onerror="if(this.dataset.o&&!this.dataset.fb){this.dataset.fb='1';this.src=this.dataset.o}">
                <div style="flex:1; color:#fff;">
                    <div style="font-size:0.9rem;">${item.name}</div>
                    <small style="color:#00bcd4;"><span>${item.size}</span> - <span>${item.option}</span> - <span>الكمية:</span> ${item.qty || 1}</small>
                    <div style="font-size:.85rem; color:${(Number(item.price) > 0) ? '#d49b27' : '#94a3b8'}; margin-top:4px;">${line}</div>
                </div>
                <button onclick="Cart.remove(${i})" style="background:none; border:none; color:#ff4444; cursor:pointer; font-size:1.1rem;">✕</button>
            </div>`;
        }).join('') + footer;
    },

    updateCartBadge() {
        const badge = document.getElementById("cartBadge");
        if (!badge) return;
        const n = Cart.items.length;
        // الرجة بتحصل بس لما الرقم يزيد، مش مع تحميل الصفحة ولا مع الحذف
        const grew = this._fkBadgeCount !== undefined && n > this._fkBadgeCount;
        badge.innerText = n;
        badge.style.display = n > 0 ? "flex" : "none";
        if (grew) {
            badge.classList.remove("fk-pop");
            void badge.offsetWidth;
            badge.classList.add("fk-pop");
        }
        this._fkBadgeCount = n;
    },

    startProductSlideshow(productId) {
        const img = document.getElementById('mainPImg');
        const p = Products[productId];
        if (img && p && p.images.length > 1) {
            let idx = 0;
            return setInterval(() => {
                const cur = Products[productId];
                if (!cur || !cur.images.length) return;
                idx = (idx + 1) % cur.images.length;
                img.style.opacity = '0.3';
                setTimeout(() => {
                    var nextSrc = cur.images[idx];
                    img.dataset.o = nextSrc;
                    img.dataset.fb = '';
                    img.src = (window.FKIMG ? FKIMG.best(nextSrc) : nextSrc);
                    img.style.opacity = '1';
                }, 400);
            }, 3000);
        }
        return null;
    },

    updateCart() { this.renderCart(); this.updateCartBadge(); },

    // ✅ بوب أب عند اختيار الطلب عبر البريد
    showPhonePopup() {
        const popup = document.getElementById("phonePopup");
        if (popup) popup.style.display = "flex";
    },

    confirmPhone() {
        const phone = document.getElementById("extraPhone").value;
        if (!phone || phone.length < 10) {
            alert("من فضلك أدخل رقم صحيح للتواصل");
            return;
        }
        document.getElementById("phonePopup").style.display = "none";
        // أكمل عملية الطلب هنا
    }
};
