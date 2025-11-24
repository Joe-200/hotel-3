document.addEventListener("DOMContentLoaded", () => {
  // your JS here


const audio = document.getElementById("bg-audio");
const muteBtn = document.getElementById("mute-btn");
const speakerIcon = document.getElementById("speaker-icon");

audio.volume = 0.15; // Optional low background volume

muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    speakerIcon.classList.toggle("muted", audio.muted);
});




        document.addEventListener('DOMContentLoaded', function () {

            // Preloader
            const preloader = document.querySelector('.preloader');
            setTimeout(function () {
                preloader.classList.add('hidden');
            }, 2000); // Kept your original 2s timeout

            // Header scroll effect
            window.addEventListener('scroll', function () {
                const header = document.getElementById('header-top');
                const scrollToTop = document.querySelector('.scroll-to-top');

                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }

                if (window.scrollY > 500) {
                    scrollToTop.classList.add('visible');
                } else {
                    scrollToTop.classList.remove('visible');
                }
            });

            

            // Scroll to top functionality
            document.querySelector('.scroll-to-top').addEventListener('click', function () {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            // Room slider functionality
            const roomsSlider = document.querySelector('.rooms-slider');
            if (roomsSlider) {
                const slides = roomsSlider.querySelectorAll('.slide');
                const prevBtn = roomsSlider.querySelector('.prev-btn');
                const nextBtn = roomsSlider.querySelector('.next-btn');
                const dots = roomsSlider.querySelectorAll('.slider-dot');
                let currentSlide = 0;

                function showSlide(n) {
                    slides.forEach(slide => slide.classList.remove('active'));
                    dots.forEach(dot => dot.classList.remove('active'));

                    currentSlide = (n + slides.length) % slides.length;

                    slides[currentSlide].classList.add('active');
                    dots[currentSlide].classList.add('active');
                }

                prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
                nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));

                dots.forEach((dot, index) => {
                    dot.addEventListener('click', () => showSlide(index));
                });

                // setInterval(() => showSlide(currentSlide + 1), 5000); // Commented out to prevent conflict with other sliders
            }


            // FAQ functionality
            const faqItems = document.querySelectorAll('.faq-item');

            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question');

                question.addEventListener('click', () => {
                    const currentlyActive = document.querySelector('.faq-item.active');
                    if (currentlyActive && currentlyActive !== item) {
                        currentlyActive.classList.remove('active');
                    }
                    item.classList.toggle('active');
                });
            });

            // Fade-in animation on scroll
            const fadeElements = document.querySelectorAll('.fade-in');

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, {
                threshold: 0.1
            });

            fadeElements.forEach(el => {
                observer.observe(el);
            });


            // Text effect for hero title
            const heroTitle = document.querySelector('.hero h1 span');

            if (heroTitle) {
                heroTitle.addEventListener('mouseover', () => {
                    heroTitle.style.letterSpacing = '3px';
                });

                heroTitle.addEventListener('mouseout', () => {
                    heroTitle.style.letterSpacing = '0.5px';
                });
            }

            // Parallax effect for hero section (REMOVED as it conflicts with video)
            // window.addEventListener('scroll', function () {
            //     const scrolled = window.pageYOffset;
            //     const hero = document.querySelector('.hero');
            //     if (hero) {
            //         hero.style.backgroundPositionY = -(scrolled * 0.2) + 'px';
            //     }
            // });

            // NEW JAVASCRIPT FOR ADDED FEATURES

            // User Profile Dropdown
            const userProfile = document.querySelector('.user-profile');
            if (userProfile) {
                userProfile.addEventListener('click', function (e) {
                    e.stopPropagation();
                    this.classList.toggle('active');
                });
            }

            // Close dropdown when clicking outside
            document.addEventListener('click', function () {
                if (userProfile && userProfile.classList.contains('active')) {
                    userProfile.classList.remove('active');
                }
            });

            // Modal functionality
            const loginModal = document.querySelector('.login-modal');
            const signupModal = document.querySelector('.signup-modal');
            const closeModalButtons = document.querySelectorAll('.close-modal');
            const loginLink = document.querySelector('.login-link');
            const signupLink = document.querySelector('.signup-link');
            const showLoginLinks = document.querySelectorAll('.show-login');
            const showSignupLinks = document.querySelectorAll('.show-signup');

            function openModal(modal) {
                if (modal) modal.classList.add('active');
            }

            function closeModal(modal) {
                if (modal) modal.classList.remove('active');
            }

            if (loginLink) {
                loginLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    openModal(loginModal);
                });
            }

            if (signupLink) {
                signupLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    openModal(signupModal);
                });
            }

            showLoginLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    closeModal(signupModal);
                    openModal(loginModal);
                });
            });

            showSignupLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    closeModal(loginModal);
                    openModal(signupModal);
                });
            });

            closeModalButtons.forEach(button => {
                button.addEventListener('click', () => {
                    closeModal(loginModal);
                    closeModal(signupModal);
                });
            });

            window.addEventListener('click', (e) => {
                if (e.target === loginModal) closeModal(loginModal);
                if (e.target === signupModal) closeModal(signupModal);
            });

            // Discover Hotel Slider
            const discoverSlider = document.querySelector('.discover-slider');
            if (discoverSlider) {
                const discoverSlides = discoverSlider.querySelectorAll('.discover-slide');
                const discoverPrevBtn = discoverSlider.querySelector('.discover-prev-btn');
                const discoverNextBtn = discoverSlider.querySelector('.discover-next-btn');
                const discoverDots = discoverSlider.querySelectorAll('.slider-dots .slider-dot');
                let currentDiscoverSlide = 0;

                function showDiscoverSlide(n) {
                    discoverSlides.forEach(slide => slide.classList.remove('active'));

                    currentDiscoverSlide = (n + discoverSlides.length) % discoverSlides.length;

                    discoverSlides[currentDiscoverSlide].classList.add('active');

                    discoverDots.forEach((dot, index) => {
                        dot.classList.toggle('active', index === currentDiscoverSlide);
                    });
                }

                discoverPrevBtn.addEventListener('click', () => showDiscoverSlide(currentDiscoverSlide - 1));
                discoverNextBtn.addEventListener('click', () => showDiscoverSlide(currentDiscoverSlide + 1));
                discoverDots.forEach((dot, i) => dot.addEventListener('click', () => showDiscoverSlide(i)));

                // setInterval(() => showDiscoverSlide(currentDiscoverSlide + 1), 5000); // Commented out
            }

            // Filter functionality
            const filterOptions = document.querySelectorAll('.filter-option');

            filterOptions.forEach(option => {
                option.addEventListener('click', function () {
                    filterOptions.forEach(opt => opt.classList.remove('active'));
                    this.classList.add('active');
                    const filterValue = this.getAttribute('data-filter');
                    console.log('Filtering by:', filterValue);
                });
            });

            // Gallery category filtering
            const galleryCategories = document.querySelectorAll('.gallery-category');

            galleryCategories.forEach(category => {
                category.addEventListener('click', function () {
                    galleryCategories.forEach(cat => cat.classList.remove('active'));
                    this.classList.add('active');
                    const categoryValue = this.getAttribute('data-category');
                    console.log('Filtering gallery by:', categoryValue);
                });
            });

            // NEW: Fairmont-style Swiper Slider Initialization
            if (typeof Swiper !== 'undefined') {
                new Swiper('.fairmont-slider', {
                    loop: true,
                    speed: 1200, // Slower, more elegant transition
                    autoplay: {
                        delay: 4000,
                        disableOnInteraction: false,
                    },
                    slidesPerView: 'auto',
                    centeredSlides: true,
                    spaceBetween: 0, // Adjust space between slides
                    grabCursor: true,
                });
            }

        }); // End of DOMContentLoaded

        // Translations object
        const translations = {
            en: {
                home: "HOME",
                rooms: "ROOMS",
                dining: "DINING",
                offers: "OFFERS",
                events: "EVENTS",
                gallery: "GALLERY",
                about: "ABOUT US",
                login: "Login",
                signup: "Sign Up",
                myProfile: "My Profile",
                bookings: "Bookings",
                logout: "Logout",
                luxuryRedefined: "Luxury Redefined",
                loginTitle: "Login to Your Account",
                emailLabel: "Email Address",
                passwordLabel: "Password",
                loginBtn: "Login",
                noAccount: "Don't have an account?",
                signupLink: "Sign Up",
                signupTitle: "Create Your Account",
                firstNameLabel: "First Name",
                lastNameLabel: "Last Name",
                confirmPasswordLabel: "Confirm Password",
                createAccountBtn: "Create Account",
                hasAccount: "Already have an account?",
                loginLink: "Login",
                heroTitle: "<span>Luxury</span> Redefined",
                heroDesc: "Experience unparalleled elegance and sophistication at Cairo's premier luxury destination",
                discoverWorld: "Discover Our World",
                checkin: "CHECK-IN",
                checkout: "CHECK-OUT",
                guests: "GUESTS",
                guest1a: "1 Adult",
                guest2a: "2 Adults",
                guest2a1c: "2 Adults, 1 Child",
                guest2a2c: "2 Adults, 2 Children",
                promo: "PROMO CODE",
                promoPlaceholder: "Optional",
                checkAvail: "Check Availability",
                checkRates: "Check Rates",
                elegantAccommodations: "Elegant Accommodations",
                elegantDesc: "Discover our collection of meticulously designed rooms and suites",
                deluxeSuite: "Deluxe Suite",
                deluxeSuiteDesc: "Indulge in breathtaking views from your private sanctuary, featuring a spacious living area and premium amenities.",
                exploreSuite: "Explore Suite",
                execKingRoom: "Executive King Room",
                execKingRoomDesc: "Experience refined luxury with our elegantly appointed Executive King Room, featuring a comfortable sitting area and premium amenities.",
                exploreRoom: "Explore Room",
                presidentialSuite: "Presidential Suite",
                presidentialSuiteDesc: "The epitome of luxury, our Presidential Suite offers expansive living spaces, a private dining room, and panoramic views of Cairo.",
                discoverHotel: "Discover Your Hotel",
                discoverHotelDesc: "Experience the exceptional amenities and services at Velvet Hotel",
                poolExperience: "Luxury Pool Experience",
                poolExperienceDesc: "Relax by our temperature-controlled outdoor pool with stunning city views and premium service.",
                learnMore: "Learn More",
                spaTitle: "Willow Stream Spa",
                spaDesc: "Escape to our luxurious spa for rejuvenating treatments and therapies designed to restore balance and vitality.",
                fitnessCenterTitle: "Fitness Center",
                fitnessCenterDesc: "Stay active during your stay with our state-of-the-art fitness equipment and personal training services.",
                loyaltyTitle: "Our Loyalty Program",
                loyaltyDesc: "Join our exclusive loyalty program and unlock a world of benefits.",
                silverTier: "Silver",
                coreBenefits: "Core Benefits",
                benefitMemberRates: "Exclusive member rates",
                benefitWifi: "Complimentary Wi-Fi",
                benefitPriorityCheckin: "Priority check-in line",
                benefitLateCheckout: "Late check-out upon availability",
                benefitMemberSupport: "Dedicated member support",
                benefitEarnPoints: "Earn points on stays & dining",
                joinNow: "Join Now",
                goldTier: "Gold",
                allSilverPlus: "All Silver benefits, plus:",
                benefitRoomUpgrade: "Room upgrade upon availability",
                benefitWelcomeAmenity: "Welcome amenity on arrival",
                benefitBonus25: "25% bonus points on all stays",
                benefitEarlyCheckin: "Early check-in upon availability",
                benefitWelcomeDrink: "A complimentary welcome drink",
                benefitPartnerOffers: "Exclusive partner offers",
                platinumTier: "Platinum",
                allGoldPlus: "All Gold benefits, plus:",
                benefitGuaranteedUpgrade: "Guaranteed room upgrade",
                benefitLoungeAccess: "Exclusive access to Executive Lounge",
                benefitBonus50: "50% bonus points on all stays",
                benefitBreakfast: "Complimentary daily breakfast",
                benefitSpaAccess: "Free access to spa facilities",
                benefitConcierge: "Personalized concierge service",
                galleryTitle: "Our Gallery",
                galleryDesc: "Explore the beauty and elegance of Velvet Hotel",
                catAll: "All",
                catRooms: "Rooms & Suites",
                catDining: "Dining",
                catAmenities: "Amenities",
                catEvents: "Events",
                grandLobby: "Grand Lobby",
                grandLobbyDesc: "Where elegance meets comfort.",
                deluxeRoom: "Deluxe Room",
                deluxeRoomDesc: "Your private sanctuary.",
                poolside: "Poolside",
                poolsideDesc: "Relax and unwind.",
                hotelExterior: "Hotel Exterior",
                hotelExteriorDesc: "A modern oasis.",
                fitnessCenterDescGallery: "Stay active during your stay.",
                fineDining: "Fine Dining",
                fineDiningDesc: "A culinary journey.",
                suiteBathroom: "Suite Bathroom",
                suiteBathroomDesc: "Luxury in every detail.",
                weddings: "Weddings",
                weddingsDesc: "Unforgettable moments.",
                paymentMethods: "Payment Methods",
                paymentMethodsDesc: "We accept a variety of payment options for your convenience",
                visa: "Visa",
                mastercard: "Mastercard",
                amex: "American Express",
                paypal: "PayPal",
                cash: "Cash",
                partnersTitle: "Our Partners",
                partnersDesc: "We collaborate with world-class brands to enhance your experience",
                guestExperiences: "Guest Experiences",
                guestExperiencesDesc: "Discover what our valued guests have to say about their stay at Velvet Hotel",
                review1: "Our stay at Velvet Hotel was absolutely exceptional. The attention to detail, impeccable service, and breathtaking views made our anniversary celebration truly unforgettable. We especially enjoyed the world-class dining experiences.",
                reviewer1Name: "Robert Johnson",
                reviewer1Location: "London, UK",
                review2: "The luxury spa experience was beyond compare. The therapists were highly skilled, and the facilities were pristine. Combined with the stunning pool area and attentive staff, this was the rejuvenating getaway we needed.",
                reviewer2Name: "Sarah Williams",
                reviewer2Location: "New York, USA",
                review3: "As a business traveler, I appreciate efficiency combined with luxury. Velvet Hotel delivered on both fronts. The executive lounge, meeting facilities, and high-speed internet made working a pleasure amidst the stunning surroundings.",
                reviewer3Name: "James Chen",
                reviewer3Location: "Singapore",
                faqTitle: "Frequently Asked Questions",
                faqDesc: "Find answers to common questions about your stay at Velvet Hotel",
                faq1q: "What time is check-in and check-out?",
                faq1a: "Check-in time is at 3:00 PM and check-out is at 12:00 PM. Early check-in and late check-out may be available upon request, subject to availability and additional charges.",
                faq2q: "Do you offer airport transportation?",
                faq2a: "Yes, we offer luxury airport transportation services. Please contact our concierge team at least 24 hours prior to your arrival to arrange this service. Additional charges apply.",
                faq3q: "Is the hotel suitable for business events?",
                faq3a: "Absolutely. We offer state-of-the-art meeting and event facilities with capacity for up to 500 guests. Our dedicated events team will ensure your business meeting or conference is executed flawlessly.",
                faq4q: "What dining options are available?",
                faq4a: "We offer multiple dining experiences including international cuisine at our main restaurant, authentic Vietnamese at Saigon, world-renowned Japanese at Nobu, and crafted cocktails at Bar 88 with stunning views.",
                faq5q: "Do you have facilities for children?",
                faq5a: "Yes, we are family-friendly. We offer children's activities, babysitting services, child-friendly menus, and connecting rooms for families. Please inform us of any specific needs when making your reservation.",
                faq6q: "What safety measures are in place?",
                faq6a: "Guest safety is our priority. We have 24-hour security, surveillance systems, in-room safes, and trained staff. We also follow all recommended health and safety protocols to ensure a safe environment for all guests.",
                highlightTitle: "<span> luxury</span>, where ancient wonders meet modern comfort.",
                highlightDesc: "Discover the heart of Cairo from the majestic heights of our 553 opulent rooms and suites, while indulging in a symphony of international flavors and exquisite local delicacies. Embark on an unforgettable journey to the awe-inspiring pyramids of Giza, or lose yourself in the tranquil embrace of a luxurious cruise .",
                unforgettableExp: "Unforgettable Experiences",
                unforgettableExpDesc: "Discover the exceptional amenities and services at Velvet Hotel",
                outdoorPool: "Outdoor Pool",
                outdoorPoolDesc: "Relax by our temperature-controlled outdoor pool with stunning city views and premium service.",
                journeyTitle: "Embark on a journey of extravagant delights",
                journeyDesc: "Our Velvet Hotel Heartists, with their flawless service, pride themselves on making your luxury stay in Cairo truly exceptional. Each of our guest rooms and suites is a private sanctuary, complete with Art Deco design elements and inspiring city views, while thoughtful amenities throughout the hotel range from a beauty salon to a fully equipped fitness center.",
                seeAllPhotos: "See All Photos",
                guestServices: "Guest Services",
                guestServicesDesc: "Exceptional amenities for the discerning traveler",
                guestServicesCardTitle: "GUEST SERVICES",
                guestServicesCardDesc: "Exceptional service tailored to your needs and preferences",
                mapContactsCardTitle: "MAP & CONTACTS",
                mapContactsCardDesc: "Find your way around Cairo with our personalized guidance",
                cateringCardTitle: "CATERING SERVICES",
                cateringCardDesc: "Exquisite dining experiences for every occasion and preference",
                happeningsTitle: "Happenings at Velvet Hotel",
                happeningsDesc: "Velvet Hotel is always buzzing with excitement! Our social calendar is packed with extravagant celebrations and community service events to make your holiday truly unforgettable.",
                summerEntertainment: "Summer Entertainment",
                summerEntertainmentDesc: "With daily local entertainment showcasing Egyptian nights with oriental vibes, experience summer on the banks at our 5-star hotel in Cairo.",
                contactUs: "Contact Us",
                contactUsDesc: "Get in touch with our team for reservations and inquiries",
                hotelLocation: "HOTEL LOCATION",
                address: "Address",
                addressValue: "Towers 2005 B, Corniche El Nil, Ramlet Beaulac 2466 CAIRO Egypt",
                parkingLot: "Parking Lot",
                parkingDetails: "Details",
                parkingIncluded: "Parking included",
                hotelContact: "HOTEL CONTACT",
                telephone: "Telephone",
                telValue: "+20 224619494",
                email: "Email",
                emailValue: "Velvet Hotel.reservations@Velvet Hotel.com",
                tollFree: "TOLL FREE ROOM RESERVATION",
                tollFreeValue: "+20 15 01692117",
                velvetHotel: "Velvet Hotel",
                footerAddr1: "Towers, 2005B Corniche El Nil",
                footerAddr2: "Cairo, Egypt",
                footerPhone: "+20 2 2461 9494",
                footerEmail: "cairo@Velvet Hotel.com",
                explore: "Explore",
                footerAccommodations: "Accommodations",
                footerDining: "Dining",
                footerSpa: "Spa & Wellness",
                footerMeetings: "Meetings & Events",
                footerOffers: "Special Offers",
                connect: "Connect With Us",
                facebook: "Facebook",
                instagram: "Instagram",
                twitter: "Twitter",
                linkedin: "LinkedIn",
                newsletter: "Newsletter",
                newsletterDesc: "Subscribe to our newsletter for exclusive offers and updates.",
                newsletterPlaceholder: "Your Email Address",
                subscribe: "Subscribe",
                copyright: "© 2023 Velvet Hotel. All Rights Reserved.",

                // NEW SLIDER TRANSLATIONS
                discoverMoments: "Discover Our Moments",
                discoverMomentsDesc: "A glimpse into the experiences that await you",
                sliderTitle1: "Timeless Elegance",
                sliderDesc1: "Discover our historic and beautifully restored lobby",
                sliderTitle2: "Luxury Suites",
                sliderDesc2: "Unmatched comfort and sophisticated design awaits",
                sliderTitle3: "Gourmet Dining",
                sliderDesc3: "A taste of perfection from our world-class chefs",
                sliderTitle4: "Relaxation Redefined",
                sliderDesc4: "Unwind by our serene and luxurious poolside",
                sliderTitle5: "Wellness Center",
                sliderDesc5: "Rejuvenate your body and mind at our fitness center"
            },
            ar: {
                home: "الرئيسية",
                rooms: "الغرف",
                dining: "المطاعم",
                offers: "العروض",
                events: "الفعاليات",
                gallery: "المعرض",
                about: "من نحن",
                login: "تسجيل الدخول",
                signup: "إنشاء حساب",
                myProfile: "ملفي الشخصي",
                bookings: "حجوزاتي",
                logout: "تسجيل الخروج",
                luxuryRedefined: "الفخامة معاد تعريفها",
                loginTitle: "تسجيل الدخول إلى حسابك",
                emailLabel: "البريد الإلكتروني",
                passwordLabel: "كلمة المرور",
                loginBtn: "تسجيل الدخول",
                noAccount: "ليس لديك حساب؟",
                signupLink: "إنشاء حساب",
                signupTitle: "إنشاء حسابك",
                firstNameLabel: "الاسم الأول",
                lastNameLabel: "اسم العائلة",
                confirmPasswordLabel: "تأكيد كلمة المرور",
                createAccountBtn: "إنشاء حساب",
                hasAccount: "هل لديك حساب بالفعل؟",
                loginLink: "تسجيل الدخول",
                heroTitle: "<span>الفخامة</span> مُعاد تعريفها",
                heroDesc: "اختبر أناقة لا مثيل لها في وجهة القاهرة الفاخرة الأولى",
                discoverWorld: "اكتشف عالمنا",
                checkin: "تسجيل الوصول",
                checkout: "تسجيل المغادرة",
                guests: "النزلاء",
                guest1a: "شخص بالغ واحد",
                guest2a: "شخصان بالغان",
                guest2a1c: "شخصان بالغان، طفل واحد",
                guest2a2c: "شخصان بالغان، طفلان",
                promo: "رمز العرض",
                promoPlaceholder: "اختياري",
                checkAvail: "التحقق من التوافر",
                checkRates: "تحقق من الأسعار",
                elegantAccommodations: "إقامات أنيقة",
                elegantDesc: "اكتشف مجموعتنا من الغرف والأجنحة المصممة بعناية",
                deluxeSuite: "جناح ديلوكس",
                deluxeSuiteDesc: "انغمس في إطلالات خلابة من ملاذك الخاص، الذي يضم منطقة معيشة واسعة ووسائل راحة فاخرة.",
                exploreSuite: "استكشف الجناح",
                execKingRoom: "غرفة كينج تنفيذية",
                execKingRoomDesc: "جرب الفخامة الراقية مع غرفتنا الكينج التنفيذية المعينة بأناقة، والتي تتميز بمنطقة جلوس مريحة ووسائل راحة ممتازة.",
                exploreRoom: "استكشف الغرفة",
                presidentialSuite: "الجناح الرئاسي",
                presidentialSuiteDesc: "مثال الفخامة، يوفر جناحنا الرئاسي مساحات معيشة واسعة وغرفة طعام خاصة وإطلالات بانورامية على القاهرة.",
                discoverHotel: "اكتشف فندقك",
                discoverHotelDesc: "جرب وسائل الراحة والخدمات الاستثنائية في فندق فيلفيت",
                poolExperience: "تجربة المسبح الفاخرة",
                poolExperienceDesc: "استرخ بجانب حمام السباحة الخارجي الذي يتم التحكم في درجة حرارته مع إطلالات خلابة على المدينة وخدمة ممتازة.",
                learnMore: "اعرف المزيد",
                spaTitle: "سبا ويلو ستريم",
                spaDesc: "اهرب إلى منتجعنا الصحي الفاخر للاستمتاع بعلاجات وعلاجات تجديد الشباب المصممة لاستعادة التوازن والحيوية.",
                fitnessCenterTitle: "مركز اللياقة البدنية",
                fitnessCenterDesc: "حافظ على نشاطك أثناء إقامتك من خلال أحدث معدات اللياقة البدنية وخدمات التدريب الشخصي.",
                loyaltyTitle: "برنامج الولاء الخاص بنا",
                loyaltyDesc: "انضم إلى برنامج الولاء الحصري الخاص بنا وافتح عالمًا من المزايا.",
                silverTier: "الفضية",
                coreBenefits: "المزايا الأساسية",
                benefitMemberRates: "أسعار حصرية للأعضاء",
                benefitWifi: "واي فاي مجاني",
                benefitPriorityCheckin: "طابور تسجيل وصول ذو أولوية",
                benefitLateCheckout: "تسجيل مغادرة متأخر حسب التوافر",
                benefitMemberSupport: "دعم مخصص للأعضاء",
                benefitEarnPoints: "اكسب نقاطًا على الإقامات وتناول الطعام",
                joinNow: "انضم الآن",
                goldTier: "الذهبية",
                allSilverPlus: "جميع مزايا الفئة الفضية، بالإضافة إلى:",
                benefitRoomUpgrade: "ترقية الغرفة حسب التوافر",
                benefitWelcomeAmenity: "هدية ترحيبية عند الوصول",
                benefitBonus25: "25٪ نقاط إضافية على جميع الإقامات",
                benefitEarlyCheckin: "تسجيل وصول مبكر حسب التوافر",
                benefitWelcomeDrink: "مشروب ترحيبي مجاني",
                benefitPartnerOffers: "عروض حصرية من الشركاء",
                platinumTier: "البلاتينية",
                allGoldPlus: "جميع مزايا الفئة الذهبية، بالإضافة إلى:",
                benefitGuaranteedUpgrade: "ترقية مضمونة للغرفة",
                benefitLoungeAccess: "دخول حصري إلى الصالة التنفيذية",
                benefitBonus50: "50٪ نقاط إضافية على جميع الإقامات",
                benefitBreakfast: "إفطار يومي مجاني",
                benefitSpaAccess: "دخول مجاني لمرافق السبا",
                benefitConcierge: "خدمة كونسيرج شخصية",
                galleryTitle: "معرض الصور",
                galleryDesc: "استكشف جمال وأناقة فندق فيلفيت",
                catAll: "الكل",
                catRooms: "الغرف والأجنحة",
                catDining: "المطاعم",
                catAmenities: "وسائل الراحة",
                catEvents: "الفعاليات",
                grandLobby: "البهو الكبير",
                grandLobbyDesc: "حيث تلتقي الأناقة بالراحة.",
                deluxeRoom: "غرفة ديلوكس",
                deluxeRoomDesc: "ملاذك الخاص.",
                poolside: "بجوار المسبح",
                poolsideDesc: "استرخِ وهدئ أعصابك.",
                hotelExterior: "واجهة الفندق",
                hotelExteriorDesc: "واحة عصرية.",
                fitnessCenterDescGallery: "حافظ على نشاطك أثناء إقامتك.",
                fineDining: "عشاء فاخر",
                fineDiningDesc: "رحلة طهي.",
                suiteBathroom: "حمام الجناح",
                suiteBathroomDesc: "الفخامة في كل تفصيلة.",
                weddings: "حفلات الزفاف",
                weddingsDesc: "لحظات لا تُنسى.",
                paymentMethods: "طرق الدفع",
                paymentMethodsDesc: "نقبل مجموعة متنوعة من خيارات الدفع لراحتك",
                visa: "فيزا",
                mastercard: "ماستركارد",
                amex: "أمريكان إكسبريس",
                paypal: "باي بال",
                cash: "نقداً",
                partnersTitle: "شركاؤنا",
                partnersDesc: "نتعاون مع علامات تجارية عالمية لتعزيز تجربتك",
                guestExperiences: "تجارب الضيوف",
                guestExperiencesDesc: "اكتشف ما يقوله ضيوفنا الكرام عن إقامتهم في فندق فيلفيت",
                review1: "كانت إقامتنا في فندق فيلفيت استثنائية بكل المقاييس. الاهتمام بالتفاصيل والخدمة التي لا تشوبها شائبة والمناظر الخلابة جعلت احتفالنا بالذكرى السنوية لا يُنسى حقًا. لقد استمتعنا بشكل خاص بتجارب تناول الطعام ذات المستوى العالمي.",
                reviewer1Name: "روبرت جونسون",
                reviewer1Location: "لندن، المملكة المتحدة",
                review2: "كانت تجربة السبا الفاخرة لا تضاهى. كان المعالجون على درجة عالية من المهارة، وكانت المرافق نقية. إلى جانب منطقة المسبح المذهلة والموظفين اليقظين، كانت هذه هي الإجازة المجددة التي كنا بحاجة إليها.",
                reviewer2Name: "سارة ويليامز",
                reviewer2Location: "نيويورك، الولايات المتحدة الأمريكية",
                review3: "كمسافر بغرض العمل، أقدر الكفاءة جنبًا إلى جنب مع الفخامة. لقد حقق فندق فيلفيت كلا الأمرين. جعلت الصالة التنفيذية ومرافق الاجتماعات والإنترنت عالي السرعة العمل متعة وسط المناطق المحيطة المذهلة.",
                reviewer3Name: "جيمس تشين",
                reviewer3Location: "سنغافورة",
                faqTitle: "الأسئلة الشائعة",
                faqDesc: "ابحث عن إجابات للأسئلة الشائعة حول إقامتك في فندق فيلفيت",
                faq1q: "ما هو وقت تسجيل الوصول والمغادرة؟",
                faq1a: "وقت تسجيل الوصول هو الساعة 3:00 مساءً وتسجيل المغادرة الساعة 12:00 ظهرًا. قد يكون تسجيل الوصول المبكر وتسجيل المغادرة المتأخر متاحين عند الطلب، حسب التوافر والرسوم الإضافية.",
                faq2q: "هل توفرون خدمة النقل من المطار؟",
                faq2a: "نعم، نحن نقدم خدمات نقل المطار الفاخرة. يرجى الاتصال بفريق الكونسيرج لدينا قبل 24 ساعة على الأقل من وصولك لترتيب هذه الخدمة. تطبق رسوم إضافية.",
                faq3q: "هل الفندق مناسب لفعاليات الأعمال؟",
                faq3a: "بالتأكيد. نحن نقدم أحدث مرافق الاجتماعات والفعاليات التي تتسع لما يصل إلى 500 ضيف. سيضمن فريق الفعاليات المخصص لدينا تنفيذ اجتماع عملك أو مؤتمرك بشكل لا تشوبه شائبة.",
                faq4q: "ما هي خيارات تناول الطعام المتاحة؟",
                faq4a: "نحن نقدم تجارب طعام متعددة بما في ذلك المأكولات العالمية في مطعمنا الرئيسي، والمأكولات الفيتنامية الأصيلة في سايغون، والمأكولات اليابانية المشهورة عالميًا في نوبو، والكوكتيلات المصنوعة يدويًا في بار 88 مع إطلالات خلابة.",
                faq5q: "هل لديكم مرافق للأطفال؟",
                faq5a: "نعم، نحن مناسبون للعائلات. نقدم أنشطة للأطفال، وخدمات مجالسة الأطفال، وقوائم طعام مناسبة للأطفال، وغرف متصلة للعائلات. يرجى إبلاغنا بأي احتياجات محددة عند إجراء الحجز.",
                faq6q: "ما هي إجراءات السلامة المتبعة؟",
                faq6a: "سلامة الضيوف هي أولويتنا. لدينا أمن على مدار 24 ساعة، وأنظمة مراقبة، وخزائن في الغرف، وموظفون مدربون. كما نتبع جميع بروتوكولات الصحة والسلامة الموصى بها لضمان بيئة آمنة لجميع الضيوف.",
                highlightTitle: "<span>الفخامة</span>، حيث تلتقي العجائب القديمة بالراحة الحديثة.",
                highlightDesc: "اكتشف قلب القاهرة من المرتفعات المهيبة لغرفنا وأجنحتنا الفخمة البالغ عددها 553، بينما تنغمس في سيمفونية من النكهات العالمية والأطباق المحلية الشهية. انطلق في رحلة لا تُنسى إلى أهرامات الجيزة المذهلة، أو استسلم للهدوء في رحلة بحرية فاخرة.",
                unforgettableExp: "تجارب لا تُنسى",
                unforgettableExpDesc: "اكتشف وسائل الراحة والخدمات الاستثنائية في فندق فيلفيت",
                outdoorPool: "المسبح الخارجي",
                outdoorPoolDesc: "استرخ بجانب حمام السباحة الخارجي الذي يتم التحكم في درجة حرارته مع إطلالات خلابة على المدينة وخدمة ممتازة.",
                journeyTitle: "انطلق في رحلة من المسرات الفخمة",
                journeyDesc: "يفخر فنانو القلب في فندق فيلفيت، بخدمتهم التي لا تشوبها شائبة، بجعل إقامتك الفاخرة في القاهرة استثنائية حقًا. كل غرفة من غرف الضيوف والأجنحة لدينا هي ملاذ خاص، مكتمل بعناصر تصميم آرت ديكو وإطلالات ملهمة على المدينة، بينما تتراوح وسائل الراحة المدروسة في جميع أنحاء الفندق من صالون تجميل إلى مركز لياقة بدنية مجهز بالكامل.",
                seeAllPhotos: "شاهد كل الصور",
                guestServices: "خدمات الضيوف",
                guestServicesDesc: "وسائل راحة استثنائية للمسافر المميز",
                guestServicesCardTitle: "خدمات الضيوف",
                guestServicesCardDesc: "خدمة استثنائية مصممة خصيصًا لاحتياجاتك وتفضيلاتك",
                mapContactsCardTitle: "الخريطة وجهات الاتصال",
                mapContactsCardDesc: "اعثر على طريقك حول القاهرة بإرشاداتنا الشخصية",
                cateringCardTitle: "خدمات التموين",
                cateringCardDesc: "تجارب طعام رائعة لكل مناسبة وتفضيل",
                happeningsTitle: "ما يحدث في فندق فيلفيت",
                happeningsDesc: "فندق فيلفيت يعج دائمًا بالإثارة! تقويمنا الاجتماعي مليء بالاحتفالات الفخمة وفعاليات خدمة المجتمع لجعل عطلتك لا تُنسى حقًا.",
                summerEntertainment: "ترفيه صيفي",
                summerEntertainmentDesc: "مع الترفيه المحلي اليومي الذي يعرض ليالي مصرية بأجواء شرقية، جرب الصيف على ضفاف فندقنا ذي الـ 5 نجوم في القاهرة.",
                contactUs: "اتصل بنا",
                contactUsDesc: "تواصل مع فريقنا للحجوزات والاستفسارات",
                hotelLocation: "موقع الفندق",
                address: "العنوان",
                addressValue: "أبراج 2005 ب، كورنيش النيل، رملة بولاق 2466 القاهرة مصر",
                parkingLot: "موقف السيارات",
                parkingDetails: "تفاصيل",
                parkingIncluded: "يشمل موقف السيارات",
                hotelContact: "الاتصال بالفندق",
                telephone: "الهاتف",
                telValue: "+20 224619494",
                email: "البريد الإلكتروني",
                emailValue: "Velvet Hotel.reservations@Velvet Hotel.com",
                tollFree: "حجز الغرف عبر الهاتف المجاني",
                tollFreeValue: "+20 15 01692117",
                velvetHotel: "فندق فيلفيت",
                footerAddr1: "أبراج، 2005ب كورنيش النيل",
                footerAddr2: "القاهرة، مصر",
                footerPhone: "+20 2 2461 9494",
                footerEmail: "cairo@Velvet Hotel.com",
                explore: "استكشف",
                footerAccommodations: "الإقامات",
                footerDining: "المطاعم",
                footerSpa: "السبا والعافية",
                footerMeetings: "الاجتماعات والفعاليات",
                footerOffers: "العروض الخاصة",
                connect: "تواصل معنا",
                facebook: "فيسبوك",
                instagram: "انستغرام",
                twitter: "تويتر",
                linkedin: "لينكد إن",
                newsletter: "النشرة الإخبارية",
                newsletterDesc: "اشترك في نشرتنا الإخبارية للحصول على عروض وتحديثات حصرية.",
                newsletterPlaceholder: "عنوان بريدك الإلكتروني",
                subscribe: "اشتراك",
                copyright: "© 2023 فندق فيلفيت. جميع الحقوق محفوظة.",

                // NEW SLIDER TRANSLATIONS
                discoverMoments: "اكتشف لحظاتنا",
                discoverMomentsDesc: "لمحة عن التجارب التي تنتظرك",
                sliderTitle1: "أناقة خالدة",
                sliderDesc1: "اكتشف ردهتنا التاريخية والمُرممة بشكل جميل",
                sliderTitle2: "أجنحة فاخرة",
                sliderDesc2: "راحة لا مثيل لها وتصميم متطور في انتظارك",
                sliderTitle3: "طعام شهي",
                sliderDesc3: "مذاق الكمال من طهاتنا العالميين",
                sliderTitle4: "استرخاء مُعاد تعريفه",
                sliderDesc4: "استرخ بجانب مسبحنا الهادئ والفاخر",
                sliderTitle5: "مركز العافية",
                sliderDesc5: "جدد شباب جسمك وعقلك في مركز اللياقة البدنية لدينا"
            }
        };

        let currentLanguage = "en";

        // Auto-detect browser language
        const userLang = navigator.language || navigator.userLanguage;
        if (userLang && translations[userLang.substring(0, 2)]) {
            currentLanguage = userLang.substring(0, 2);
            document.getElementById("language-select").value = currentLanguage;
        }

        function translate(key) {
            return translations[currentLanguage][key] || translations["en"][key] || key;
        }

        function updateUIForLanguage() {
            // Translate all elements with data-translate
            document.querySelectorAll('[data-translate]').forEach(element => {
                const key = element.getAttribute('data-translate');
                const translation = translate(key);
                if (translation) {
                    element.innerHTML = translation;
                }
            });

            // Translate placeholders
            document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
                const key = element.getAttribute('data-translate-placeholder');
                const translation = translate(key);
                if (translation) {
                    element.placeholder = translation;
                }
            });

            // Set document direction
            document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
            
            // Adjust header based on language
            const headerMain = document.querySelector('.header-main');
            if (currentLanguage === "ar") {
                headerMain.style.direction = 'rtl';
            } else {
                headerMain.style.direction = 'ltr';
            }
        }

        document.getElementById("language-select").addEventListener("change", function () {
            currentLanguage = this.value;
            updateUIForLanguage();
        });

        // Initial translation load
        updateUIForLanguage();
});
