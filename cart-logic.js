// 1. Shipping Database (English)
const shippingData = {
    "Suez": [{ name: "Suez (All Areas)", price: 40 }],
     "Cairo": [
        { name: "Cairo (General)", price: 100 },
        { name: "Madinaty", price: 105 },
        { name: "Badr City", price: 105 }
    ],
    "Giza": [{ name: "Giza (All Areas)", price: 100 }],
    "Alexandria": [{ name: "Alexandria (All Areas)", price: 105 }],
    "Beheira": [
        { name: "Damanhour", price: 100 }, { name: "Kafr El Dawar", price: 100 },
        { name: "Kom Hamada", price: 105 }, { name: "Motobas", price: 105 },
        { name: "Hosh Eissa", price: 105 }, { name: "Edko / El Delengat", price: 105 },
        { name: "Abu El Matamir", price: 105 }, { name: "Etay El Baroud", price: 105 }
    ],
    "Sharkia": [
        { name: "Zagazig", price: 100 }, { name: "Deyerb Negm", price: 105 },
        { name: "Mashtool El Souq", price: 105 }, { name: "Abu Hammad", price: 105 },
        { name: "Abu Kabir", price: 105 }, { name: "Belbeis", price: 105 },
        { name: "El Husseiniya", price: 105 }, { name: "Faqous", price: 105 }
    ],
    "Tanta": [{ name: "Tanta City", price: 100 }],
    "Kafr El Sheikh": [
        { name: "Kafr El Sheikh City", price: 100 }, { name: "Bila", price: 105 },
        { name: "Sidi Salem", price: 105 }, { name: "Qutur", price: 105 },
        { name: "Qallin", price: 105 }, { name: "El Hamoul", price: 105 }
    ],
    "Menofia": [
        { name: "Shebin El Kom", price: 100 }, { name: "Ashmoun", price: 105 },
        { name: "El Bagour", price: 105 }, { name: "El Shohadaa", price: 105 },
        { name: "Berquet El Sabaa", price: 105 }, { name: "Tala", price: 105 }
    ],
    "Damietta": [
        { name: "New & Old Damietta", price: 100 }, { name: "Kafr El Batikh", price: 105 },
        { name: "Faraskour", price: 105 }, { name: "El Zarqa", price: 105 },
        { name: "Ezbet El Borg", price: 105 }
    ],
    "El Mahalla": [{ name: "Mahalla City", price: 100 }, { name: "Samannoud", price: 105 }],
    "Banha": [{ name: "Banha City", price: 100 }],
    "Dakahlia": [
        { name: "Mansoura City", price: 100 }, { name: "Sherbin", price: 105 },
        { name: "Belqas", price: 105 }, { name: "Aga", price: 105 },
        { name: "Nabroh", price: 105 }, { name: "Talkha", price: 105 },
        { name: "El Senbellawein", price: 105 }, { name: "Dekernes", price: 105 }
    ],
    "Ismailia": [
        { name: "Ismailia City", price: 100 }, { name: "El Tal El Kebir", price: 105 },
        { name: "El Qassasin", price: 105 }, { name: "Abu Suweir", price: 105 },
        { name: "El Mostaqbal (Saturdays)", price: 105 }
    ],
    "Canal Cities": [
        { name: "Port Said", price: 100 }, { name: "Port Fouad", price: 100 },
        { name: "Qantara West", price: 100 }
    ],
    "Hurghada": [
        { name: "Hurghada City", price: 160 }, { name: "Safaga", price: 170 },
        { name: "El Quseir", price: 170 }, { name: "Ras Ghareb", price: 170 },
        { name: "El Gouna (Tue & Fri)", price: 170 }
    ],
    "Sharm El Sheikh": [
        { name: "Sharm City", price: 160 }, { name: "El Tor", price: 170 },
        { name: "Ras Sedr", price: 170 }, { name: "Abu Zenima", price: 170 },
        { name: "Abu Rudeis", price: 170 }
    ],
    "Marsa Matrouh": [{ name: "Matrouh City", price: 160 }],
    "Fayoum": [
        { name: "Fayoum City", price: 100 }, { name: "Sinnuris", price: 105 },
        { name: "Tamia", price: 105 }, { name: "Ibshaway", price: 105 }, { name: "Itsa", price: 105 }
    ],
    "Beni Suef": [
        { name: "Beni Suef City", price: 100 }, { name: "El Wasti", price: 105 },
        { name: "Nasser", price: 105 }, { name: "Beba", price: 105 },
        { name: "Ihnasia", price: 105 }, { name: "Sumusta", price: 105 }, { name: "El Fashn", price: 105 }
    ],
    "Minya": [
        { name: "Minya City", price: 100 }, { name: "Maghagha", price: 105 },
        { name: "Beni Mazar", price: 105 }, { name: "Matay", price: 105 },
        { name: "Samalut", price: 105 }, { name: "Abu Qurqas", price: 105 },
        { name: "Mallawi", price: 105 }, { name: "Deyrut Mawas", price: 105 }
    ],
    "Asyut": [
        { name: "Asyut City", price: 100 }, { name: "Deyrut", price: 105 },
        { name: "El Qusiya", price: 105 }, { name: "Manfalut", price: 105 },
        { name: "Sedfa", price: 105 }, { name: "Abu Tig", price: 105 }
    ],
    "Sohag": [
        { name: "Sohag City", price: 115 }, { name: "Tama", price: 125 },
        { name: "El Balyana", price: 125 }, { name: "Girga", price: 125 },
        { name: "Akhmim", price: 125 }, { name: "Tahta", price: 125 }
    ],
    "Qena": [{ name: "Qena Governorate", price: 125 }],
    "Luxor": [{ name: "Luxor City", price: 145 }, { name: "Esna", price: 155 }, { name: "Armant", price: 155 }],
    "Aswan": [{ name: "Aswan Governorate", price: 156 }]
};

// --- Core Cart Functions ---
function displayCart() {
    const cart = JSON.parse(localStorage.getItem('mayaCart')) || [];
    const listContainer = document.getElementById('cartItemsList');
    
    if (!listContainer) return;
    if (cart.length === 0) {
        listContainer.innerHTML = '<p style="text-align:center;padding:20px;">الشنطة فاضية 🌸</p>';
        if(document.getElementById('finalOrderSection')) document.getElementById('finalOrderSection').style.display = 'none';
        return;
    }

    let html = '';
    cart.forEach((item, index) => {
        html += `
            <div style="display:flex; align-items:center; gap:10px; border-bottom:1px solid #eee; padding:10px;">
                <img src="${item.image}" style="width:50px; height:50px; object-fit:cover;">
                <div style="flex:1; font-size:13px;">
                    <b>${item.name}</b><br>
                    <small>${item.variant || ''} x ${item.quantity}</small>
                </div>
                <button onclick="removeItem(${index})" style="color:red; background:none; border:none;">✕</button>
            </div>`;
    });
    listContainer.innerHTML = html;
    initShipping(); // Fill Gov list
    calculateFinalTotal();
}

window.removeItem = function(index) {
    let cart = JSON.parse(localStorage.getItem('mayaCart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('mayaCart', JSON.stringify(cart));
    displayCart();
};

// --- Shipping Logic ---
function initShipping() {
    const govSelect = document.getElementById('gov-select');
    if (!govSelect || govSelect.options.length > 1) return;
    for (let gov in shippingData) {
        let opt = document.createElement('option');
        opt.value = gov;
        opt.textContent = gov;
        govSelect.appendChild(opt);
    }
}

window.updateAreas = function() {
    const selectedGov = document.getElementById('gov-select').value;
    const areaSelect = document.getElementById('area-select');
    areaSelect.innerHTML = '<option value="">Select Area/City</option>';
    
    if (selectedGov && shippingData[selectedGov]) {
        areaSelect.disabled = false;
        shippingData[selectedGov].forEach(item => {
            let opt = document.createElement('option');
            opt.value = item.price;
            opt.textContent = `${item.name} (${item.price} EGP)`;
            areaSelect.appendChild(opt);
        });
    } else {
        areaSelect.disabled = true;
    }
    calculateFinalTotal();
};

window.calculateFinalTotal = function() {
    const cart = JSON.parse(localStorage.getItem('mayaCart')) || [];
    const govSelect = document.getElementById('gov-select');
    const areaSelect = document.getElementById('area-select');
    if (!govSelect || !areaSelect) return;

    const ship = areaSelect.value ? parseInt(areaSelect.value) : 0;
    const subtotal = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    const total = subtotal + ship;
    
    // Deposit Logic
    const dep = (govSelect.value === 'Suez') ? Math.round(total/2) : (ship + 50);

    const summaryBox = document.getElementById('cartSummaryBox');
    if (summaryBox) {
        summaryBox.innerHTML = `
            <div style="font-size:14px; line-height:1.6;">
                <p>Items Subtotal: ${subtotal} EGP</p>
                <p>Shipping: ${ship} EGP</p>
                <p style="color:#e5989b; font-weight:bold;">Grand Total: ${total} EGP</p>
                <p style="color:red; font-weight:bold;">Required Deposit (العربون): ${dep} EGP</p>
            </div>`;
    }
    window.lastCalculatedOrder = { subtotal, ship, total, dep };
};

// --- WhatsApp Integration ---
window.sendFullOrder = function(e) {
    if (e) { e.preventDefault(); }

    const cart = JSON.parse(localStorage.getItem('mayaCart')) || [];
    if (cart.length === 0) return alert("Your bag is empty!");

    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const addr = document.getElementById('fullAddress').value;
    const govSelect = document.getElementById('gov-select');
    const areaSelect = document.getElementById('area-select');

    if(!name || !phone || !addr || !govSelect.value || !areaSelect.value) 
        return alert("Please fill all shipping details! ✨");

    const selectedAreaName = areaSelect.options[areaSelect.selectedIndex].text;

    let productsText = "";
    cart.forEach((item, i) => {
        productsText += `🛍️ (${i+1}) Product: ${item.name}\n`;
        if (item.size) productsText += `📏 Size: ${item.size}\n`;
        if (item.variant) productsText += `✨ Details: ${item.variant}\n`;
        productsText += `🔢 Qty: ${item.quantity}\n`;
        productsText += `💰 Price: ${item.price * item.quantity} EGP\n`;
        productsText += `------------------\n`;
    });

    const details = window.lastCalculatedOrder || { subtotal: 0, ship: 0, total: 0, dep: 0 };

    let text = `🌸 New Order from MAYA 🌸\n\n`;
    text += `👤 Name: ${name}\n`;
    text += `📞 Phone: ${phone}\n`;
    text += `📍 City: ${govSelect.value}\n`;
    text += `🏘️ Area: ${selectedAreaName}\n`;
    text += `🏠 Address: ${addr}\n`;
    text += `──────────────────\n`;
    text += `🛒 Order Details:\n\n${productsText}`; 
    text += `──────────────────\n`;
    text += `💵 Subtotal: ${details.subtotal} EGP\n`;
    text += `🚚 Shipping: ${details.ship} EGP\n`;
    text += `✨ Grand Total: ${details.total} EGP\n`;
    text += `⚠️ Deposit Required: ${details.dep} EGP\n`;
    text += `──────────────────\n`;
    text += `✅ I will send the deposit to 01020127108 now.`;

    const whatsappUrl = `https://wa.me/201020127108?text=${encodeURIComponent(text)}`;
    window.location.href = whatsappUrl;
};

document.addEventListener('DOMContentLoaded', displayCart);