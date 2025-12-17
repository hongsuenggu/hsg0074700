let freezerConsumption = 2;
const currentDateEl = document.getElementById('currentDate');
const prevOdometerInput = document.getElementById('prevOdometer');
const todayOdometerInput = document.getElementById('todayOdometer');
const prevFreezerInput = document.getElementById('prevFreezer');
const todayFreezerInput = document.getElementById('todayFreezer');
const todayDistanceEl = document.getElementById('todayDistance');
const todayFreezerTimeEl = document.getElementById('todayFreezerTime');
const drivingFuelEl = document.getElementById('drivingFuel');
const freezerFuelEl = document.getElementById('freezerFuel');
const totalFuelEl = document.getElementById('totalFuel');
const totalCostEl = document.getElementById('totalCost');
const fuelPriceInput = document.getElementById('fuelPrice');
const vehicleEfficiencyInput = document.getElementById('vehicleEfficiency');
const saveBtn = document.getElementById('saveBtn');
const resetDayBtn = document.getElementById('resetDayBtn');
const setInitialBtn = document.getElementById('setInitialBtn');
const historyList = document.getElementById('historyList');
const todayRefuelInput = document.getElementById('todayRefuel');
const refuelDisplayEl = document.getElementById('refuelDisplay');
const fuelBalanceEl = document.getElementById('fuelBalance');
const photoInput = document.getElementById('photoInput');
const photoUploadBtn = document.getElementById('photoUploadBtn');
const photoPreview = document.getElementById('photoPreview');
const previewImage = document.getElementById('previewImage');
const photoRemoveBtn = document.getElementById('photoRemoveBtn');
const initialModal = document.getElementById('initialModal');
const modalClose = document.getElementById('modalClose');
const modalCancel = document.getElementById('modalCancel');
const modalSave = document.getElementById('modalSave');
const initOdometerInput = document.getElementById('initOdometer');
const initFreezerInput = document.getElementById('initFreezer');

const STORAGE_KEYS = {
    PREV_ODOMETER: 'prevOdometer',
    PREV_FREEZER: 'prevFreezer',
    TODAY_ODOMETER: 'todayOdometer',
    TODAY_FREEZER: 'todayFreezer',
    TODAY_REFUEL: 'todayRefuel',
    TODAY_PHOTO: 'todayPhoto',
    FUEL_PRICE: 'fuelPrice',
    VEHICLE_EFFICIENCY: 'vehicleEfficiency',
    FREEZER_CONSUMPTION: 'freezerConsumption',
    HISTORY: 'fuelHistory',
    LAST_SAVE_DATE: 'lastSaveDate'
};

function displayCurrentDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const weekday = weekdays[today.getDay()];
    currentDateEl.textContent = `${year}년 ${month}월 ${day}일 (${weekday})`;
}

function getDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function checkDateChange() {
    const lastSaveDate = localStorage.getItem(STORAGE_KEYS.LAST_SAVE_DATE);
    const today = getDateString();
    if (lastSaveDate && lastSaveDate !== today) {
        const todayOdometer = localStorage.getItem(STORAGE_KEYS.TODAY_ODOMETER);
        const todayFreezer = localStorage.getItem(STORAGE_KEYS.TODAY_FREEZER);
        if (todayOdometer) localStorage.setItem(STORAGE_KEYS.PREV_ODOMETER, todayOdometer);
        if (todayFreezer) localStorage.setItem(STORAGE_KEYS.PREV_FREEZER, todayFreezer);
        localStorage.removeItem(STORAGE_KEYS.TODAY_ODOMETER);
        localStorage.removeItem(STORAGE_KEYS.TODAY_FREEZER);
        localStorage.removeItem(STORAGE_KEYS.TODAY_REFUEL);
        localStorage.removeItem(STORAGE_KEYS.TODAY_PHOTO);
    }
    localStorage.setItem(STORAGE_KEYS.LAST_SAVE_DATE, today);
}

function loadSavedValues() {
    checkDateChange();
    prevOdometerInput.value = localStorage.getItem(STORAGE_KEYS.PREV_ODOMETER) || '0';
    prevFreezerInput.value = localStorage.getItem(STORAGE_KEYS.PREV_FREEZER) || '0';
    todayOdometerInput.value = localStorage.getItem(STORAGE_KEYS.TODAY_ODOMETER) || '';
    todayFreezerInput.value = localStorage.getItem(STORAGE_KEYS.TODAY_FREEZER) || '';
    fuelPriceInput.value = localStorage.getItem(STORAGE_KEYS.FUEL_PRICE) || '1550';
    vehicleEfficiencyInput.value = localStorage.getItem(STORAGE_KEYS.VEHICLE_EFFICIENCY) || '4.6';
    todayRefuelInput.value = localStorage.getItem(STORAGE_KEYS.TODAY_REFUEL) || '';

    // Load freezer consumption setting
    const savedFreezerConsumption = localStorage.getItem(STORAGE_KEYS.FREEZER_CONSUMPTION);
    if (savedFreezerConsumption) {
        freezerConsumption = parseFloat(savedFreezerConsumption);
        document.getElementById('freezerConsumption').value = savedFreezerConsumption;
    }

    const todayPhoto = localStorage.getItem(STORAGE_KEYS.TODAY_PHOTO);
    if (todayPhoto) {
        previewImage.src = todayPhoto;
        photoPreview.style.display = 'block';
        document.getElementById('photoCameraBtn').style.display = 'none';
        document.getElementById('photoGalleryBtn').style.display = 'none';
    }
}

function calculateFuel() {
    const prevOdometer = parseFloat(prevOdometerInput.value) || 0;
    const todayOdometer = parseFloat(todayOdometerInput.value) || 0;
    const prevFreezer = parseFloat(prevFreezerInput.value) || 0;
    const todayFreezer = parseFloat(todayFreezerInput.value) || 0;
    const fuelPrice = parseFloat(fuelPriceInput.value) || 0;
    const vehicleEfficiency = parseFloat(vehicleEfficiencyInput.value) || 4.6;
    const todayDistance = Math.max(0, todayOdometer - prevOdometer);
    const todayFreezerTime = Math.max(0, todayFreezer - prevFreezer);
    const drivingFuel = todayDistance / vehicleEfficiency;
    const freezerFuel = todayFreezerTime * freezerConsumption;
    const totalFuel = drivingFuel + freezerFuel;
    const totalCost = totalFuel * fuelPrice;
    todayDistanceEl.textContent = todayDistance.toFixed(1) + ' km';
    todayFreezerTimeEl.textContent = todayFreezerTime.toFixed(1) + ' 시간';
    drivingFuelEl.textContent = drivingFuel.toFixed(2) + ' L';
    freezerFuelEl.textContent = freezerFuel.toFixed(2) + ' L';
    totalFuelEl.textContent = totalFuel.toFixed(2) + ' L';
    totalCostEl.textContent = formatCurrency(totalCost) + ' 원';
    const todayRefuel = parseFloat(todayRefuelInput.value) || 0;
    refuelDisplayEl.textContent = todayRefuel.toFixed(2) + ' L';
    const fuelBalance = todayRefuel - totalFuel;
    fuelBalanceEl.textContent = (fuelBalance >= 0 ? '+' : '') + fuelBalance.toFixed(2) + ' L';
    fuelBalanceEl.classList.remove('positive', 'negative', 'neutral');
    if (fuelBalance > 0) fuelBalanceEl.classList.add('positive');
    else if (fuelBalance < 0) fuelBalanceEl.classList.add('negative');
    else fuelBalanceEl.classList.add('neutral');
    if (todayOdometerInput.value) localStorage.setItem(STORAGE_KEYS.TODAY_ODOMETER, todayOdometerInput.value);
    if (todayFreezerInput.value) localStorage.setItem(STORAGE_KEYS.TODAY_FREEZER, todayFreezerInput.value);
    if (todayRefuelInput.value) localStorage.setItem(STORAGE_KEYS.TODAY_REFUEL, todayRefuelInput.value);
    localStorage.setItem(STORAGE_KEYS.FUEL_PRICE, fuelPriceInput.value);
    localStorage.setItem(STORAGE_KEYS.VEHICLE_EFFICIENCY, vehicleEfficiencyInput.value);
    return { todayDistance, todayFreezerTime, drivingFuel, freezerFuel, totalFuel, totalCost, prevOdometer, todayOdometer, prevFreezer, todayFreezer, todayRefuel };
}

function formatCurrency(value) { return Math.round(value).toLocaleString('ko-KR'); }

function formatDate(dateStr) {
    const d = new Date(dateStr);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    return `${month}/${day} (${weekdays[d.getDay()]})`;
}

function loadHistory() {
    const saved = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return saved ? JSON.parse(saved) : [];
}

function saveHistory(history) { localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history)); }

function saveRecord() {
    const result = calculateFuel();
    if (result.todayDistance === 0 && result.todayFreezerTime === 0) {
        showToast('오늘 주행거리 또는 냉동기 시간을 입력해주세요.');
        return;
    }
    const history = loadHistory();
    const today = getDateString();
    const existingIndex = history.findIndex(r => r.date === today);
    const record = {
        id: Date.now(), date: today, prevOdometer: result.prevOdometer, todayOdometer: result.todayOdometer,
        prevFreezer: result.prevFreezer, todayFreezer: result.todayFreezer, todayDistance: result.todayDistance,
        todayFreezerTime: result.todayFreezerTime, drivingFuel: result.drivingFuel, freezerFuel: result.freezerFuel,
        totalFuel: result.totalFuel, totalCost: result.totalCost, refuel: result.todayRefuel,
        photo: localStorage.getItem(STORAGE_KEYS.TODAY_PHOTO) || null
    };
    if (existingIndex >= 0) { history[existingIndex] = record; showToast('오늘 기록이 업데이트되었습니다.'); }
    else { history.unshift(record); showToast('오늘 기록이 저장되었습니다.'); }
    saveHistory(history);
    renderHistory();
}

function deleteRecord(id) {
    let history = loadHistory();
    history = history.filter(record => record.id !== id);
    saveHistory(history);
    renderHistory();
}

function clearAllHistory() {
    if (confirm('모든 기록을 삭제하시겠습니까?')) {
        saveHistory([]);
        renderHistory();
        showToast('모든 기록이 삭제되었습니다.');
    }
}

function renderHistory() {
    const history = loadHistory();
    if (history.length === 0) {
        historyList.innerHTML = `<div class="history-empty"><p>저장된 기록이 없습니다.</p></div>`;
        return;
    }
    historyList.innerHTML = history.slice(0, 30).map(record => `
        <div class="history-item" data-id="${record.id}">
            <div class="history-info">
                <span class="history-date">${formatDate(record.date)}${record.photo ? ' 📷' : ''}</span>
                <span class="history-details">🚛 ${record.todayDistance.toFixed(1)}km · ❄️ ${record.todayFreezerTime.toFixed(1)}h${record.refuel ? ` · ⛽ ${record.refuel.toFixed(0)}L` : ''}</span>
            </div>
            <div class="history-right">
                <span class="history-fuel">${record.totalFuel.toFixed(1)}L</span>
                <button class="delete-btn" onclick="deleteRecord(${record.id})">×</button>
            </div>
        </div>
    `).join('');
}

function resetToday() {
    if (confirm('오늘 입력값을 초기화하시겠습니까?')) {
        todayOdometerInput.value = '';
        todayFreezerInput.value = '';
        todayRefuelInput.value = '';
        localStorage.removeItem(STORAGE_KEYS.TODAY_ODOMETER);
        localStorage.removeItem(STORAGE_KEYS.TODAY_FREEZER);
        localStorage.removeItem(STORAGE_KEYS.TODAY_REFUEL);
        localStorage.removeItem(STORAGE_KEYS.TODAY_PHOTO);
        removePhoto();
        calculateFuel();
        showToast('오늘 입력값이 초기화되었습니다.');
    }
}

function openModal() {
    initOdometerInput.value = prevOdometerInput.value || '0';
    initFreezerInput.value = prevFreezerInput.value || '0';
    initialModal.classList.add('active');
}

function closeModal() { initialModal.classList.remove('active'); }

function saveInitialValues() {
    const odometer = initOdometerInput.value || '0';
    const freezer = initFreezerInput.value || '0';
    localStorage.setItem(STORAGE_KEYS.PREV_ODOMETER, odometer);
    localStorage.setItem(STORAGE_KEYS.PREV_FREEZER, freezer);
    prevOdometerInput.value = odometer;
    prevFreezerInput.value = freezer;
    calculateFuel();
    closeModal();
    showToast('전일 누적값이 저장되었습니다.');
}

function showToast(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.85); color: white; padding: 0.75rem 1.5rem; border-radius: 25px; font-size: 0.9rem; z-index: 1000; animation: fadeInOut 2s ease forwards; white-space: nowrap;`;
    document.body.appendChild(toast);
    if (!document.getElementById('toast-style')) {
        const style = document.createElement('style');
        style.id = 'toast-style';
        style.textContent = `@keyframes fadeInOut { 0% { opacity: 0; transform: translateX(-50%) translateY(20px); } 20% { opacity: 1; transform: translateX(-50%) translateY(0); } 80% { opacity: 1; transform: translateX(-50%) translateY(0); } 100% { opacity: 0; transform: translateX(-50%) translateY(-20px); } }`;
        document.head.appendChild(style);
    }
    setTimeout(() => toast.remove(), 2000);
}

todayOdometerInput.addEventListener('input', calculateFuel);
todayFreezerInput.addEventListener('input', calculateFuel);
fuelPriceInput.addEventListener('input', calculateFuel);
vehicleEfficiencyInput.addEventListener('input', calculateFuel);
todayRefuelInput.addEventListener('input', calculateFuel);

// Freezer consumption setting
const freezerConsumptionInput = document.getElementById('freezerConsumption');
freezerConsumptionInput.addEventListener('input', () => {
    freezerConsumption = parseFloat(freezerConsumptionInput.value) || 2;
    localStorage.setItem(STORAGE_KEYS.FREEZER_CONSUMPTION, freezerConsumptionInput.value);
    calculateFuel();
});

saveBtn.addEventListener('click', saveRecord);
resetDayBtn.addEventListener('click', resetToday);
setInitialBtn.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
modalCancel.addEventListener('click', closeModal);
modalSave.addEventListener('click', saveInitialValues);
initialModal.addEventListener('click', (e) => { if (e.target === initialModal) closeModal(); });

function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { showToast('사진 크기는 5MB 이하여야 합니다.'); return; }
    const reader = new FileReader();
    reader.onload = function (e) {
        resizeImage(e.target.result, 800, 600, (resizedData) => {
            previewImage.src = resizedData;
            photoPreview.style.display = 'block';
            document.getElementById('photoCameraBtn').style.display = 'none';
            document.getElementById('photoGalleryBtn').style.display = 'none';
            localStorage.setItem(STORAGE_KEYS.TODAY_PHOTO, resizedData);
            showToast('사진이 첨부되었습니다.');
        });
    };
    reader.readAsDataURL(file);
}

function resizeImage(dataUrl, maxWidth, maxHeight, callback) {
    const img = new Image();
    img.onload = function () {
        let width = img.width, height = img.height;
        if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width *= ratio; height *= ratio;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        callback(canvas.toDataURL('image/jpeg', 0.7));
    };
    img.src = dataUrl;
}

function removePhoto() {
    photoPreview.style.display = 'none';
    document.getElementById('photoCameraBtn').style.display = 'flex';
    document.getElementById('photoGalleryBtn').style.display = 'flex';
    previewImage.src = '';
    photoInput.value = '';
    localStorage.removeItem(STORAGE_KEYS.TODAY_PHOTO);
}

// Photo upload - camera and gallery buttons
const photoCameraBtn = document.getElementById('photoCameraBtn');
const photoGalleryBtn = document.getElementById('photoGalleryBtn');

photoCameraBtn.addEventListener('click', () => {
    photoInput.setAttribute('capture', 'environment');
    photoInput.click();
});

photoGalleryBtn.addEventListener('click', () => {
    photoInput.removeAttribute('capture');
    photoInput.click();
});

photoInput.addEventListener('change', handlePhotoUpload);
photoRemoveBtn.addEventListener('click', () => { removePhoto(); showToast('사진이 제거되었습니다.'); });

// 차량번호
const vehicleDisplay = document.getElementById('vehicleDisplay');
const vehicleText = document.getElementById('vehicleText');
const vehicleModal = document.getElementById('vehicleModal');
const vehicleInput = document.getElementById('vehicleInput');
const vehicleModalClose = document.getElementById('vehicleModalClose');
const vehicleModalCancel = document.getElementById('vehicleModalCancel');
const vehicleModalSave = document.getElementById('vehicleModalSave');

function loadVehicleNumber() {
    const saved = localStorage.getItem('vehicleNumber');
    vehicleText.textContent = saved || '차량번호 설정';
}

function openVehicleModal() {
    vehicleInput.value = localStorage.getItem('vehicleNumber') || '';
    vehicleModal.classList.add('active');
    vehicleInput.focus();
}

function closeVehicleModal() { vehicleModal.classList.remove('active'); }

function saveVehicleNumber() {
    const number = vehicleInput.value.trim();
    if (number) { localStorage.setItem('vehicleNumber', number); vehicleText.textContent = number; showToast('차량번호가 저장되었습니다.'); }
    else { localStorage.removeItem('vehicleNumber'); vehicleText.textContent = '차량번호 설정'; }
    closeVehicleModal();
}

vehicleDisplay.addEventListener('click', openVehicleModal);
vehicleModalClose.addEventListener('click', closeVehicleModal);
vehicleModalCancel.addEventListener('click', closeVehicleModal);
vehicleModalSave.addEventListener('click', saveVehicleNumber);
vehicleModal.addEventListener('click', (e) => { if (e.target === vehicleModal) closeVehicleModal(); });
vehicleInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') saveVehicleNumber(); });

// 월별 총계
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const monthDisplayEl = document.getElementById('monthDisplay');
const monthlyDistanceEl = document.getElementById('monthlyDistance');
const monthlyFreezerTimeEl = document.getElementById('monthlyFreezerTime');
const monthlyFuelEl = document.getElementById('monthlyFuel');
const monthlyCostEl = document.getElementById('monthlyCost');
const monthlyRefuelEl = document.getElementById('monthlyRefuel');
const monthlyBalanceEl = document.getElementById('monthlyBalance');
const monthlyList = document.getElementById('monthlyList');
const periodLabelEl = document.getElementById('periodLabel');
const monthModeBtn = document.getElementById('monthModeBtn');
const customModeBtn = document.getElementById('customModeBtn');
const monthSelector = document.getElementById('monthSelector');
const customDateRange = document.getElementById('customDateRange');
const startDateInput = document.getElementById('startDate');
const endDateInput = document.getElementById('endDate');
const applyDateRangeBtn = document.getElementById('applyDateRange');

let selectedYear = new Date().getFullYear();
let selectedMonth = new Date().getMonth();
let dateRangeMode = 'month';
let customStartDate = null;
let customEndDate = null;

function switchTab(tabName) {
    tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabName));
    tabContents.forEach(content => content.classList.toggle('active', content.id === tabName + 'Tab'));
    if (tabName === 'monthly') { updateMonthlyDisplay(); calculateSummary(); }
}

tabBtns.forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

function switchDateRangeMode(mode) {
    dateRangeMode = mode;
    if (mode === 'month') {
        monthModeBtn.classList.add('active'); customModeBtn.classList.remove('active');
        monthSelector.style.display = 'flex'; customDateRange.style.display = 'none';
        periodLabelEl.textContent = `${selectedYear}년 ${selectedMonth + 1}월`;
    } else {
        monthModeBtn.classList.remove('active'); customModeBtn.classList.add('active');
        monthSelector.style.display = 'none'; customDateRange.style.display = 'flex';
        if (!customStartDate) {
            const now = new Date();
            startDateInput.value = getDateString(new Date(now.getFullYear(), now.getMonth(), 1));
            endDateInput.value = getDateString(now);
        }
    }
    calculateSummary();
}

monthModeBtn.addEventListener('click', () => switchDateRangeMode('month'));
customModeBtn.addEventListener('click', () => switchDateRangeMode('custom'));

function applyCustomDateRange() {
    const start = startDateInput.value, end = endDateInput.value;
    if (!start || !end) { showToast('시작일과 종료일을 모두 선택해주세요.'); return; }
    if (new Date(start) > new Date(end)) { showToast('시작일이 종료일보다 늦을 수 없습니다.'); return; }
    customStartDate = start; customEndDate = end;
    periodLabelEl.textContent = `${new Date(start).getMonth() + 1}/${new Date(start).getDate()} ~ ${new Date(end).getMonth() + 1}/${new Date(end).getDate()}`;
    calculateSummary();
    showToast('기간이 적용되었습니다.');
}

applyDateRangeBtn.addEventListener('click', applyCustomDateRange);

function updateMonthlyDisplay() {
    monthDisplayEl.textContent = `${selectedYear}년 ${selectedMonth + 1}월`;
    if (dateRangeMode === 'month') periodLabelEl.textContent = `${selectedYear}년 ${selectedMonth + 1}월`;
}

function goToPrevMonth() {
    selectedMonth--;
    if (selectedMonth < 0) { selectedMonth = 11; selectedYear--; }
    updateMonthlyDisplay(); calculateSummary();
}

function goToNextMonth() {
    const now = new Date();
    if (selectedYear === now.getFullYear() && selectedMonth >= now.getMonth()) return;
    selectedMonth++;
    if (selectedMonth > 11) { selectedMonth = 0; selectedYear++; }
    updateMonthlyDisplay(); calculateSummary();
}

function getRecordsByDateRange() {
    const history = loadHistory();
    if (dateRangeMode === 'month') {
        return history.filter(r => { const d = new Date(r.date); return d.getFullYear() === selectedYear && d.getMonth() === selectedMonth; });
    } else {
        if (!customStartDate || !customEndDate) return [];
        const start = new Date(customStartDate), end = new Date(customEndDate);
        end.setHours(23, 59, 59, 999);
        return history.filter(r => { const d = new Date(r.date); return d >= start && d <= end; });
    }
}

function calculateSummary() {
    const records = getRecordsByDateRange();
    const fuelPrice = parseFloat(fuelPriceInput.value) || 1550;
    if (records.length === 0) {
        monthlyDistanceEl.textContent = '0 km'; monthlyFreezerTimeEl.textContent = '0 시간';
        monthlyFuelEl.textContent = '0 L'; monthlyRefuelEl.textContent = '0 L';
        monthlyBalanceEl.textContent = '0 L'; monthlyBalanceEl.classList.remove('positive', 'negative'); monthlyBalanceEl.classList.add('neutral');
        monthlyCostEl.textContent = '0 원';
        monthlyList.innerHTML = `<div class="history-empty"><p>해당 기간의 기록이 없습니다.</p></div>`;
        return;
    }
    const totals = records.reduce((acc, r) => {
        acc.distance += r.todayDistance || 0; acc.freezerTime += r.todayFreezerTime || 0;
        acc.fuel += r.totalFuel || 0; acc.cost += r.totalCost || 0; acc.refuel += r.refuel || 0;
        return acc;
    }, { distance: 0, freezerTime: 0, fuel: 0, cost: 0, refuel: 0 });
    const fuelBalance = totals.refuel - totals.fuel;
    monthlyDistanceEl.textContent = totals.distance.toFixed(1) + ' km';
    monthlyFreezerTimeEl.textContent = totals.freezerTime.toFixed(1) + ' 시간';
    monthlyFuelEl.textContent = totals.fuel.toFixed(1) + ' L';
    monthlyRefuelEl.textContent = totals.refuel.toFixed(1) + ' L';
    monthlyBalanceEl.textContent = (fuelBalance >= 0 ? '+' : '') + fuelBalance.toFixed(1) + ' L';
    monthlyBalanceEl.classList.remove('positive', 'negative', 'neutral');
    if (fuelBalance > 0) monthlyBalanceEl.classList.add('positive');
    else if (fuelBalance < 0) monthlyBalanceEl.classList.add('negative');
    else monthlyBalanceEl.classList.add('neutral');
    monthlyCostEl.textContent = formatCurrency(totals.fuel * fuelPrice) + ' 원';
    const sorted = [...records].sort((a, b) => new Date(a.date) - new Date(b.date));
    monthlyList.innerHTML = sorted.map(r => `
        <div class="monthly-item">
            <span class="monthly-item-date">${formatDate(r.date)}</span>
            <span class="monthly-item-details">🚛${r.todayDistance.toFixed(0)}km ❄️${r.todayFreezerTime.toFixed(1)}h${r.refuel ? ` ⛽${r.refuel.toFixed(0)}L` : ''}</span>
            <span class="monthly-item-fuel">${r.totalFuel.toFixed(1)}L</span>
        </div>
    `).join('');
}

prevMonthBtn.addEventListener('click', goToPrevMonth);
nextMonthBtn.addEventListener('click', goToNextMonth);

displayCurrentDate();
loadSavedValues();
loadVehicleNumber();
calculateFuel();
renderHistory();
updateMonthlyDisplay();

// 날짜 검색 및 기록 상세 보기
const searchDateInput = document.getElementById('searchDate');
const searchDateBtn = document.getElementById('searchDateBtn');
const searchResultEl = document.getElementById('searchResult');
const recordDetailModal = document.getElementById('recordDetailModal');
const detailModalClose = document.getElementById('detailModalClose');
const detailModalCloseBtn = document.getElementById('detailModalCloseBtn');

// 날짜 검색 기능
function searchRecordByDate() {
    const searchDate = searchDateInput.value;
    if (!searchDate) {
        showToast('날짜를 선택해주세요.');
        return;
    }

    const history = loadHistory();
    const record = history.find(r => r.date === searchDate);

    searchResultEl.style.display = 'block';

    if (record) {
        searchResultEl.innerHTML = `
            <div class="search-result-item" onclick="openRecordDetail(${record.id})">
                <div class="history-info">
                    <span class="history-date">${formatDate(record.date)}${record.photo ? ' 📷' : ''}</span>
                    <span class="history-details">🚛 ${record.todayDistance.toFixed(1)}km · ❄️ ${record.todayFreezerTime.toFixed(1)}h${record.refuel ? ` · ⛽ ${record.refuel.toFixed(0)}L` : ''}</span>
                </div>
                <div class="history-right">
                    <span class="history-fuel">${record.totalFuel.toFixed(1)}L</span>
                    <span style="color: var(--accent-secondary);">→</span>
                </div>
            </div>
        `;
        showToast('기록을 찾았습니다. 클릭하여 상세 보기');
    } else {
        searchResultEl.innerHTML = `
            <div class="search-no-result">
                <p>📅 ${formatDate(searchDate)}</p>
                <p>해당 날짜의 기록이 없습니다.</p>
            </div>
        `;
    }
}

// 기록 상세 보기 모달 열기
function openRecordDetail(id) {
    const history = loadHistory();
    const record = history.find(r => r.id === id);

    if (!record) {
        showToast('기록을 찾을 수 없습니다.');
        return;
    }

    // 모달 데이터 설정
    document.getElementById('detailModalDate').textContent = formatDate(record.date);
    document.getElementById('detailDistance').textContent = record.todayDistance.toFixed(1) + ' km';
    document.getElementById('detailFreezerTime').textContent = record.todayFreezerTime.toFixed(1) + ' 시간';
    document.getElementById('detailTotalFuel').textContent = record.totalFuel.toFixed(2) + ' L';
    document.getElementById('detailRefuel').textContent = (record.refuel || 0).toFixed(2) + ' L';
    document.getElementById('detailCost').textContent = formatCurrency(record.totalCost) + ' 원';

    // 연료 차이 계산 및 표시
    const balance = (record.refuel || 0) - record.totalFuel;
    const detailBalanceEl = document.getElementById('detailBalance');
    detailBalanceEl.textContent = (balance >= 0 ? '+' : '') + balance.toFixed(2) + ' L';
    detailBalanceEl.style.color = balance > 0 ? 'var(--success)' : balance < 0 ? '#ef4444' : 'var(--text-muted)';

    // 누적값 표시
    document.getElementById('detailPrevOdo').textContent = (record.prevOdometer || 0).toLocaleString() + ' km';
    document.getElementById('detailTodayOdo').textContent = (record.todayOdometer || 0).toLocaleString() + ' km';
    document.getElementById('detailPrevFreezer').textContent = (record.prevFreezer || 0).toFixed(1) + ' h';
    document.getElementById('detailTodayFreezer').textContent = (record.todayFreezer || 0).toFixed(1) + ' h';

    // 사진 표시
    const photoSection = document.getElementById('detailPhotoSection');
    const detailPhoto = document.getElementById('detailPhoto');
    if (record.photo) {
        detailPhoto.src = record.photo;
        photoSection.style.display = 'block';
    } else {
        photoSection.style.display = 'none';
    }

    recordDetailModal.classList.add('active');
}

// 상세 보기 모달 닫기
function closeRecordDetailModal() {
    recordDetailModal.classList.remove('active');
}

// 히스토리 렌더링 업데이트 - 클릭 가능하게
function renderHistoryClickable() {
    const history = loadHistory();
    if (history.length === 0) {
        historyList.innerHTML = `<div class="history-empty"><p>저장된 기록이 없습니다.</p></div>`;
        return;
    }
    historyList.innerHTML = history.slice(0, 5).map(record => `
        <div class="history-item clickable" data-id="${record.id}" onclick="openRecordDetail(${record.id})">
            <div class="history-info">
                <span class="history-date">${formatDate(record.date)}${record.photo ? ' 📷' : ''}</span>
                <span class="history-details">🚛 ${record.todayDistance.toFixed(1)}km · ❄️ ${record.todayFreezerTime.toFixed(1)}h${record.refuel ? ` · ⛽ ${record.refuel.toFixed(0)}L` : ''}</span>
            </div>
            <div class="history-right">
                <span class="history-fuel">${record.totalFuel.toFixed(1)}L</span>
                <button class="delete-btn" onclick="event.stopPropagation(); deleteRecord(${record.id})">×</button>
            </div>
        </div>
    `).join('');
}

// 기존 renderHistory 함수 대체
renderHistory = renderHistoryClickable;

// 이벤트 리스너
searchDateBtn.addEventListener('click', searchRecordByDate);
searchDateInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') searchRecordByDate(); });
detailModalClose.addEventListener('click', closeRecordDetailModal);
detailModalCloseBtn.addEventListener('click', closeRecordDetailModal);
recordDetailModal.addEventListener('click', (e) => { if (e.target === recordDetailModal) closeRecordDetailModal(); });

// 오늘 날짜로 검색 입력 초기화
searchDateInput.value = getDateString();

// 히스토리 토글 기능
const historyToggle = document.getElementById('historyToggle');
const toggleArrow = document.getElementById('toggleArrow');
let historyExpanded = false;

historyToggle.addEventListener('click', () => {
    historyExpanded = !historyExpanded;
    if (historyExpanded) {
        historyList.classList.remove('collapsed');
        toggleArrow.textContent = '▲';
        toggleArrow.classList.add('expanded');
    } else {
        historyList.classList.add('collapsed');
        toggleArrow.textContent = '▼';
        toggleArrow.classList.remove('expanded');
    }
});

// 히스토리 다시 렌더링 (클릭 가능하게)
renderHistory();
