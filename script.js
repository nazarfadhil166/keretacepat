/* * SCRIPT.JS
 * File JavaScript untuk templat yang Anda berikan
 */

document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Logika Tab (Sekali Jalan / Pulang Pergi) ---
    const tabs = document.querySelectorAll('.tab-link');
    const returnField = document.querySelector('.return-field');

    if (returnField) {
        returnField.classList.add('hidden'); // Sembunyikan field 'Pulang' saat pertama kali dimuat
    }

    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');

                if (this.dataset.tab === 'return') {
                    returnField.classList.remove('hidden');
                } else {
                    returnField.classList.add('hidden');
                }
            });
        });
    }

    // --- 2. Variabel Global untuk Modal ---
    const modalOverlay = document.getElementById('modal-overlay');
    const passengerSelector = document.getElementById('passenger-selector');
    const passengerModal = document.getElementById('passenger-modal');
    const modalDoneBtn = document.getElementById('modal-done-btn');
    const passengerSummary = document.getElementById('passenger-summary');
    
    // Variabel spesifik untuk modal baru
    const dropdownSelect = document.querySelector('.dropdown-select');
    const dropdownOptions = document.querySelector('.dropdown-options');
    const selectedPassengerType = document.getElementById('selected-passenger-type');
    const modalSummary = document.getElementById('modal-summary');

    // Data untuk menyimpan hitungan
    let passengerCounts = {
        Remaja: 0,
        Dewasa: 1, // Default 1 Dewasa
        Lansia: 0
    };

    // --- 3. Fungsi Buka/Tutup Modal Utama ---
    function openPassengerModal(e) {
        if (e) e.preventDefault();
        if (passengerModal && modalOverlay) {
            passengerModal.style.display = 'block';
            modalOverlay.style.display = 'block';
            document.body.classList.add('menu-open');
            updateModalSummary(); // Perbarui ringkasan saat dibuka
        }
    }

    function closePassengerModal() {
        if (passengerModal && modalOverlay) {
            passengerModal.style.display = 'none';
            modalOverlay.style.display = 'none';
            document.body.classList.remove('menu-open');
            updateMainSummary(); // Perbarui ringkasan di widget utama
        }
    }
    
    if (passengerSelector) passengerSelector.addEventListener('click', openPassengerModal);
    if (modalDoneBtn) modalDoneBtn.addEventListener('click', closePassengerModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closePassengerModal);

    // --- 4. Logika Dropdown di dalam Modal ---
    if (dropdownSelect) {
        dropdownSelect.addEventListener('click', (e) => {
            e.stopPropagation(); // Hentikan event agar tidak menutup modal
            dropdownOptions.style.display = dropdownOptions.style.display === 'block' ? 'none' : 'block';
            dropdownSelect.classList.toggle('open');
        });

        dropdownOptions.querySelectorAll('div').forEach(option => {
            option.addEventListener('click', (e) => {
                // Hapus 'selected' dari semua
                dropdownOptions.querySelectorAll('div').forEach(opt => opt.classList.remove('selected'));
                // Tambah 'selected' ke yang diklik
                e.target.classList.add('selected');
                // Update teks
                selectedPassengerType.textContent = e.target.dataset.value;
                // Tutup dropdown
                dropdownOptions.style.display = 'none';
                dropdownSelect.classList.remove('open');
            });
        });

        // Tutup dropdown jika klik di luar
        document.addEventListener('click', () => {
            if (dropdownOptions) dropdownOptions.style.display = 'none';
            if (dropdownSelect) dropdownSelect.classList.remove('open');
        });
    }

    // --- 5. Logika Counter Penumpang ---
    const counters = document.querySelectorAll('.counter-group');
    counters.forEach(counter => {
        const type = counter.dataset.type;
        const btnPlus = counter.querySelector('.btn-plus');
        
        // Buat tombol minus secara dinamis
        const btnMinus = document.createElement('button');
        btnMinus.type = 'button';
        btnMinus.className = 'btn-counter btn-minus';
        btnMinus.textContent = '–';
        btnMinus.disabled = (type === 'Dewasa' && passengerCounts[type] === 1) || passengerCounts[type] === 0;
        counter.prepend(btnMinus); // Tambahkan tombol minus di awal

        btnPlus.addEventListener('click', (e) => {
            e.stopPropagation();
            passengerCounts[type]++;
            btnMinus.disabled = false;
            updateModalSummary();
        });

        btnMinus.addEventListener('click', (e) => {
            e.stopPropagation();
            if (passengerCounts[type] > 0) {
                // Batas bawah 'Dewasa' adalah 1
                if (type === 'Dewasa' && passengerCounts[type] === 1) return;
                
                passengerCounts[type]--;
                
                // Nonaktifkan tombol jika 0 (atau 1 untuk Dewasa)
                if (passengerCounts[type] === 0 || (type === 'Dewasa' && passengerCounts[type] === 1)) {
                    btnMinus.disabled = true;
                }
                updateModalSummary();
            }
        });
    });

    // --- 6. Fungsi Update Ringkasan (di dalam Modal) ---
    function updateModalSummary() {
        if (!modalSummary) return;
        modalSummary.innerHTML = ''; // Kosongkan ringkasan
        
        let total = 0;
        for (const [type, count] of Object.entries(passengerCounts)) {
            if (count > 0) {
                const row = document.createElement('div');
                row.className = 'summary-row';
                row.innerHTML = `<span>${type}</span> <span>${count}</span>`;
                modalSummary.appendChild(row);
                total += count;
            }
        }
        
        if (total === 0) {
            // Jika total 0 (seharusnya tidak terjadi jika Dewasa min 1)
            passengerCounts.Dewasa = 1; // Paksa kembali ke 1
            document.querySelector('.counter-group[data-type="Dewasa"] .btn-minus').disabled = true;
            updateModalSummary(); // Ulangi fungsi
        }
    }

    // --- 7. Fungsi Update Ringkasan (di Widget Utama) ---
    function updateMainSummary() {
        if (!passengerSummary) return;
        
        let total = 0;
        let summaryText = [];
        for (const [type, count] of Object.entries(passengerCounts)) {
            if (count > 0) {
                total += count;
                summaryText.push(`${count} ${type}`);
            }
        }
        
        if (total > 0) {
            passengerSummary.textContent = summaryText.join(', ');
        } else {
            passengerSummary.textContent = '1 Dewasa (26-59)';
        }
    }

});