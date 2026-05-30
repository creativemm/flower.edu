// ==========================================
// 📱 ၁။ Hamburger Menu Toggle System
// ==========================================
const menuBar = document.querySelector('#menu-bar');
const navbar = document.querySelector('.navbar');

if (menuBar && navbar) {
    menuBar.addEventListener('click', () => {
        menuBar.classList.toggle('fa-times');
        navbar.classList.toggle('active');
    });
}

window.addEventListener('scroll', () => {
    if (menuBar && navbar) {
        menuBar.classList.remove('fa-times');
        navbar.classList.remove('active');
    }
});

// ==========================================
// 🔍 ၂။ Real-time Education Search System (စာလုံးအကြီးအသေး မခွဲခြားသော စနစ်)
// ==========================================
const searchBox = document.querySelector('#search-box');
const flowerBoxes = document.querySelectorAll('.botanical-library .box');

if (searchBox) {
    searchBox.addEventListener('input', (e) => {
        // ရိုက်လိုက်တဲ့စာသားကို အတင်းအဓမ္မ စာလုံးအသေး (lowercase) ပြောင်းပစ်ခြင်း
        // .toLowerCase() ကို နှစ်ထပ်ကွမ်း သေချာအောင် စစ်ထားပါတယ်
        let searchValue = e.target.value.toLowerCase().trim();

        flowerBoxes.forEach(box => {
            // ကတ်ထဲမှာရှိတဲ့ စာသားအားလုံးကို စာလုံးအသေးအဖြစ် ပြောင်းလဲဖတ်ယူခြင်း
            const flowerTitle = box.querySelector('h3') ? box.querySelector('h3').textContent.toLowerCase() : '';
            const sciTitle = box.querySelector('.sci-title') ? box.querySelector('.sci-title').textContent.toLowerCase() : '';
            
            // data attributes တွေရှိရင်လည်း စာလုံးအသေးပြောင်းပြီး ဖတ်ခြင်း
            const dataName = box.getAttribute('data-name') ? box.getAttribute('data-name').toLowerCase() : '';
            const dataMeaning = box.getAttribute('data-meaning') ? box.getAttribute('data-meaning').toLowerCase() : '';

            // စာလုံးအသေးအချင်းချင်းပဲ တိုက်ရိုက် တိုက်စစ်တော့မှာ ဖြစ်ပါတယ်
            if (
                flowerTitle.includes(searchValue) || 
                sciTitle.includes(searchValue) ||
                dataName.includes(searchValue) ||
                dataMeaning.includes(searchValue)
            ) {
                // ကိုက်ညီပါက Display ပြန်ပွင့်စေရန်
                box.style.display = 'block'; 
            } else {
                // မကိုက်ညီပါက လုံးဝ ဖျောက်ထားရန်
                box.style.display = 'none'; 
            }
        });
    });
}

// ==========================================
// 🌸 ၃။ Full Screen Flower Detail View System
// ==========================================
const detailView = document.getElementById('flower-detail-view');
const backBtn = document.getElementById('back-to-library-btn');

const detailImg = document.getElementById('detail-img');
const detailName = document.getElementById('detail-name');
const detailScientific = document.getElementById('detail-scientific');
const detailMeaning = document.getElementById('detail-meaning');
const detailHistory = document.getElementById('detail-history');
const detailPlanting = document.getElementById('detail-planting');

const viewButtons = document.querySelectorAll('.botanical-library .box .view-btn');

if (viewButtons.length > 0 && detailView) {
    viewButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Search Event ထဲ သွားမရှုပ်အောင် တားဆီးခြင်း
            const card = this.closest('.box');
            
            if (card) {
                const cardImgSrc = card.querySelector('img').getAttribute('src');
                const name = card.getAttribute('data-name') || card.querySelector('h3').textContent;
                const scientific = card.getAttribute('data-scientific') || 'Botanical Species';
                const meaning = card.getAttribute('data-meaning') || 'No details set.';
                const history = card.getAttribute('data-history') || 'No history set.';
                const planting = card.getAttribute('data-planting') || 'No planting tips set.';
                
                if (detailImg) detailImg.setAttribute('src', cardImgSrc);
                if (detailName) detailName.textContent = name;
                if (detailScientific) detailScientific.textContent = "Taxonomy: Species " + scientific;
                if (detailMeaning) detailMeaning.textContent = meaning;
                if (detailHistory) detailHistory.textContent = history;
                if (detailPlanting) detailPlanting.textContent = planting;
                
                detailView.style.display = 'flex';
                document.body.style.overflow = 'hidden'; 
            }
        });
    });
}

if (backBtn && detailView) {
    backBtn.addEventListener('click', () => {
        detailView.style.display = 'none';
        document.body.style.overflow = ''; 
    });
}