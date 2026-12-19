const API = {
    WHATSAPP_NUM: "201041349663",
    GOOGLE_SHEET_URL: "https://script.google.com/macros/s/AKfycbxDGCUYlIeIFROBJLV9un3DcAj7jI6FEB_9wFBb4U_fF-Nni9zBIjUtyAC85a5fCcHd/exec",

    // العملة والإجمالي (بيتقرأوا من إعدادات اللوحة، والافتراضي ج.م)
    currency() {
        try {
            const st = JSON.parse(localStorage.getItem('fk_settings_v1') || 'null');
            if (st && st.currency) return st.currency;
        } catch (e) {}
        return 'ج.م';
    },
    cartTotal(items) {
        return (items || []).reduce((sum, it) => sum + (Number(it.price) || 0) * (Number(it.qty) || 1), 0);
    },
    money(n) {
        const v = Number(n) || 0;
        return v ? v.toLocaleString('en-US') + ' ' + this.currency() : '';
    },

    // دالة لإرسال البيانات فقط لجوجل شيت
    async submitToSheet(customerName, customerPhone, customerEmail) {
        const items = JSON.parse(localStorage.getItem('fekra_cart')) || [];
        if (items.length === 0) return false;

        const orderData = {
            customer: customerName,
            // البريد يُضاف داخل خانة الهاتف (نفس أسلوب الرقم الإضافي) لأن السكربت لم يتم التأكد من استقباله حقل جديد
            phone: customerEmail ? customerPhone + " | البريد: " + customerEmail : customerPhone,
            items: items,
            total: this.cartTotal(items),
            currency: this.currency(),
            date: new Date().toLocaleString('ar-EG'),
            type: "طلب موقع (بدون واتساب)"
        };

        try {
            await fetch(this.GOOGLE_SHEET_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: JSON.stringify(orderData)
            });
            return true;
        } catch (e) {
            console.error("خطأ في جوجل شيت", e);
            return false;
        }
    },

    // إرسال الطلب وقراءة رد السكربت (بيرجع رقم الطلب)
    async submitOrder(customerName, customerPhone, customerEmail) {
        const items = JSON.parse(localStorage.getItem('fekra_cart')) || [];
        if (items.length === 0) return { status: 'fail', error: 'empty_cart' };

        const ref = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        const orderData = {
            ref: ref,
            customer: customerName,
            phone: customerEmail ? customerPhone + " | البريد: " + customerEmail : customerPhone,
            items: items,
            total: this.cartTotal(items),
            currency: this.currency(),
            date: new Date().toLocaleString('ar-EG'),
            type: "طلب موقع (بدون واتساب)"
        };

        try {
            const res = await fetch(this.GOOGLE_SHEET_URL, {
                method: 'POST',
                mode: 'cors',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(orderData)
            });
            const txt = await res.text();
            let data = null;
            try { data = JSON.parse(txt); } catch (e) {}
            if (data && data.ok === true && data.order) return { status: 'ok', order: String(data.order) };
            if (data && data.ok === false) return { status: 'fail', error: data.error || 'server' };
            // رد قديم (زي "Success") يعني الطلب اتسجل بس من غير رقم
            if (txt && txt.trim()) return { status: 'unknown' };
        } catch (e) {
            console.error("خطأ في جوجل شيت", e);
        }
        // الرد مش مقروء أو غير متوقع: بنسأل السكربت تاني بنفس المرجع
        return await this.checkOrderStatus(ref);
    },

    // سؤال السكربت عن رقم الطلب بالمرجع (JSONP)
    checkOrderStatus(ref) {
        return new Promise(function (resolve) {
            var done = false;
            var name = 'fkOrdCb_' + Math.random().toString(36).slice(2, 9);
            var s = document.createElement('script');
            function finish(res) {
                if (done) return;
                done = true;
                try { delete window[name]; } catch (e) { window[name] = undefined; }
                if (s.parentNode) s.parentNode.removeChild(s);
                resolve(res);
            }
            window[name] = function (data) {
                if (data && data.ok === true && data.order) finish({ status: 'ok', order: String(data.order) });
                else finish({ status: 'unknown' });
            };
            s.onerror = function () { finish({ status: 'unknown' }); };
            s.src = API.GOOGLE_SHEET_URL + '?fkstatus=' + encodeURIComponent(ref) + '&callback=' + name + '&_=' + Date.now();
            document.head.appendChild(s);
            setTimeout(function () { finish({ status: 'unknown' }); }, 8000);
        });
    },

    // دالة لإرسال البيانات + فتح الواتساب
    async sendOrderWhatsApp(customerName, customerPhone, customerEmail) {
        const items = JSON.parse(localStorage.getItem('fekra_cart')) || [];
        
        // إرسال لجوجل شيت أولاً للتوثيق
        this.submitToSheet(customerName, customerPhone, customerEmail);

        // تجهيز رسالة الواتساب
        let msg = `*طلب جديد من الموقع*\n👤 العميل: ${customerName}\n📞 الهاتف: ${customerPhone}\n${customerEmail ? '📧 البريد: ' + customerEmail + '\n' : ''}\n`;
        items.forEach((item, i) => {
            const lineTotal = (Number(item.price) > 0) ? this.money(Number(item.price) * (Number(item.qty) || 1)) : '';
            msg += `${i+1}. *${item.name}*\n📏 المقاس: ${item.size} | النوع: ${item.option}\n🔢 الكمية: ${item.qty || 1}${lineTotal ? '\n💰 السعر: ' + lineTotal : ''}${item.notes ? '\n📝 ملاحظات: ' + item.notes : ''}\n\n`;
        });
        const total = this.cartTotal(items);
        const unpriced = items.filter(it => !(Number(it.price) > 0)).length;
        if (total > 0) msg += `*الإجمالي: ${this.money(total)}*${unpriced ? ' (بدون ' + unpriced + ' منتج سعره عند الطلب)' : ''}\n\n`;

        window.location.href = `https://api.whatsapp.com/send?phone=${this.WHATSAPP_NUM}&text=${encodeURIComponent(msg)}`;
        localStorage.removeItem('fekra_cart');
    }
};
