const paletteContainer = document.getElementById('palette-container');
const generateBtn = document.getElementById('generate-btn');
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toast-msg');

const PALETTE_SIZE = 5;
let colors = [];
let toastTimeout;

// 1. دالة توليد كود لون HEX عشوائي
function generateRandomHex() {
    const chars = '0123456789ABCDEF';
    let hex = '#';
    for (let i = 0; i < 6; i++) {
        hex += chars[Math.floor(Math.random() * 16)];
    }
    return hex;
}

// 2. تهيئة مصفوفة الألوان لأول مرة
function initPalette() {
    for (let i = 0; i < PALETTE_SIZE; i++) {
        colors.push({
            hex: generateRandomHex(),
            locked: false
        });
    }
    renderPalette();
}

// 3. تحديث الألوان غير المقفلة فقط
function generateNewColors() {
    colors = colors.map(color => {
        if (color.locked) {
            return color; // إذا اللون مقفل، خله زي ما هو
        }
        return {
            hex: generateRandomHex(),
            locked: false
        };
    });
    renderPalette();
}

// 4. رسم البطاقات داخل الصفحة (DOM)
function renderPalette() {
    paletteContainer.innerHTML = '';

    colors.forEach((color, index) => {
        const card = document.createElement('div');
        card.className = 'color-card';

        const lockIconClass = color.locked ? 'bx bxs-lock-alt' : 'bx bx-lock-open-alt';

        card.innerHTML = `
            <div class="color-preview" style="background-color: ${color.hex};" data-hex="${color.hex}">
                <button class="lock-btn" data-index="${index}" title="Lock/Unlock color">
                    <i class='${lockIconClass}'></i>
                </button>
            </div>
            <div class="color-info">
                <span class="hex-code" data-hex="${color.hex}">${color.hex}</span>
                <i class='bx bx-copy copy-icon' data-hex="${color.hex}" title="Copy HEX"></i>
            </div>
        `;

        paletteContainer.appendChild(card);
    });
}

// 5. دالة نسخ اللون وإظهار الإشعار
function copyColor(hex) {
    navigator.clipboard.writeText(hex).then(() => {
        toastMsg.textContent = `Copied ${hex} to clipboard!`;
        toast.classList.add('show');

        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    });
}

// 6. مستمعات الأحداث (Event Listeners)
generateBtn.addEventListener('click', generateNewColors);

// التوليد عند الضغط على مسطرة المسافة (Space)
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault(); // منع الصفحة من النزول لتحت
        generateNewColors();
    }
});

// التعامل مع الضغط داخل شبكة الألوان (قفل أو نسخ) باستخدام Event Delegation
paletteContainer.addEventListener('click', (e) => {
    const lockBtn = e.target.closest('.lock-btn');
    
    // إذا ضغط على زر القفل
    if (lockBtn) {
        const index = lockBtn.dataset.index;
        colors[index].locked = !colors[index].locked;
        renderPalette();
        return;
    }

    // إذا ضغط على مربع اللون أو الكود أو أيقونة النسخ
    const targetHex = e.target.dataset.hex;
    if (targetHex) {
        copyColor(targetHex);
    }
});

// تشغيل التوليد بمجرد فتح الصفحة
initPalette();
