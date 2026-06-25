document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-menu ul li a');
    const sections = document.querySelectorAll('section');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && menuToggle) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
        });
    });

    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                navLinks.forEach(item => item.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });

    const themeToggle = document.getElementById('themeToggle');
    const bodyElement = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        bodyElement.className = savedTheme;
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        bodyElement.className = prefersDark ? 'dark-mode' : 'light-mode';
        localStorage.setItem('theme', bodyElement.className);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (bodyElement.classList.contains('light-mode')) {
                bodyElement.classList.replace('light-mode', 'dark-mode');
                localStorage.setItem('theme', 'dark-mode');
                showToast('Tema Gelap Diaktifkan', true);
            } else {
                bodyElement.classList.replace('dark-mode', 'light-mode');
                localStorage.setItem('theme', 'light-mode');
                showToast('Tema Terang Diaktifkan', true);
            }
        });
    }

    function showToast(message, isSuccess = true) {
        let toast = document.getElementById('customToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'customToast';
            toast.style.position = 'fixed';
            toast.style.bottom = '30px';
            toast.style.left = '50%';
            toast.style.transform = 'translateX(-50%) translateY(100px)';
            toast.style.backgroundColor = 'var(--surface-color)';
            toast.style.color = 'var(--text-color)';
            toast.style.border = '1px solid var(--accent)';
            toast.style.padding = '12px 24px';
            toast.style.borderRadius = '30px';
            toast.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.25)';
            toast.style.zIndex = '3000';
            toast.style.opacity = '0';
            toast.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease';
            toast.style.display = 'flex';
            toast.style.alignItems = 'center';
            toast.style.gap = '10px';
            toast.style.fontWeight = '600';
            toast.style.fontSize = '14px';
            document.body.appendChild(toast);
        }
        
        toast.innerHTML = `<span>${isSuccess ? '🌲' : '⚠️'}</span> <span>${message}</span>`;
        
        setTimeout(() => {
            toast.style.transform = 'translateX(-50%) translateY(0)';
            toast.style.opacity = '1';
        }, 50);
        
        setTimeout(() => {
            toast.style.transform = 'translateX(-50%) translateY(100px)';
            toast.style.opacity = '0';
        }, 3000);
    }

    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabTarget = button.getAttribute('data-tab');
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            button.classList.add('active');
            const targetPane = document.getElementById(tabTarget);
            if (targetPane) targetPane.classList.add('active');
        });
    });

    const counterSection = document.getElementById('counter-section');
    const counters = document.querySelectorAll('.counter-number');
    let counterAnimated = false;

    const countUp = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const increment = target / 40;
            let currentVal = 0;

            const updateVal = () => {
                currentVal += increment;
                if (currentVal < target) {
                    counter.innerText = Math.ceil(currentVal);
                    setTimeout(updateVal, 30);
                } else {
                    counter.innerText = target;
                }
            };
            updateVal();
        });
    };

    if (counterSection && counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counterAnimated) {
                    countUp();
                    counterAnimated = true;
                }
            });
        }, { threshold: 0.5 });
        observer.observe(counterSection);
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(button => button.classList.remove('active'));
            btn.classList.add('active');
            
            const filterVal = btn.getAttribute('data-filter') ? btn.getAttribute('data-filter').toLowerCase().replace(/\s+/g, '') : '';

            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category') ? card.getAttribute('data-category').toLowerCase().replace(/\s+/g, '') : '';
                
                if (filterVal === 'all' || cardCategory === filterVal) {
                    card.style.setProperty('display', 'flex', 'important');
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1)';
                    card.style.animation = 'scaleUp 0.3s ease forwards';
                } else {
                    card.style.setProperty('display', 'none', 'important');
                }
            });
        });
    });

    const calcItem = document.getElementById('calc-item');
    const calcQty = document.getElementById('calc-qty');
    const calcDiscount = document.getElementById('calc-discount');
    const resBasePrice = document.getElementById('res-base-price');
    const resSubtotal = document.getElementById('res-subtotal');
    const resDiscount = document.getElementById('res-discount');
    const resTotal = document.getElementById('res-total');
    const btnOrderCalc = document.getElementById('btn-order-calc');

    const formatIDR = (num) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
    };

    const runCalculator = () => {
        if (!calcItem || !calcQty || !calcDiscount || !resBasePrice || !resSubtotal || !resDiscount || !resTotal) return;
        const selectedOption = calcItem.options[calcItem.selectedIndex];
        const basePrice = parseInt(selectedOption.getAttribute('data-price')) || 0;
        const qty = parseInt(calcQty.value) || 1;
        const discountRate = parseFloat(calcDiscount.value) || 0;

        const subtotal = basePrice * qty;
        const discountAmt = subtotal * discountRate;
        const total = subtotal - discountAmt;

        resBasePrice.innerText = formatIDR(basePrice);
        resSubtotal.innerText = formatIDR(subtotal);
        resDiscount.innerText = discountAmt > 0 ? `-${formatIDR(discountAmt)}` : formatIDR(0);
        resTotal.innerText = formatIDR(total);
    };

    if (calcItem) calcItem.addEventListener('change', runCalculator);
    if (calcQty) calcQty.addEventListener('input', runCalculator);
    if (calcDiscount) calcDiscount.addEventListener('change', runCalculator);

    const addButtons = document.querySelectorAll('.add-to-calc');
    addButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-name');
            if (calcItem && name) {
                for (let i = 0; i < calcItem.options.length; i++) {
                    const optionValue = calcItem.options[i].value;
                    if (optionValue.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(optionValue.toLowerCase())) {
                        calcItem.selectedIndex = i;
                        break;
                    }
                }
                runCalculator();
            }
            const calcSection = document.getElementById('calculator');
            if (calcSection) calcSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });

    if (btnOrderCalc) {
        btnOrderCalc.addEventListener('click', () => {
            const selectedOption = calcItem.options[calcItem.selectedIndex];
            if (!selectedOption || !selectedOption.value) {
                alert('Silakan pilih salah satu program/kegiatan terlebih dahulu.');
                return;
            }

            const itemName = selectedOption.value;
            const qty = calcQty.value;
            const isStudent = calcDiscount.value !== '0';
            const totalVal = resTotal.innerText;

            /* NOMOR HP UPDATE SESUAI PERMINTAAN USER */
            const phone = '62895333543399';
            let msgText = `Halo MAPALA Global, saya tertarik mendaftar kegiatan:\n\n` +
                          `- Program: *${itemName}*\n` +
                          `- Jumlah Peserta: *${qty} Orang*\n` +
                          `- Status: *${isStudent ? 'Mahasiswa Global (Diskon 15%)' : 'Umum'}*\n` +
                          `- Total Estimasi: *${totalVal}*\n\n` +
                          `Mohon dikonfirmasi pendaftarannya. Terima kasih!`;

            window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msgText)}`, '_blank');
        });
    }

    const defaultReviews = [
        { id: 1, name: "Budi Santoso", status: "Alumni Angkatan 2018", rating: 5, avatar: "🧗", comment: "Pengalaman yang mengubah hidup saya. Di sini saya belajar arti sebenarnya dari bertahan hidup, kepemimpinan, dan bagaimana menghargai alam. Solidaritasnya luar biasa!", date: "2026-05-15T08:30:00Z" },
        { id: 2, name: "Siti Aminah", status: "Anggota Aktif", rating: 4, avatar: "🏕️", comment: "Sebelum gabung, saya ragu bisa naik gunung. Tapi berkat pelatihan dan bimbingan senior di divisi Mountaineering, saya berhasil mencapai puncak pertama saya dengan aman.", date: "2026-06-02T10:15:00Z" },
        { id: 3, name: "Andi Wijaya", status: "Ketua Divisi Konservasi", rating: 5, avatar: "🥾", comment: "Bukan cuma soal naik gunung, tapi juga soal aksi nyata. Program tanam 1000 pohon tahun lalu adalah momen paling membanggakan buat saya selama jadi mahasiswa.", date: "2026-06-20T14:45:00Z" }
    ];

    let reviews = JSON.parse(localStorage.getItem('mapala_reviews'));
    if (!reviews || reviews.length === 0) {
        reviews = defaultReviews;
        localStorage.setItem('mapala_reviews', JSON.stringify(reviews));
    }

    const reviewsList = document.getElementById('reviewsList');
    const avgRatingNum = document.getElementById('avgRatingNum');
    const avgRatingStars = document.getElementById('avgRatingStars');
    const totalReviewsCount = document.getElementById('totalReviewsCount');
    const liveReviewForm = document.getElementById('liveReviewForm');
    const starRatingInput = document.getElementById('starRatingInput');
    const selectedRatingInput = document.getElementById('selectedRating');
    const reviewSort = document.getElementById('reviewSort');

    function renderReviews() {
        if (!reviewsList) return;
        const sortBy = reviewSort ? reviewSort.value : 'newest';
        let sortedReviews = [...reviews];

        if (sortBy === 'newest') {
            sortedReviews.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else if (sortBy === 'highest') {
            sortedReviews.sort((a, b) => b.rating - a.rating || new Date(b.date) - new Date(a.date));
        } else if (sortBy === 'lowest') {
            sortedReviews.sort((a, b) => a.rating - b.rating || new Date(b.date) - new Date(a.date));
        }

        reviewsList.innerHTML = '';
        sortedReviews.forEach(review => {
            const dateFormatted = new Date(review.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
            let starsHTML = '';
            for (let i = 1; i <= 5; i++) {
                starsHTML += i <= review.rating ? '<span style="color: var(--star-color);">★</span>' : '<span style="color: var(--text-muted); opacity: 0.3;">★</span>';
            }
            let photoHTML = review.photo ? `<div class="review-card-photo-container"><img src="${review.photo}" alt="Foto ulasan" class="review-card-photo"></div>` : '';

            const card = document.createElement('div');
            card.className = 'review-card';
            card.innerHTML = `
                <div class="review-card-header">
                    <div class="review-card-avatar">${review.avatar || '🧗'}</div>
                    <div class="review-card-user-info"><h4>${review.name}</h4><span>${review.status}</span></div>
                    <div class="review-card-rating">${starsHTML}</div>
                </div>
                <p class="review-card-comment">"${review.comment}"</p>
                ${photoHTML}
                <div class="review-card-date">${dateFormatted}</div>
            `;
            reviewsList.appendChild(card);
        });

        const totalCount = reviews.length;
        let sum = 0;
        reviews.forEach(r => sum += r.rating);
        const average = totalCount > 0 ? (sum / totalCount).toFixed(1) : 0.0;

        if (avgRatingNum) avgRatingNum.textContent = average;
        if (totalReviewsCount) totalReviewsCount.textContent = `Berdasarkan ${totalCount} ulasan`;

        if (avgRatingStars) {
            avgRatingStars.innerHTML = '';
            for (let i = 1; i <= 5; i++) {
                const starSpan = document.createElement('span');
                starSpan.textContent = '★';
                if (i <= Math.round(parseFloat(average))) {
                    starSpan.style.color = 'var(--star-color)';
                } else {
                    starSpan.style.color = 'var(--text-muted)';
                    starSpan.style.opacity = '0.3';
                }
                avgRatingStars.appendChild(starSpan);
            }
        }
    }

    if (starRatingInput && selectedRatingInput) {
        const starBtns = starRatingInput.querySelectorAll('.star-btn');
        starBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const ratingVal = parseInt(btn.getAttribute('data-rating'));
                selectedRatingInput.value = ratingVal;
                starBtns.forEach(star => {
                    if (parseInt(star.getAttribute('data-rating')) <= ratingVal) {
                        star.classList.add('active');
                    } else {
                        star.classList.remove('active');
                    }
                });
            });
        });
    }

    if (reviewSort) reviewSort.addEventListener('change', renderReviews);

    if (liveReviewForm) {
        liveReviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('reviewerName').value.trim();
            const status = document.getElementById('reviewerStatus').value.trim();
            const comment = document.getElementById('reviewerComment').value.trim();
            const rating = parseInt(selectedRatingInput.value) || 5;
            const selectedAvatarRadio = document.querySelector('input[name="avatar"]:checked');
            const avatar = selectedAvatarRadio ? selectedAvatarRadio.value : '🧗';
            const photoInput = document.getElementById('reviewPhoto');

            if (!name || !status || !comment) {
                showToast('Semua kolom form wajib diisi!', false);
                return;
            }

            const commitReview = (photoData = '') => {
                reviews.unshift({ id: Date.now(), name, status, rating, avatar, comment, photo: photoData, date: new Date().toISOString() });
                localStorage.setItem('mapala_reviews', JSON.stringify(reviews));
                renderReviews();
                showToast('Ulasan Anda berhasil dikirim secara live!', true);
                liveReviewForm.reset();
            };

            if (photoInput && photoInput.files && photoInput.files[0]) {
                const file = photoInput.files[0];
                if (file.size > 1024 * 1024) {
                    showToast('Ukuran foto maksimal 1MB!', false);
                    return;
                }
                const reader = new FileReader();
                reader.onload = (evt) => commitReview(evt.target.result);
                reader.readAsDataURL(file);
            } else {
                commitReview('');
            }
        });
    }

    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const faqAnswer = question.nextElementSibling;
            const isActive = faqItem.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                const ans = item.querySelector('.faq-answer');
                if (ans) ans.style.maxHeight = null;
            });

            if (!isActive && faqItem && faqAnswer) {
                faqItem.classList.add('active');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            }
        });
    });

    const gFilterButtons = document.querySelectorAll('.g-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    gFilterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            gFilterButtons.forEach(button => button.classList.remove('active'));
            btn.classList.add('active');
            const filterVal = btn.getAttribute('data-gfilter');

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (filterVal === 'all' || itemCategory === filterVal) {
                    item.style.display = 'block';
                    item.style.animation = 'scaleUp 0.35s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');

    document.body.addEventListener('click', (e) => {
        const item = e.target.closest('.gallery-item') || e.target.closest('.review-card-photo-container');
        if (item) {
            const img = item.tagName === 'IMG' ? item : item.querySelector('img');
            if (img && lightboxImg) {
                lightboxImg.src = img.src;
                if (lightboxCaption) {
                    const infoH4 = item.querySelector('.gallery-info h4');
                    const infoP = item.querySelector('.gallery-info p');
                    if (infoH4 && infoP) {
                        lightboxCaption.innerHTML = `<strong>${infoH4.innerText}</strong><br>${infoP.innerText}`;
                    } else {
                        lightboxCaption.textContent = img.alt || 'Dokumentasi Petualangan';
                    }
                }
                if (lightbox) lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }
    });

    const closeLightbox = () => {
        if (lightbox) lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-container')) closeLightbox();
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            let isValid = true;

            if (!nameInput || nameInput.value.trim() === '') {
                const err = document.getElementById('nameError');
                if (err) err.style.display = 'block';
                isValid = false;
            } else {
                const err = document.getElementById('nameError');
                if (err) err.style.display = 'none';
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput || !emailPattern.test(emailInput.value.trim())) {
                const err = document.getElementById('emailError');
                if (err) err.style.display = 'block';
                isValid = false;
            } else {
                const err = document.getElementById('emailError');
                if (err) err.style.display = 'none';
            }

            if (!messageInput || messageInput.value.trim() === '') {
                const err = document.getElementById('messageError');
                if (err) err.style.display = 'block';
                isValid = false;
            } else {
                const err = document.getElementById('messageError');
                if (err) err.style.display = 'none';
            }

            if (isValid) {
                showToast('Pesan Anda berhasil dikirim secara live!', true);
                contactForm.reset();
            }
        });
    }

    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    const animatedElements = document.querySelectorAll('.fade-in-scroll');
    if (animatedElements.length > 0) {
        const scrollAnimateObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    scrollAnimateObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

        animatedElements.forEach(element => scrollAnimateObserver.observe(element));
    }

    renderReviews();
});