const toggleBtn = document.getElementById("toggleBtn");

if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    toggleBtn.textContent = "الوضع الفاتح";
} else {
    toggleBtn.textContent = "الوضع الداكن";
}

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        toggleBtn.textContent = "الوضع الفاتح";
        localStorage.setItem('darkMode', 'enabled');
    } else {
        toggleBtn.textContent = "الوضع الداكن";
        localStorage.setItem('darkMode', 'disabled');
    }
});

// ===== FORM VALIDATION =====
const submitBtn = document.querySelector('.submit-btn');

submitBtn.addEventListener('click', () => {
    const nameInput = document.querySelectorAll('.input-group input')[0];
    const petInput = document.querySelectorAll('.input-group input')[1];
    const facilitySelect = document.querySelectorAll('.custom-select')[0];
    const packageSelect = document.querySelectorAll('.custom-select')[1];
    const staySelect = document.querySelectorAll('.custom-select')[2];

    const allFilled =
        nameInput.value.trim() !== '' &&
        petInput.value.trim() !== '' &&
        facilitySelect.value !== '' &&
        packageSelect.value !== '' &&
        staySelect.value !== '';

    if (!allFilled) {
        showPopup('⚠️ يرجى إدخال جميع الحقول قبل المتابعة!', 'warning');
    } else {
        showPopup('✅ شكراً لك على الوثوق بنا وطلب خدمة من شركتنا!', 'success');
    }
});

function showPopup(message, type) {
    // Remove existing popup if any
    const existing = document.getElementById('custom-popup');
    if (existing) existing.remove();

    const popup = document.createElement('div');
    popup.id = 'custom-popup';
    popup.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background-color: ${type === 'success' ? '#8F3E00' : '#c0392b'};
        color: white;
        padding: 30px 40px;
        border-radius: 20px;
        font-size: 18px;
        font-weight: bold;
        text-align: center;
        direction: rtl;
        z-index: 9999;
        box-shadow: 0 10px 40px rgba(0,0,0,0.4);
        max-width: 360px;
        width: 90%;
        line-height: 1.8;
        animation: fadeIn 0.3s ease;
    `;

    const style = document.createElement('style');
    style.textContent = `@keyframes fadeIn { from { opacity: 0; transform: translate(-50%, -55%); } to { opacity: 1; transform: translate(-50%, -50%); } }`;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'popup-overlay';
    overlay.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.5);
        z-index: 9998;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'حسناً';
    closeBtn.style.cssText = `
        display: block;
        margin: 16px auto 0;
        padding: 10px 30px;
        background: white;
        color: #8F3E00;
        border: none;
        border-radius: 50px;
        font-size: 15px;
        font-weight: bold;
        cursor: pointer;
    `;

    closeBtn.addEventListener('click', () => {
        popup.remove();
        overlay.remove();
    });
    overlay.addEventListener('click', () => {
        popup.remove();
        overlay.remove();
    });

    popup.appendChild(document.createTextNode(message));
    popup.appendChild(closeBtn);
    document.body.appendChild(overlay);
    document.body.appendChild(popup);
}
