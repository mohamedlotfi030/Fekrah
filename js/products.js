// المنتجات الافتراضية (نسخة احتياطية ثابتة). الموقع يقرأ المنتجات من Google Sheet عن طريق js/store.js،
// ولو الشيت مش متاح أو فاضي بيرجع لهذه القائمة تلقائياً فالموقع عمره ما يبقى فاضي.
const Products = {
    'tshirt': {
        id: "tshirt",
        name: "تيشيرت قطن فاخر",
        name_en: "Premium Cotton T-Shirt",
        images: [
            "assets/images/tshirt-main.png", "assets/images/tshirt-1.png", "assets/images/tshirt-2.png",
            "assets/images/tshirt-3.png", "assets/images/tshirt-4.png", "assets/images/tshirt-5.png",
            "assets/images/tshirt-6.png", "assets/images/tshirt-7.png", "assets/images/tshirt-8.png",
            "assets/images/tshirt-9.png", "assets/images/tshirt-10.png"
        ],
        options: {
            sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
            types: ["طباعة DTF", "تطريز كمبيوتر", "فينيل حراري"],
            sizes_en: ["S", "M", "L", "XL", "XXL", "3XL"],
            types_en: ["DTF Printing", "Computer Embroidery", "Heat Transfer Vinyl"]
        }
    },
    'rollup': {
        id: "rollup",
        name: "رول أب ستاند",
        name_en: "Roll-up Stand",
        images: [
            "assets/images/rollup-1.png", "assets/images/rollup-2.jpg", 
            "assets/images/rollup-3.jpg", "assets/images/rollup-4.jpg"
        ],
        options: {
            sizes: ["60×160 سم", "80×200 سم", "100×200 سم", "120×200 سم", "150×200 سم"],
            types: ["مستورد ثقيل", "محلي اقتصادي", "فاخر مجهز"],
            sizes_en: ["60×160 cm", "80×200 cm", "100×200 cm", "120×200 cm", "150×200 cm"],
            types_en: ["Heavy Imported", "Economical Local", "Premium Equipped"]
        }
    },
    'xbanner': {
        id: "xbanner",
        name: "إكس بانر ستاند",
        name_en: "X-Banner Stand",
        images: ["assets/images/x-banner-1.jpg", "assets/images/x-banner-2.jpg", "assets/images/x-banner-3.jpg", "assets/images/x-banner-4.jpg"],
        options: { sizes: ["60×160 سم", "80×180 سم"], types: ["هيكل كربون", "هيكل حديد"],
                   sizes_en: ["60×160 cm", "80×180 cm"], types_en: ["Carbon Frame", "Iron Frame"] }
    },
    'bcard': {
        id: "bcard",
        name: "كروت شخصية",
        name_en: "Business Cards",
        images: ["assets/images/business-card-1.png", "assets/images/business-card-3.png"],
        options: { sizes: ["9×5 سم"], types: ["سلوفان مط", "سلوفان لامع", "يو في بارز"],
                   sizes_en: ["9×5 cm"], types_en: ["Matte Cellophane", "Glossy Cellophane", "Raised Spot UV"] }
    },
    'mug': {
        id: "mug",
        name: "المج الحراري",
        name_en: "Thermal Mug",
        images: ["assets/images/mug-main.jpg", "assets/images/mug-1.jpg", "assets/images/mug-2.jpg"],
        options: { sizes: ["قياسي"], types: ["سيراميك أبيض", "سحري"],
                   sizes_en: ["Standard"], types_en: ["White Ceramic", "Magic"] }
    },
    'bloknote': {
        id: "bloknote",
        name: "بلوك نوت (مفكرة)",
        name_en: "Notepad",
        images: ["assets/images/bloknote.jpg", "assets/images/bloknote-2.jpg", "assets/images/bloknote-3.jpg"],
        options: { sizes: ["A5", "A6"], types: ["سلك حلزوني", "لصق حراري"],
                   sizes_en: ["A5", "A6"], types_en: ["Spiral Wire", "Thermal Glue"] }
    },
    'popupcounter': {
        id: "popupcounter",
        name: "بوب أب كاونتر",
        name_en: "Pop-up Counter",
        images: ["assets/images/pop-up-counter.png", "assets/images/pop-up-counter-2.png", "assets/images/pop-up-counter-3.jpg", "assets/images/pop-up-counter-4.jpg"],
        options: { sizes: ["قياسي"], types: ["بي في سي مع طباعة", "بي في سي بدون طباعة"],
                   sizes_en: ["Standard"], types_en: ["PVC with Printing", "PVC without Printing"] }
    }
};
