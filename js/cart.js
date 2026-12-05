const Cart = {
    items: [],

    init() {
        this.items = JSON.parse(localStorage.getItem('fekra_cart')) || [];
        // بعض الصفحات (زي صفحة إتمام الطلب) مفيهاش ui.js، فبنتأكد الأول
        if (typeof UI !== 'undefined') UI.updateCart();
    },

    add(productId) {
        const product = Products[productId];
        const item = {
            id: productId,
            name: product.name,
            image: product.images[0],
            size: document.getElementById("pSize")?.value || "قياسي",
            option: document.getElementById("pOpt")?.value || "عادي",
            qty: Math.max(1, Math.min(100000, parseInt(document.getElementById("pQty")?.value, 10) || 1)),
            notes: (document.getElementById("pNotes")?.value || "").trim().slice(0, 500),
            price: Number(product.price) > 0 ? Number(product.price) : 0
        };
        this.items.push(item);
        this.save();
        UI.updateCart();
        UI.toggleCart(true);
    },

    remove(index) {
        this.items.splice(index, 1);
        this.save();
        UI.updateCart();
    },

    // العملة (بتتقرأ من إعدادات اللوحة، والافتراضي ج.م)
    currency() {
        try {
            var st = JSON.parse(localStorage.getItem('fk_settings_v1') || 'null');
            if (st && st.currency) return st.currency;
        } catch (e) {}
        return 'ج.م';
    },

    money(n) {
        var v = Number(n) || 0;
        if (!v) return '';
        return v.toLocaleString('en-US') + ' ' + this.currency();
    },

    total() {
        return this.items.reduce((sum, it) => sum + (Number(it.price) || 0) * (Number(it.qty) || 1), 0);
    },

    unpricedCount() {
        return this.items.filter(it => !(Number(it.price) > 0)).length;
    },

    save() {
        localStorage.setItem('fekra_cart', JSON.stringify(this.items));
    },

    reload() {
        this.items = JSON.parse(localStorage.getItem('fekra_cart')) || [];
    },

    clear() {
        this.items = [];
        this.save();
        UI.updateCart();
    }
};
