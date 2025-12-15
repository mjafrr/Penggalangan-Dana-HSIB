document.addEventListener('DOMContentLoaded', () => {

    // =======================================================
    // --- 1. DATA PUSAT KAMPAINE (HANYA UBAH DI SINI) ---
    // =======================================================
    const campaignData = {
        collected: 17000000,
        target: 50000000,
        totalDonations: 189,
        timeLeft: '18 hari lagi',
        totalUpdates: 2,
        totalDisbursements: 0,
        initialAminCount: 10,
        
        // Rincian Penggunaan Dana
        expenses: [
            { item: 'Distribusi Logistik (Makanan, Air Bersih)', percentage: '50%' },
            { item: 'Bantuan Medis dan Evakuasi', percentage: '30%' },
            { item: 'Operasional dan Administrasi', percentage: '20%' }
        ],
        // Kabar Terbaru
        updates: [
            { date: '1 Des 2025', text: 'Tim berhasil menyalurkan 100 paket makanan di posko pengungsian A.' },
            { date: '30 Nov 2025', text: 'Proses evakuasi masih berlangsung, bantuan logistik sangat dibutuhkan.' }
        ],
        // Status Pencairan
        disbursement: {
            count: 0,
            status: 'Belum ada pencairan dana yang dilakukan untuk kampanye ini. Pencairan akan dilakukan setelah dana terkumpul mencapai target awal.'
        },
        // Status Fundraiser
        fundraiser: {
            count: 0,
            status: 'Belum ada fundraiser yang bergabung. Anda bisa menjadi fundraiser untuk kampanye ini!'
        },
        // Donatur (Contoh)
        donors: [
            { name: 'Sasa', amount: 25000, time: '4 menit yang lalu' },
            { name: 'Orang Baik', amount: 10000, time: '9 jam yang lalu' },
            { name: 'Anonim', amount: 50000, time: '1 hari yang lalu' }
        ]
    };
    // =======================================================
    
    // --- Elemen DOM ---
    const donationModal = document.getElementById('donationModal');
    const openModalButton = document.getElementById('openDonationModal');
    const closeModalButton = document.getElementById('closeModal');
    const modalDonationForm = document.getElementById('modalDonationForm');
    const modalAmountInput = document.getElementById('modalAmount');
    const modalPresetButtons = document.querySelectorAll('.modal-preset-amounts button');
    const aminButtons = document.querySelectorAll('.comment-actions .amin-button');
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    // --- Format Rupiah ---
    const formatRupiah = (number) => {
        return 'Rp' + number.toLocaleString('id-ID');
    };
    
    // =======================================================
    // --- 2. FUNGSI INISIALISASI DATA KE UI (TAMPILAN) ---
    // =======================================================
    const initializeData = () => {
        const percentage = (campaignData.collected / campaignData.target) * 100;

        document.getElementById('collectedAmount').textContent = formatRupiah(campaignData.collected);
        document.getElementById('targetAmount').textContent = formatRupiah(campaignData.target);
        document.getElementById('timeLeft').textContent = campaignData.timeLeft;
        
        // Progress Bar
        const progressBar = document.getElementById('progressBar');
        progressBar.style.width = `${Math.min(100, percentage)}%`; // Maksimum 100%
        
        // Stats Bar
        document.getElementById('totalDonations').textContent = campaignData.totalDonations;
        document.getElementById('totalUpdates').textContent = campaignData.totalUpdates;
        document.getElementById('totalDisbursements').textContent = campaignData.totalDisbursements;
        document.getElementById('donorCountHeader').textContent = campaignData.totalDonations;
        document.getElementById('initialAminCount').innerHTML = `**${campaignData.initialAminCount} orang** mengaminkan doa ini`;
        
        // Rincian Dana
        const expenseList = document.getElementById('expenseList');
        expenseList.innerHTML = campaignData.expenses.map(exp => 
            `<li>${exp.item}: <b>${exp.percentage}</b></li>`
        ).join('');
        
        // Kabar Terbaru
        const updateContent = document.getElementById('updateContent');
        updateContent.innerHTML = campaignData.updates.map(up => 
            `<p class="update-date"><b>Update ${up.date}:</b> ${up.text}</p>`
        ).join('');

        // Pencairan dan Fundraiser
        document.getElementById('disbursementStatus').textContent = campaignData.disbursement.status;
        document.getElementById('fundraiserStatus').textContent = campaignData.fundraiser.status;
        
        // List Donatur (Hanya 2-3 contoh yang ditampilkan)
        const donorListContent = document.getElementById('donorListContent');
        donorListContent.innerHTML = campaignData.donors.slice(0, 3).map(donor => `
            <div class="donation-entry">
                <img src="placeholder_avatar.png" alt="${donor.name}" class="donor-avatar">
                <div class="donor-details">
                    <p class="donor-name">${donor.name}</p>
                    <p class="donation-amount">Berdonasi sebesar <b>${formatRupiah(donor.amount)}</b></p>
                    <p class="donation-time">${donor.time}</p>
                </div>
            </div>
        `).join('') + `<p class="load-more-text">Lihat ${campaignData.totalDonations - campaignData.donors.length} donasi lainnya...</p>`;
    };
    
    // Panggil inisialisasi saat halaman dimuat
    initializeData();

    // =======================================================
    // --- 3. LOGIKA INTERAKSI (MODAL, ACCORDION, AAMIIN) ---
    // =======================================================

    // --- LOGIKA MODAL DONASI ---
    const closeDonationModal = () => {
        donationModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    openModalButton.addEventListener('click', () => {
        donationModal.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    });
    closeModalButton.addEventListener('click', closeDonationModal);
    donationModal.addEventListener('click', (e) => {
        if (e.target === donationModal) {
            closeDonationModal();
        }
    });

    // LOGIKA NOMINAL PRESET & INPUT
    modalPresetButtons.forEach(button => {
        button.addEventListener('click', () => {
            modalPresetButtons.forEach(btn => btn.classList.remove('selected'));
            modalAmountInput.value = button.getAttribute('data-amount');
            button.classList.add('selected');
        });
    });
    modalAmountInput.addEventListener('input', () => {
        modalPresetButtons.forEach(btn => btn.classList.remove('selected'));
    });
    
    // LOGIKA SIMULASI PEMBAYARAN FORM
    modalDonationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = parseInt(modalAmountInput.value);
        const name = document.getElementById('modalName').value.trim() || 'Anonim';
        const email = document.getElementById('modalEmail').value.trim();
        
        if (amount < 10000) {
            alert('Donasi minimal adalah Rp 10.000.');
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert('Format email tidak valid.');
            return;
        }

        // SIMULASI UPDATE DATA PUSAT DAN UI
        campaignData.collected += amount;
        campaignData.totalDonations += 1;
        
        alert(`🎉 Donasi Anda senilai ${formatRupiah(amount)} atas nama ${name} berhasil disimulasikan! Halaman akan diperbarui.`);
        
        // Panggil kembali initializeData untuk me-render data baru
        initializeData();
        
        closeDonationModal();
        modalDonationForm.reset();
        modalPresetButtons.forEach(btn => btn.classList.remove('selected'));
    });
    
    // --- LOGIKA ACCORDION (DROPDOWN) ---
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.closest('.accordion-item');
            const content = accordionItem.querySelector('.accordion-content');
            const arrow = accordionItem.querySelector('.arrow-icon');
            
            const isExpanded = content.classList.contains('expanded');

            // Tutup semua accordion yang terbuka
            document.querySelectorAll('.accordion-content.expanded').forEach(openContent => {
                if (openContent !== content) {
                    openContent.style.maxHeight = '0';
                    openContent.classList.remove('expanded');
                    openContent.previousElementSibling.querySelector('.arrow-icon').classList.remove('rotated');
                    openContent.style.paddingBottom = '0';
                }
            });

            // Toggle item yang diklik
            if (!isExpanded) {
                // Buka
                content.classList.add('expanded');
                arrow.classList.add('rotated');
                // Hitung tinggi konten untuk animasi
                const scrollHeight = content.scrollHeight;
                content.style.maxHeight = scrollHeight + 30 + 'px'; 
                content.style.paddingBottom = '15px';
            } else {
                // Tutup
                content.style.maxHeight = '0';
                content.classList.remove('expanded');
                arrow.classList.remove('rotated');
                content.style.paddingBottom = '0';
            }
        });
    });

    // --- LOGIKA TOMBOL 'AAMIIN' DINAMIS ---
    aminButtons.forEach(button => {
        button.addEventListener('click', () => {
            const span = button.parentElement.querySelector('.amin-count');
            let currentCount = parseInt(span.getAttribute('data-count'));
            
            if (button.classList.contains('active')) {
                button.classList.remove('active');
                currentCount = Math.max(0, currentCount - 1);
            } else {
                button.classList.add('active');
                currentCount += 1;
            }
            
            span.setAttribute('data-count', currentCount);
            span.innerHTML = `**${currentCount} orang** mengaminkan doa ini`;
            
            // Animasi ikon hati
            const heartIcon = button.querySelector('.fas.fa-heart');
            heartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                heartIcon.style.transform = 'scale(1)';
            }, 150);
        });
    });
});