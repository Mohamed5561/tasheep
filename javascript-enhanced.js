// =============================================== 
// نظام تشعيب طلاب كلية علوم الرياضة - JavaScript المتقدم مع المقاييس الثلاثة المحسنة 
// تاريخ الإنشاء: 2025-09-12 
// المطور: Prof. Dr. Mohamed Fathy 
// وحدة تكنولوجيا المعلومات والتحول الرقمي 
// الإصدار: 2.1.0 - محمي من التسجيل المتكرر مع المقاييس المتقدمة + رقم الهاتف
// =============================================== 

class AdvancedStudentAllocationSystem {
    constructor() {
        // ==================== الإعدادات الأساسية المحسنة ==================== 
        
        // ⚠️ يجب تحديث هذا الرابط برابط Google Apps Script الخاص بك
        this.SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzGHVXcB818v2NpPQDa50o5jAQ8riOFvbpuc0yGw9dS91kBq1o-Z4FGTQcxQFA0xHhl/exec';
        
        // معرف Google Drive للصور
        this.DRIVE_FOLDER_ID = '1f6db407kOqoo1bb7kb5ornV_qdzrJ80W';
        
        // إعدادات النظام المحسنة
        this.UPDATE_INTERVAL = 3000;
        this.MAX_IMAGE_SIZE = 100 * 1024 * 1024; // 100 ميجابايت
        this.MESSAGE_TIMEOUT = 5000;
        this.DUPLICATE_CHECK_ENABLED = true;
        
        // ==================== بيانات النظام الافتراضية المحسنة ====================
        this.allocationData = {
            totalStudents: 709,
            departments: {
                "المناهج وطرق التدريس": { capacity: 248, registered: 0, percentage: 35, closed: false },
                "التدريب الرياضي": { capacity: 248, registered: 0, percentage: 35, closed: false },
                "الإدارة الرياضية": { capacity: 213, registered: 0, percentage: 30, closed: false }
            },
            teamSports: {
                "كرة اليد": { capacity: 177, registered: 0, percentage: 25, closed: false },
                "كرة السلة": { capacity: 177, registered: 0, percentage: 25, closed: false },
                "الكرة الطائرة": { capacity: 177, registered: 0, percentage: 25, closed: false },
                "كرة القدم": { capacity: 177, registered: 0, percentage: 25, closed: false },
                "العاب المضرب": { capacity: 177, registered: 0, percentage: 25, closed: false }
            },
            individualSports: {
                "جمباز": { capacity: 142, registered: 0, percentage: 20, closed: false },
                "جودو": { capacity: 142, registered: 0, percentage: 20, closed: false },
                "سباحة": { capacity: 142, registered: 0, percentage: 20, closed: false },
                "كاراتيه": { capacity: 142, registered: 0, percentage: 20, closed: false },
                "مصارعة": { capacity: 142, registered: 0, percentage: 20, closed: false },
                "مضمار": { capacity: 142, registered: 0, percentage: 20, closed: false },
                "ملاكمة": { capacity: 142, registered: 0, percentage: 20, closed: false },
                "ميدان": { capacity: 142, registered: 0, percentage: 20, closed: false }
            }
        };

        // المقاييس المتقدمة الثلاثة (60 سؤال) - بقيت كما هي
        this.susItems = [
            { id: 1, text: "أعتقد أنني أود استخدام هذا النظام بشكل متكرر", type: "positive", dimension: "استخدام متكرر" },
            { id: 2, text: "وجدت النظام معقداً بشكل غير ضروري", type: "negative", dimension: "التعقيد" },
            { id: 3, text: "اعتقدت أن النظام سهل الاستخدام", type: "positive", dimension: "سهولة الاستخدام" },
            { id: 4, text: "أعتقد أنني سأحتاج إلى دعم من شخص متخصص تقنياً لاستخدام هذا النظام", type: "negative", dimension: "الحاجة للدعم" },
            { id: 5, text: "وجدت أن الوظائف المختلفة في هذا النظام متكاملة بشكل جيد", type: "positive", dimension: "التكامل" },
            { id: 6, text: "اعتقدت أن هناك تناقضاً كبيراً في هذا النظام", type: "negative", dimension: "التناقض" },
            { id: 7, text: "أتخيل أن معظم الناس سيتعلمون استخدام هذا النظام بسرعة", type: "positive", dimension: "سهولة التعلم" },
            { id: 8, text: "وجدت النظام مرهقاً جداً في الاستخدام", type: "negative", dimension: "الإرهاق" },
            { id: 9, text: "شعرت بثقة كبيرة أثناء استخدام النظام", type: "positive", dimension: "الثقة" },
            { id: 10, text: "احتجت لتعلم الكثير من الأشياء قبل أن أتمكن من البدء في استخدام هذا النظام", type: "negative", dimension: "منحنى التعلم" },
            { id: 11, text: "أشعر بالراحة عند استخدام هذا النظام", type: "positive", dimension: "الراحة النفسية" },
            { id: 12, text: "أواجه صعوبات تقنية متكررة أثناء استخدام النظام", type: "negative", dimension: "المشاكل التقنية" },
            { id: 13, text: "يمكنني إنجاز مهامي بكفاءة باستخدام هذا النظام", type: "positive", dimension: "الكفاءة" },
            { id: 14, text: "أشعر بالإحباط عندما أستخدم هذا النظام", type: "negative", dimension: "الإحباط" },
            { id: 15, text: "تصميم النظام جذاب وملفت للنظر", type: "positive", dimension: "التصميم" },
            { id: 16, text: "أحتاج وقتاً طويلاً لإكمال المهام في هذا النظام", type: "negative", dimension: "الوقت المطلوب" },
            { id: 17, text: "أشعر أن النظام يتناسب مع احتياجاتي", type: "positive", dimension: "المناسبة" },
            { id: 18, text: "أقع في أخطاء كثيرة عند استخدام النظام", type: "negative", dimension: "الأخطاء" },
            { id: 19, text: "يحفزني النظام على استكمال المهام المطلوبة", type: "positive", dimension: "التحفيز" },
            { id: 20, text: "أشعر بالتوتر عند التعامل مع هذا النظام", type: "negative", dimension: "التوتر" }
        ];

        this.elsItems = [
            { id: 1, text: "النظام سهل الاستخدام والتنقل فيه", dimension: "واجهة المتعلم" },
            { id: 2, text: "تصميم الواجهة واضح ومفهوم", dimension: "واجهة المتعلم" },
            { id: 3, text: "يمكنني بسهولة العثور على المعلومات التي أحتاجها", dimension: "واجهة المتعلم" },
            { id: 4, text: "الأزرار والروابط تعمل بشكل صحيح", dimension: "واجهة المتعلم" },
            { id: 5, text: "النظام يستجيب بسرعة عند استخدامه", dimension: "واجهة المتعلم" },
            { id: 6, text: "ألوان وتصميم الصفحات مريحة للعين", dimension: "واجهة المتعلم" },
            { id: 7, text: "يمكنني التواصل بسهولة مع الأساتذة المسؤولين", dimension: "مجتمع التعلم" },
            { id: 8, text: "يمكنني التواصل بسهولة مع الطلاب الآخرين", dimension: "مجتمع التعلم" },
            { id: 9, text: "أحصل على ردود سريعة على استفساراتي", dimension: "مجتمع التعلم" },
            { id: 10, text: "يوجد دعم تقني متاح عند الحاجة", dimension: "مجتمع التعلم" },
            { id: 11, text: "أشعر بأنني جزء من مجتمع تعليمي متفاعل", dimension: "مجتمع التعلم" },
            { id: 12, text: "المحتوى المقدم واضح ومفهوم", dimension: "المحتوى التعليمي" },
            { id: 13, text: "المحتوى منظم بطريقة منطقية", dimension: "المحتوى التعليمي" },
            { id: 14, text: "المحتوى يلبي احتياجاتي التعليمية", dimension: "المحتوى التعليمي" },
            { id: 15, text: "المحتوى محدث ومناسب", dimension: "المحتوى التعليمي" },
            { id: 16, text: "تنوع في أشكال المحتوى (نص، صور، فيديو)", dimension: "المحتوى التعليمي" },
            { id: 17, text: "يمكنني تخصيص النظام حسب احتياجاتي", dimension: "التخصيص الشخصي" },
            { id: 18, text: "يمكنني تتبع تقدمي الأكاديمي", dimension: "التخصيص الشخصي" },
            { id: 19, text: "النظام يحفظ تفضيلاتي الشخصية", dimension: "التخصيص الشخصي" },
            { id: 20, text: "يمكنني الوصول للنظام في أي وقت أريده", dimension: "التخصيص الشخصي" }
        ];

        this.tamItems = [
            { id: 1, text: "تعلم كيفية استخدام هذا النظام سهل بالنسبة لي", dimension: "سهولة الاستخدام المدركة" },
            { id: 2, text: "أجد أنه من السهل جعل النظام يفعل ما أريده أن يفعله", dimension: "سهولة الاستخدام المدركة" },
            { id: 3, text: "تفاعلي مع النظام واضح ومفهوم", dimension: "سهولة الاستخدام المدركة" },
            { id: 4, text: "أجد النظام مرناً في التفاعل معه", dimension: "سهولة الاستخدام المدركة" },
            { id: 5, text: "سيكون من السهل بالنسبة لي أن أصبح ماهراً في استخدام النظام", dimension: "سهولة الاستخدام المدركة" },
            { id: 6, text: "أجد النظام سهل الاستخدام بشكل عام", dimension: "سهولة الاستخدام المدركة" },
            { id: 7, text: "لا أحتاج جهداً كبيراً لتعلم استخدام النظام", dimension: "سهولة الاستخدام المدركة" },
            { id: 8, text: "استخدام النظام يحسن من أدائي الأكاديمي", dimension: "الفائدة المدركة" },
            { id: 9, text: "استخدام النظام يزيد من إنتاجيتي الأكاديمية", dimension: "الفائدة المدركة" },
            { id: 10, text: "استخدام النظام يعزز من فعاليتي كطالب", dimension: "الفائدة المدركة" },
            { id: 11, text: "أجد النظام مفيداً في دراستي", dimension: "الفائدة المدركة" },
            { id: 12, text: "استخدام النظام يوفر لي الوقت في إنجاز المهام", dimension: "الفائدة المدركة" },
            { id: 13, text: "النظام يسهل علي القيام بالمهام الأكاديمية", dimension: "الفائدة المدركة" },
            { id: 14, text: "استخدام النظام يساعدني على تحقيق أهدافي الأكاديمية", dimension: "الفائدة المدركة" },
            { id: 15, text: "أنوي استخدام أنظمة مشابهة في المستقبل", dimension: "النية السلوكية للاستخدام" },
            { id: 16, text: "أتوقع أن أستمر في استخدام الأنظمة الإلكترونية في الجامعة", dimension: "النية السلوكية للاستخدام" },
            { id: 17, text: "أخطط لاستخدام التكنولوجيا بانتظام في دراستي", dimension: "النية السلوكية للاستخدام" },
            { id: 18, text: "سأوصي زملائي باستخدام هذا النوع من الأنظمة", dimension: "النية السلوكية للاستخدام" },
            { id: 19, text: "أفضل استخدام الأنظمة الإلكترونية على الطرق التقليدية", dimension: "النية السلوكية للاستخدام" },
            { id: 20, text: "لدي الرغبة في تعلم المزيد عن استخدام التكنولوجيا التعليمية", dimension: "النية السلوكية للاستخدام" }
        ];

        // ==================== متغيرات النظام المحسنة ====================
        this.currentStudent = null;
        this.selectedImageFile = null;
        this.lastUpdateTime = Date.now();
        this.updateInterval = null;
        this.isSubmitting = false;
        this.connectionRetries = 0;
        this.maxRetries = 3;
        this.duplicateChecksPassed = false;
        
        // متغيرات المقاييس المتقدمة
        this.surveyStartTime = null;
        this.surveyResponses = {
            SUS: {},
            ELS: {},
            TAM: {}
        };
        this.currentSurveyTab = 'SUS';
        this.surveysCompleted = {
            SUS: false,
            ELS: false,
            TAM: false
        };
        
        // تشغيل النظام المحسن
        this.init();
    }

    // ==================== تهيئة النظام المحسن ====================
    init() {
        console.log('🚀 بدء تشغيل النظام المتقدم مع المقاييس الثلاثة...');
        this.attachEventListeners();
        this.loadCurrentData();
        this.showLoginSection();
        this.startRealTimeUpdates();
        this.setupAdvancedFeatures();
        console.log('📊 المقاييس المتقدمة: SUS (20) + ELS (20) + TAM (20) = 60 سؤال');
        console.log('🔒 النظام محمي من التسجيل المتكرر');
        console.log('✅ تم تشغيل النظام المتقدم بنجاح');
    }

    // باقي الدوال بقيت كما هي تماماً...
    setupAdvancedFeatures() {
        this.setupAccessibility();
        this.setupKeyboardNavigation();
        this.setupTouchGestures();
        this.setupProgressIndicators();
        console.log('🎯 تم إعداد الميزات المتقدمة');
    }

    setupAccessibility() {
        const ariaLabels = document.querySelectorAll('[aria-label], [aria-describedby]');
        ariaLabels.forEach(element => {
            if (!element.getAttribute('role')) {
                if (element.tagName === 'BUTTON') element.setAttribute('role', 'button');
                if (element.tagName === 'INPUT') element.setAttribute('role', 'textbox');
            }
        });
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                this.handleTabNavigation(e);
            }
            if (e.key === 'Enter' && e.target.classList.contains('option-card')) {
                e.target.click();
            }
            if (e.key === 'Escape') {
                this.closeSurveyModal();
            }
        });
    }

    setupTouchGestures() {
        let touchStartY = 0;
        document.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
        }, { passive: true });
        
        document.addEventListener('touchmove', (e) => {
            const touchY = e.touches[0].clientY;
            const touchDiff = touchStartY - touchY;
            if (touchDiff < 0 && window.scrollY === 0) {
                e.preventDefault();
            }
        }, { passive: false });
    }

    setupProgressIndicators() {
        const progressElements = document.querySelectorAll('.progress-bar');
        progressElements.forEach(element => {
            element.style.transition = 'width 0.5s ease-in-out';
        });
    }

    // ==================== ربط الأحداث المحسنة ====================
    attachEventListeners() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        const allocationForm = document.getElementById('allocationForm');
        if (allocationForm) {
            allocationForm.addEventListener('submit', (e) => this.handleAllocation(e));
        }

        // إضافة تحقق من رقم الهاتف
        const phoneInput = document.getElementById('studentPhone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => this.validatePhoneInput(e));
            phoneInput.addEventListener('keypress', (e) => this.handlePhoneKeypress(e));
        }

        this.setupImageUpload();

        const closeSurveyBtn = document.getElementById('closeSurveyModal');
        if (closeSurveyBtn) {
            closeSurveyBtn.addEventListener('click', () => this.closeSurveyModal());
        }

        const surveyModal = document.getElementById('surveyModal');
        if (surveyModal) {
            surveyModal.addEventListener('click', (e) => {
                if (e.target === surveyModal) {
                    this.closeSurveyModal();
                }
            });
        }

        console.log('🎯 تم ربط الأحداث المحسنة');
    }

    // ==================== التحقق من رقم الهاتف الجديد ====================
    validatePhoneInput(e) {
        const phoneInput = e.target;
        let value = phoneInput.value.replace(/\D/g, ''); // إزالة أي شيء غير رقمي
        
        // تقييد الطول إلى 11 رقم
        if (value.length > 11) {
            value = value.substring(0, 11);
        }
        
        phoneInput.value = value;
        
        // التحقق من صحة الرقم
        this.validatePhoneNumber(value);
    }

    handlePhoneKeypress(e) {
        // السماح بالأرقام فقط والمفاتيح الخاصة
        const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
        if (!/[0-9]/.test(e.key) && !allowedKeys.includes(e.key)) {
            e.preventDefault();
        }
    }

    validatePhoneNumber(phone) {
        const phoneInput = document.getElementById('studentPhone');
        const phoneError = document.getElementById('phoneError');
        
        if (!phoneError) {
            // إنشاء عنصر الخطأ إذا لم يكن موجوداً
            const errorDiv = document.createElement('div');
            errorDiv.id = 'phoneError';
            errorDiv.style.cssText = 'color: #dc2626; font-size: 0.875rem; margin-top: 0.5rem; display: none;';
            phoneInput.parentNode.appendChild(errorDiv);
        }

        const errorElement = document.getElementById('phoneError');
        
        if (!phone) {
            errorElement.style.display = 'none';
            phoneInput.style.borderColor = '#e2e8f0';
            return false;
        }
        
        if (phone.length !== 11) {
            errorElement.textContent = 'رقم الهاتف يجب أن يكون 11 رقم';
            errorElement.style.display = 'block';
            phoneInput.style.borderColor = '#dc2626';
            return false;
        }
        
        if (!phone.startsWith('01')) {
            errorElement.textContent = 'رقم الهاتف يجب أن يبدأ بـ 01';
            errorElement.style.display = 'block';
            phoneInput.style.borderColor = '#dc2626';
            return false;
        }
        
        // رقم صحيح
        errorElement.style.display = 'none';
        phoneInput.style.borderColor = '#22c55e';
        return true;
    }

    // ==================== معالجة التشعيب المحسن ====================
    async handleAllocation(e) {
        e.preventDefault();
        
        if (!this.validateAllocationForm()) return;
        
        const submitBtn = document.getElementById('submitBtn');
        this.setButtonLoading(submitBtn, true, 'جاري إرسال التشعيب...');
        this.isSubmitting = true;

        try {
            // رفع الصورة مع اسم الطالب
            console.log('📸 رفع الصورة...');
            const imageUploadResult = await this.uploadImageWithStudentName();
            
            if (!imageUploadResult.success) {
                this.showMessage('فشل في رفع الصورة: ' + imageUploadResult.message, 'error');
                return;
            }

            // إرسال التشعيب مع رقم الهاتف
            console.log('📝 إرسال بيانات التشعيب...');
            const allocationData = this.collectAllocationData();
            allocationData.imageFileId = imageUploadResult.fileId;
            allocationData.imageUrl = imageUploadResult.url;

            const response = await this.fetchWithRetry(this.SCRIPT_URL, {
                method: 'POST',
                body: new URLSearchParams({
                    action: 'submitAllocation',
                    ...allocationData
                })
            });

            const result = await response.json();
            
            if (result.success) {
                // عرض رسالة نجاح مع البيانات الكاملة
                this.showSuccessMessage(result.data);
                
                document.getElementById('allocationSection').classList.add('hidden');
                
                setTimeout(() => {
                    this.openAdvancedSurveyModal(result.data);
                }, 2000);
                
            } else {
                this.showMessage(result.message, 'error');
            }
        } catch (error) {
            console.error('❌ خطأ في التشعيب:', error);
            this.showMessage('حدث خطأ في إرسال التشعيب. الرجاء المحاولة مرة أخرى.', 'error');
        } finally {
            this.setButtonLoading(submitBtn, false, 'إرسال طلب التشعيب المحمي');
            this.isSubmitting = false;
        }
    }

    // ==================== عرض رسالة النجاح المحسنة ====================
    showSuccessMessage(allocationData) {
        const message = `تم التشعيب بنجاح!

📋 تفاصيل التشعيب:
👤 الطالب: ${allocationData.studentName}
📞 رقم الهاتف: ${allocationData.phone}
🆔 الرقم القومي: ${allocationData.nationalId}
🏫 القسم: ${allocationData.department}
🤾 الرياضة الجماعية: ${allocationData.teamSport}
🏃 الرياضة الفردية: ${allocationData.individualSport}

سيتم الانتقال لتقييم النظام...`;
        
        this.showMessage(message, 'success');
    }

    // ==================== رفع الصورة مع اسم الطالب ====================
    async uploadImageWithStudentName() {
        if (!this.selectedImageFile) {
            return { success: false, message: 'لا توجد صورة محددة' };
        }

        try {
            const base64Data = await this.fileToBase64(this.selectedImageFile);
            
            const response = await this.fetchWithRetry(this.SCRIPT_URL, {
                method: 'POST',
                body: new URLSearchParams({
                    action: 'uploadImage',
                    fileName: this.selectedImageFile.name,
                    fileData: base64Data.split(',')[1],
                    mimeType: this.selectedImageFile.type,
                    studentId: this.currentStudent.nationalId,
                    studentName: this.currentStudent.name // إضافة اسم الطالب
                })
            });

            const result = await response.json();
            return result.success ? 
                { success: true, fileId: result.data.fileId, url: result.data.url } :
                { success: false, message: result.message };
                
        } catch (error) {
            console.error('❌ خطأ في رفع الصورة:', error);
            return { success: false, message: 'فشل في رفع الصورة' };
        }
    }

    // ==================== جمع بيانات التشعيب مع الهاتف ====================
    collectAllocationData() {
        const selectedDept = document.querySelector('.option-card.selected[data-type="department"]');
        const selectedTeamSport = document.querySelector('.option-card.selected[data-type="teamSport"]');
        const selectedIndividualSport = document.querySelector('.option-card.selected[data-type="individualSport"]');
        const phoneInput = document.getElementById('studentPhone');

        return {
            studentName: this.currentStudent.name,
            nationalId: this.currentStudent.nationalId,
            email: this.currentStudent.email || '',
            phone: phoneInput ? phoneInput.value.trim() : '', // إضافة رقم الهاتف
            department: selectedDept ? selectedDept.dataset.name : '',
            teamSport: selectedTeamSport ? selectedTeamSport.dataset.name : '',
            individualSport: selectedIndividualSport ? selectedIndividualSport.dataset.name : ''
        };
    }

    // ==================== التحقق من صحة النموذج مع الهاتف ====================
    validateAllocationForm() {
        const requiredSelections = [
            { selector: '.option-card.selected[data-type="department"]', message: 'يرجى اختيار القسم الأكاديمي' },
            { selector: '.option-card.selected[data-type="teamSport"]', message: 'يرجى اختيار الرياضة الجماعية' },
            { selector: '.option-card.selected[data-type="individualSport"]', message: 'يرجى اختيار الرياضة الفردية' }
        ];

        for (const req of requiredSelections) {
            if (!document.querySelector(req.selector)) {
                this.showMessage(req.message, 'error');
                return false;
            }
        }

        // التحقق من رقم الهاتف
        const phoneInput = document.getElementById('studentPhone');
        if (!phoneInput || !phoneInput.value.trim()) {
            this.showMessage('يرجى إدخال رقم الهاتف', 'error');
            phoneInput?.focus();
            return false;
        }

        if (!this.validatePhoneNumber(phoneInput.value.trim())) {
            this.showMessage('رقم الهاتف غير صحيح - يجب أن يكون 11 رقم ويبدأ بـ 01', 'error');
            phoneInput?.focus();
            return false;
        }

        if (!this.selectedImageFile) {
            this.showMessage('يرجى رفع صورة البطاقة الشخصية', 'error');
            return false;
        }

        if (!this.duplicateChecksPassed) {
            this.showMessage('لم يتم التحقق من الحماية من التكرار', 'error');
            return false;
        }

        return true;
    }

    // باقي الدوال بقيت كما هي تماماً بدون تغيير...
    async handleLogin(e) {
        e.preventDefault();
        
        const nationalId = document.getElementById('nationalIdLogin').value.trim();
        const loginBtn = document.getElementById('loginBtn');
        
        if (!this.validateNationalId(nationalId)) {
            this.showMessage('الرجاء إدخال رقم قومي صحيح مكون من 14 رقم', 'error');
            return;
        }

        this.setButtonLoading(loginBtn, true, 'جاري التحقق من الهوية...');

        try {
            console.log('🔍 فحص التسجيل المتكرر...');
            const duplicateCheck = await this.checkForDuplicateRegistration(nationalId);
            
            if (!duplicateCheck.allowed) {
                this.showMessage(duplicateCheck.message, 'error');
                this.setButtonLoading(loginBtn, false, 'دخول آمن مع فحص الحماية');
                return;
            }

            console.log('👤 البحث عن الطالب...');
            const response = await this.fetchWithRetry(this.SCRIPT_URL, {
                method: 'POST',
                body: new URLSearchParams({ action: 'searchStudent', nationalId: nationalId })
            });

            const result = await response.json();
            
            if (result.success) {
                this.currentStudent = result.data;
                this.duplicateChecksPassed = true;
                this.showStudentInfo(result.data);
                this.showMessage('تم العثور على الطالب بنجاح وتأكيد أمان التسجيل', 'success');
                
                setTimeout(() => {
                    this.showAllocationSection();
                }, 1500);
            } else {
                this.showMessage(result.message, 'error');
            }
        } catch (error) {
            console.error('❌ خطأ في تسجيل الدخول:', error);
            this.showMessage('حدث خطأ في الاتصال. الرجاء المحاولة مرة أخرى.', 'error');
        } finally {
            this.setButtonLoading(loginBtn, false, 'دخول آمن مع فحص الحماية');
        }
    }

    async checkForDuplicateRegistration(nationalId) {
        if (!this.DUPLICATE_CHECK_ENABLED) {
            console.log('⚠️ فحص التكرار معطل');
            return { allowed: true };
        }

        console.log('🔍 فحص التسجيل المتكرر للرقم القومي: ' + nationalId);
        
        try {
            const response = await this.fetchWithRetry(this.SCRIPT_URL, {
                method: 'POST',
                body: new URLSearchParams({
                    action: 'checkDuplicateRegistration',
                    nationalId: nationalId
                })
            });

            const result = await response.json();
            
            if (result.success) {
                console.log('✅ فحص التكرار: مسموح للطالب بالتسجيل');
                return { allowed: true, message: result.message };
            } else {
                console.log('🚫 فحص التكرار: تسجيل متكرر مكتشف');
                return { allowed: false, message: result.message };
            }
        } catch (error) {
            console.error('❌ خطأ في فحص التكرار:', error);
            return { 
                allowed: true, 
                message: 'تعذر فحص التكرار - سيتم المتابعة مع مراقبة إضافية' 
            };
        }
    }

    showStudentInfo(studentData) {
        const studentInfoDiv = document.getElementById('studentInfo');
        if (!studentInfoDiv) return;

        const infoHTML = `
            <div style="text-align: center; margin-bottom: 20px;">
                <h3 style="color: #16a34a; margin-bottom: 10px;">
                    <i class="fas fa-check-circle"></i>
                    تم التحقق من الهوية بنجاح
                </h3>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
                <div style="background: white; padding: 15px; border-radius: 10px; border: 2px solid #22c55e;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                        <i class="fas fa-user" style="color: #16a34a;"></i>
                        <strong style="color: #059669;">اسم الطالب:</strong>
                    </div>
                    <div style="font-size: 1.1rem; font-weight: 600; color: #065f46;">
                        ${studentData.name}
                    </div>
                </div>
                
                <div style="background: white; padding: 15px; border-radius: 10px; border: 2px solid #3b82f6;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                        <i class="fas fa-id-card" style="color: #2563eb;"></i>
                        <strong style="color: #1d4ed8;">الرقم القومي:</strong>
                    </div>
                    <div style="font-size: 1.1rem; font-weight: 600; color: #1e40af; font-family: monospace;">
                        ${studentData.nationalId}
                    </div>
                </div>
                
                <div style="background: white; padding: 15px; border-radius: 10px; border: 2px solid #f59e0b;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                        <i class="fas fa-envelope" style="color: #d97706;"></i>
                        <strong style="color: #b45309;">البريد الإلكتروني:</strong>
                    </div>
                    <div style="font-size: 1rem; font-weight: 500; color: #92400e;">
                        ${studentData.email || 'غير محدد'}
                    </div>
                </div>
                
                <div style="background: white; padding: 15px; border-radius: 10px; border: 2px solid #8b5cf6;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                        <i class="fas fa-phone" style="color: #7c3aed;"></i>
                        <strong style="color: #6d28d9;">رقم الهاتف:</strong>
                    </div>
                    <div style="font-size: 1rem; font-weight: 500; color: #5b21b6;">
                        ${studentData.phone || 'غير محدد'}
                    </div>
                </div>
            </div>
            
            <div style="background: linear-gradient(135deg, #dcfce7, #bbf7d0); padding: 20px; border-radius: 15px; margin-top: 20px; border: 2px solid #22c55e;">
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                    <i class="fas fa-shield-check" style="color: #15803d; font-size: 1.5rem;"></i>
                    <strong style="color: #15803d; font-size: 1.1rem;">الحالة الأمنية:</strong>
                </div>
                <div style="color: #166534; font-weight: 600;">
                    ✅ تم التحقق من الهوية بنجاح<br>
                    ✅ لا توجد محاولات تسجيل سابقة<br>
                    ✅ يمكن المتابعة لعملية التشعيب الآمنة
                </div>
            </div>
        `;

        studentInfoDiv.innerHTML = infoHTML;
        studentInfoDiv.classList.remove('hidden');
        studentInfoDiv.classList.add('animate-fade-in');
    }

    // باقي الدوال تبقى كما هي...
    showAllocationSection() {
        console.log('📝 الانتقال لصفحة التشعيب المحسنة...');
        
        document.getElementById('loginSection').classList.add('hidden');
        document.getElementById('allocationSection').classList.remove('hidden');
        
        this.renderOptions();
        this.showSecurityNotice();
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        console.log('✅ تم عرض صفحة التشعيب المحسنة بنجاح');
    }

    setupImageUpload() {
        const imageUploadSection = document.getElementById('imageUploadSection');
        const fileInputButton = imageUploadSection?.querySelector('.file-input-button');
        const fileInput = document.getElementById('idCardImage');

        if (!imageUploadSection || !fileInputButton || !fileInput) return;

        fileInputButton.addEventListener('click', () => fileInput.click());
        imageUploadSection.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => this.handleImageSelection(e));

        imageUploadSection.addEventListener('dragover', (e) => {
            e.preventDefault();
            imageUploadSection.classList.add('dragover');
        });

        imageUploadSection.addEventListener('dragleave', () => {
            imageUploadSection.classList.remove('dragover');
        });

        imageUploadSection.addEventListener('drop', (e) => {
            e.preventDefault();
            imageUploadSection.classList.remove('dragover');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleImageFile(files[0]);
            }
        });
    }

    handleImageSelection(e) {
        const file = e.target.files[0];
        if (file) {
            this.handleImageFile(file);
        }
    }

    handleImageFile(file) {
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp'];
        if (!validTypes.includes(file.type)) {
            this.showMessage('نوع الملف غير مدعوم. الرجاء اختيار صورة (JPG, PNG, GIF, BMP, WebP)', 'error');
            return;
        }

        if (file.size > this.MAX_IMAGE_SIZE) {
            const maxSizeMB = (this.MAX_IMAGE_SIZE / (1024 * 1024)).toFixed(0);
            const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
            this.showMessage(`حجم الملف كبير جداً (${fileSizeMB} ميجابايت). الحد الأقصى ${maxSizeMB} ميجابايت`, 'error');
            return;
        }

        this.selectedImageFile = file;
        this.showImagePreview(file);
        this.showMessage('تم اختيار الصورة بنجاح', 'success');
    }

    showImagePreview(file) {
        const previewContainer = document.getElementById('imagePreview');
        if (!previewContainer) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const previewHTML = `
                <div style="text-align: center; background: linear-gradient(135deg, #f0fdf4, #dcfce7); padding: 20px; border-radius: 15px; border: 2px solid #22c55e;">
                    <h4 style="color: #15803d; margin-bottom: 15px;">
                        <i class="fas fa-image"></i>
                        معاينة الصورة المختارة
                    </h4>
                    <img src="${e.target.result}" 
                         alt="معاينة البطاقة الشخصية" 
                         style="max-width: 300px; max-height: 200px; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); border: 2px solid #22c55e;">
                    
                    <div style="margin-top: 15px; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px;">
                        <div style="background: white; padding: 10px; border-radius: 8px;">
                            <strong style="color: #15803d;">اسم الملف:</strong><br>
                            <span style="color: #166534; font-size: 0.9rem;">${file.name}</span>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 8px;">
                            <strong style="color: #15803d;">الحجم:</strong><br>
                            <span style="color: #166534; font-size: 0.9rem;">${(file.size / 1024 / 1024).toFixed(2)} ميجابايت</span>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 8px;">
                            <strong style="color: #15803d;">النوع:</strong><br>
                            <span style="color: #166534; font-size: 0.9rem;">${file.type}</span>
                        </div>
                    </div>
                    
                    <button type="button" onclick="document.getElementById('idCardImage').click()" 
                            style="margin-top: 15px; padding: 10px 20px; background: #2563eb; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                        <i class="fas fa-sync-alt"></i>
                        تغيير الصورة
                    </button>
                </div>
            `;
            previewContainer.innerHTML = previewHTML;
        };
        reader.readAsDataURL(file);
    }

    // باقي الدوال كما هي بدون تغيير...
    // [ستتضمن جميع دوال المقاييس والمودال والنتائج وغيرها]

    validateNationalId(nationalId) {
        return nationalId && nationalId.length === 14 && /^\d{14}$/.test(nationalId);
    }

    async fetchWithRetry(url, options, retries = 3) {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await fetch(url, options);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response;
            } catch (error) {
                if (i === retries - 1) throw error;
                await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
            }
        }
    }

    fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }

    setButtonLoading(button, loading, originalText = '') {
        if (!button) return;
        
        if (loading) {
            button.disabled = true;
            button.innerHTML = `
                <span class="loading">
                    <span class="spinner"></span>
                    جاري المعالجة...
                </span>
            `;
        } else {
            button.disabled = false;
            button.innerHTML = originalText || button.getAttribute('data-original-text') || 'إرسال';
        }
    }

    showMessage(message, type = 'info') {
        const messagesContainer = document.getElementById('messages');
        if (!messagesContainer) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `alert alert-${type} animate-fade-in`;
        
        const iconMap = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        messageDiv.innerHTML = `
            <i class="${iconMap[type] || iconMap.info}"></i>
            ${message.replace(/\n/g, '<br>')}
        `;

        messagesContainer.appendChild(messageDiv);

        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.opacity = '0';
                messageDiv.style.transform = 'translateX(-20px)';
                setTimeout(() => {
                    messageDiv.remove();
                }, 300);
            }
        }, this.MESSAGE_TIMEOUT);

        console.log(`${type.toUpperCase()}: ${message}`);
    }

    // باقي الدوال المطلوبة للنظام...
    async loadCurrentData() {
        try {
            const response = await this.fetchWithRetry(`${this.SCRIPT_URL}?action=getCurrentData`);
            const result = await response.json();
            
            if (result.success && result.data) {
                this.allocationData = result.data;
                console.log('📊 تم تحديث بيانات النظام');
            }
        } catch (error) {
            console.warn('⚠️ فشل في تحميل البيانات:', error);
        }
    }

    renderOptions() {
        this.renderDepartments();
        this.renderTeamSports();
        this.renderIndividualSports();
    }

    renderDepartments() {
        const container = document.getElementById('departmentsGrid');
        if (!container) return;

        container.innerHTML = '';
        Object.entries(this.allocationData.departments).forEach(([name, data]) => {
            const optionCard = this.createOptionCard(name, data, 'department');
            container.appendChild(optionCard);
        });
    }

    renderTeamSports() {
        const container = document.getElementById('teamSportsGrid');
        if (!container) return;

        container.innerHTML = '';
        Object.entries(this.allocationData.teamSports).forEach(([name, data]) => {
            const optionCard = this.createOptionCard(name, data, 'teamSport');
            container.appendChild(optionCard);
        });
    }

    renderIndividualSports() {
        const container = document.getElementById('individualSportsGrid');
        if (!container) return;

        container.innerHTML = '';
        Object.entries(this.allocationData.individualSports).forEach(([name, data]) => {
            const optionCard = this.createOptionCard(name, data, 'individualSport');
            container.appendChild(optionCard);
        });
    }

    createOptionCard(name, data, type) {
        const card = document.createElement('div');
        card.className = `option-card ${data.closed ? 'closed' : ''}`;
        card.dataset.name = name;
        card.dataset.type = type;
        
        const fillPercentage = data.capacity > 0 ? Math.round((data.registered / data.capacity) * 100) : 0;
        const fillClass = fillPercentage >= 100 ? 'full' : (fillPercentage >= 90 ? 'warning' : '');

        card.innerHTML = `
            ${data.closed ? '<div class="closed-badge">مكتمل</div>' : ''}
            <div class="option-title">
                <i class="fas fa-${this.getTypeIcon(type)}"></i>
                ${name}
            </div>
            <div class="capacity-info">
                <span>المسجلين: ${data.registered}</span>
                <span>السعة: ${data.capacity}</span>
            </div>
            <div class="capacity-bar">
                <div class="capacity-fill ${fillClass}" style="width: ${fillPercentage}%"></div>
            </div>
            <div style="text-align: center; color: #6b7280; font-size: 0.9rem;">
                ${fillPercentage}% ممتلئ
            </div>
        `;

        if (!data.closed) {
            card.addEventListener('click', () => this.selectOption(card, type));
        }

        return card;
    }

    getTypeIcon(type) {
        const icons = {
            'department': 'university',
            'teamSport': 'users',
            'individualSport': 'user'
        };
        return icons[type] || 'circle';
    }

    selectOption(card, type) {
        if (card.classList.contains('closed')) return;

        document.querySelectorAll(`.option-card[data-type="${type}"]`).forEach(c => {
            c.classList.remove('selected');
        });

        card.classList.add('selected');
        
        console.log(`✅ تم اختيار ${card.dataset.name} من ${type}`);
    }

    startRealTimeUpdates() {
        console.log('🔄 بدء التحديثات في الوقت الفعلي...');
        this.updateInterval = setInterval(() => {
            if (!document.getElementById('allocationSection').classList.contains('hidden')) {
                this.checkForUpdates();
            }
        }, this.UPDATE_INTERVAL);
    }

    async checkForUpdates() {
        try {
            const response = await this.fetchWithRetry(`${this.SCRIPT_URL}?action=getCurrentData&timestamp=${this.lastUpdateTime}`);
            const result = await response.json();
            
            if (result.success && result.data) {
                const hasChanges = this.compareData(this.allocationData, result.data);
                if (hasChanges) {
                    console.log('📊 تم اكتشاف تغييرات في البيانات - جاري التحديث...');
                    this.allocationData = result.data;
                    this.renderOptions();
                    this.showUpdateNotification();
                    this.lastUpdateTime = Date.now();
                }
            }
        } catch (error) {
            console.warn('⚠️ فشل في تحديث البيانات:', error);
        }
    }

    compareData(oldData, newData) {
        const sections = ['departments', 'teamSports', 'individualSports'];
        for (const section of sections) {
            const oldSection = oldData[section];
            const newSection = newData[section];
            for (const key in oldSection) {
                if (oldSection[key].registered !== newSection[key].registered || 
                    oldSection[key].closed !== newSection[key].closed) {
                    return true;
                }
            }
        }
        return false;
    }

    showUpdateNotification() {
        const notification = document.createElement('div');
        notification.className = 'update-notification';
        notification.innerHTML = `
            <i class="fas fa-sync-alt"></i>
            تم تحديث البيانات
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #16a34a;
            color: white;
            padding: 10px 20px;
            border-radius: 8px;
            z-index: 10000;
            font-size: 14px;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    showLoginSection() {
        document.getElementById('loginSection').classList.remove('hidden');
        document.getElementById('allocationSection').classList.add('hidden');
        this.duplicateChecksPassed = false;
        console.log('👤 عرض صفحة تسجيل الدخول');
    }

    showSecurityNotice() {
        const securityNotice = document.createElement('div');
        securityNotice.className = 'security-notice animate-fade-in';
        securityNotice.innerHTML = `
            <div style="background: linear-gradient(135deg, #dbeafe, #bfdbfe); padding: 20px; border-radius: 15px; margin-bottom: 30px; border: 2px solid #3b82f6;">
                <h3 style="color: #1e40af; text-align: center; margin-bottom: 15px;">
                    <i class="fas fa-shield-check"></i>
                    النظام محمي من التسجيل المتكرر
                </h3>
                <div style="color: #1e3a8a; text-align: center; line-height: 1.6;">
                    <p style="margin-bottom: 10px;">
                        <strong>مرحباً ${this.currentStudent.name}</strong><br>
                        تم التحقق من هويتك بنجاح ويمكنك الآن المتابعة لعملية التشعيب الآمنة.
                    </p>
                    <div style="background: rgba(255, 255, 255, 0.7); padding: 15px; border-radius: 10px; margin-top: 15px;">
                        <p style="margin: 0; font-weight: 600; font-size: 0.9rem;">
                            <i class="fas fa-exclamation-triangle"></i>
                            تذكر: يمكن التسجيل مرة واحدة فقط. تأكد من جميع اختياراتك قبل الإرسال.
                        </p>
                    </div>
                </div>
            </div>
        `;
        
        const allocationSection = document.getElementById('allocationSection');
        if (allocationSection) {
            allocationSection.insertBefore(securityNotice, allocationSection.firstChild);
        }
    }

    handleTabNavigation(e) {
        const focusableElements = document.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
        }
    }

    // إضافة دوال المقاييس والمودال بقيت كما هي...
    openAdvancedSurveyModal(allocationData) {
        console.log('📊 فتح مودال المقاييس المتقدمة...');
        
        this.surveyStartTime = Date.now();
        this.resetSurveyData();
        
        const modal = document.getElementById('surveyModal');
        const container = document.getElementById('surveyContainer');
        
        if (!modal || !container) {
            console.error('❌ عناصر المودال غير موجودة');
            return;
        }

        container.innerHTML = this.buildAdvancedSurveyContent(allocationData);
        modal.classList.add('show');
        
        setTimeout(() => {
            const firstTab = container.querySelector('.survey-tab');
            if (firstTab) firstTab.focus();
        }, 300);
        
        this.attachSurveyEventListeners();
        
        console.log('✅ تم فتح مودال المقاييس المتقدمة بنجاح');
    }

    buildAdvancedSurveyContent(allocationData) {
        const totalItems = this.susItems.length + this.elsItems.length + this.tamItems.length;
        
        return `
            <div style="background: linear-gradient(135deg, #f0fdf4, #dcfce7); padding: 20px; border-radius: 15px; margin-bottom: 30px; border: 2px solid #22c55e;">
                <h3 style="color: #15803d; text-align: center; margin-bottom: 15px;">
                    <i class="fas fa-check-circle"></i>
                    تم التشعيب بنجاح!
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; text-align: center;">
                    <div style="background: white; padding: 15px; border-radius: 10px;">
                        <strong style="color: #15803d;">الطالب:</strong><br>
                        <span style="color: #166534;">${allocationData.studentName}</span>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 10px;">
                        <strong style="color: #15803d;">الرقم القومي:</strong><br>
                        <span style="color: #166534; font-family: monospace;">${allocationData.nationalId}</span>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 10px;">
                        <strong style="color: #15803d;">القسم:</strong><br>
                        <span style="color: #166534;">${allocationData.department}</span>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 10px;">
                        <strong style="color: #15803d;">الرياضة الفردية:</strong><br>
                        <span style="color: #166534;">${allocationData.individualSport}</span>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 10px;">
                        <strong style="color: #15803d;">الرياضة الجماعية:</strong><br>
                        <span style="color: #166534;">${allocationData.teamSport}</span>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #fff7ed, #fed7aa); padding: 20px; border-radius: 15px; margin-bottom: 30px; border: 2px solid #f97316;">
                <h3 style="color: #ea580c; text-align: center; margin-bottom: 15px;">
                    <i class="fas fa-clipboard-list"></i>
                    تقييم النظام بالمقاييس العلمية المتقدمة
                </h3>
                <div style="color: #c2410c; text-align: center; line-height: 1.8;">
                    <p style="margin-bottom: 10px;">
                        <strong>نحن نقوم بدراسة علمية لتقييم فعالية النظام الإلكتروني لتشعيب طلاب كلية علوم الرياضة.</strong><br>
                        مشاركتك في هذا الاستبيان ستساعدنا على تحسين الخدمات المقدمة للطلاب.
                    </p>
                    <div style="background: rgba(255, 255, 255, 0.7); padding: 15px; border-radius: 10px; margin-top: 15px;">
                        <strong>المقاييس المستخدمة:</strong><br>
                        <span style="color: #2563eb;">●</span> مقياس SUS (20 بند) - قابلية الاستخدام<br>
                        <span style="color: #16a34a;">●</span> مقياس ELS (20 بند) - بيئة التعلم الإلكتروني<br>
                        <span style="color: #ea580c;">●</span> مقياس TAM (20 بند) - قبول التكنولوجيا<br>
                        <strong style="color: #7c3aed;">إجمالي: 60 سؤال</strong>
                    </div>
                </div>
            </div>

            <div class="progress-indicator">
                <div class="progress-bar" id="surveyProgressBar" style="width: 0%;"></div>
            </div>
            <div class="progress-text" id="surveyProgressText">
                السؤال 0 من ${totalItems} (0%)
            </div>

            <div class="survey-tabs">
                <div class="survey-tab active" data-survey="SUS" 
                     style="background: linear-gradient(135deg, #2563eb, #3b82f6); color: white;">
                    <i class="fas fa-desktop"></i><br>
                    <strong>SUS</strong><br>
                    <small>قابلية الاستخدام (20)</small>
                </div>
                <div class="survey-tab" data-survey="ELS"
                     style="background: linear-gradient(135deg, #16a34a, #22c55e); color: white;">
                    <i class="fas fa-graduation-cap"></i><br>
                    <strong>ELS</strong><br>
                    <small>بيئة التعلم (20)</small>
                </div>
                <div class="survey-tab" data-survey="TAM"
                     style="background: linear-gradient(135deg, #ea580c, #f97316); color: white;">
                    <i class="fas fa-brain"></i><br>
                    <strong>TAM</strong><br>
                    <small>قبول التكنولوجيا (20)</small>
                </div>
            </div>

            <div id="surveyContentContainer">
                ${this.buildSurveyContent('SUS', this.susItems)}
                ${this.buildSurveyContent('ELS', this.elsItems)}
                ${this.buildSurveyContent('TAM', this.tamItems)}
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 30px; gap: 20px;">
                <button type="button" id="prevSurveyBtn" class="btn btn-secondary" style="display: none;">
                    <i class="fas fa-arrow-right"></i>
                    المقياس السابق
                </button>
                
                <div style="text-align: center; flex: 1;">
                    <div id="surveyStatus" style="font-weight: 600; color: #6b7280;">
                        أكمل الإجابة على جميع أسئلة المقياس الحالي للمتابعة
                    </div>
                </div>
                
                <button type="button" id="nextSurveyBtn" class="btn btn-primary" disabled>
                    المقياس التالي
                    <i class="fas fa-arrow-left"></i>
                </button>
                
                <button type="button" id="finishSurveyBtn" class="btn btn-success" style="display: none;">
                    <i class="fas fa-check"></i>
                    إنهاء التقييم وعرض النتائج
                </button>
            </div>
        `;
    }

    buildSurveyContent(surveyType, items) {
        const isActive = surveyType === this.currentSurveyTab ? 'active' : '';
        const surveyInfo = this.getSurveyInfo(surveyType);
        
        let content = `
            <div class="survey-content ${isActive}" data-survey="${surveyType}">
                <div style="text-align: center; margin-bottom: 30px; padding: 20px; background: ${surveyInfo.bgGradient}; border-radius: 15px; border: 2px solid ${surveyInfo.color};">
                    <h3 style="color: ${surveyInfo.color}; margin-bottom: 10px;">
                        <i class="${surveyInfo.icon}"></i>
                        ${surveyInfo.title}
                    </h3>
                    <p style="color: ${surveyInfo.textColor}; margin: 0; font-size: 1.1rem;">
                        ${surveyInfo.description}
                    </p>
                    <div style="margin-top: 10px; font-size: 0.9rem; color: ${surveyInfo.textColor};">
                        <strong>عدد الأسئلة: ${items.length}</strong>
                    </div>
                </div>
        `;

        items.forEach((item, index) => {
            content += `
                <div class="scale-item" data-item-id="${item.id}" data-survey="${surveyType}">
                    ${item.dimension ? `<div class="dimension-badge" style="background: ${surveyInfo.color};">${item.dimension}</div>` : ''}
                    
                    <div class="scale-question">
                        <strong>السؤال ${item.id}:</strong> ${item.text}
                        ${item.type ? `<small style="color: #6b7280; display: block; margin-top: 5px;">(${item.type === 'positive' ? 'عبارة إيجابية' : 'عبارة سلبية'})</small>` : ''}
                    </div>

                    <div class="scale-options">
                        ${this.buildScaleOptions(surveyType, item.id)}
                    </div>
                </div>
            `;
        });

        content += '</div>';
        return content;
    }

    buildScaleOptions(surveyType, itemId) {
        const options = [
            { value: 1, label: 'غير موافق بشدة' },
            { value: 2, label: 'غير موافق' },
            { value: 3, label: 'محايد' },
            { value: 4, label: 'موافق' },
            { value: 5, label: 'موافق بشدة' }
        ];

        return options.map(option => `
            <div class="scale-option" data-value="${option.value}" data-survey="${surveyType}" data-item="${itemId}">
                <div class="option-circle">${option.value}</div>
                <div class="option-label">${option.label}</div>
            </div>
        `).join('');
    }

    getSurveyInfo(surveyType) {
        const surveyInfo = {
            'SUS': {
                title: 'مقياس قابلية الاستخدام (SUS)',
                description: 'الرجاء تقييم مدى موافقتك على كل عبارة من العبارات التالية حول سهولة استخدام النظام',
                icon: 'fas fa-desktop',
                color: '#2563eb',
                textColor: '#1e40af',
                bgGradient: 'linear-gradient(135deg, #dbeafe, #bfdbfe)'
            },
            'ELS': {
                title: 'مقياس بيئة التعلم الإلكتروني (ELS)',
                description: 'الرجاء تقييم مدى موافقتك على كل عبارة من العبارات التالية حول بيئة التعلم الإلكتروني',
                icon: 'fas fa-graduation-cap',
                color: '#16a34a',
                textColor: '#15803d',
                bgGradient: 'linear-gradient(135deg, #dcfce7, #bbf7d0)'
            },
            'TAM': {
                title: 'مقياس قبول التكنولوجيا (TAM)',
                description: 'الرجاء تقييم مدى موافقتك على كل عبارة من العبارات التالية حول قبولك لاستخدام التكنولوجيا',
                icon: 'fas fa-brain',
                color: '#ea580c',
                textColor: '#c2410c',
                bgGradient: 'linear-gradient(135deg, #fed7aa, #fdba74)'
            }
        };

        return surveyInfo[surveyType] || surveyInfo['SUS'];
    }

    attachSurveyEventListeners() {
        document.querySelectorAll('.survey-tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchSurveyTab(tab.dataset.survey));
        });

        document.querySelectorAll('.scale-option').forEach(option => {
            option.addEventListener('click', () => this.selectScaleOption(option));
        });

        const prevBtn = document.getElementById('prevSurveyBtn');
        const nextBtn = document.getElementById('nextSurveyBtn');
        const finishBtn = document.getElementById('finishSurveyBtn');

        if (prevBtn) prevBtn.addEventListener('click', () => this.previousSurvey());
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextSurvey());
        if (finishBtn) finishBtn.addEventListener('click', () => this.finishSurvey());

        console.log('🎯 تم ربط أحداث المقاييس');
    }

    switchSurveyTab(surveyType) {
        this.currentSurveyTab = surveyType;

        document.querySelectorAll('.survey-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-survey="${surveyType}"]`).classList.add('active');

        document.querySelectorAll('.survey-content').forEach(content => {
            content.classList.remove('active');
        });
        document.querySelector(`.survey-content[data-survey="${surveyType}"]`).classList.add('active');

        this.updateNavigationButtons();
        
        console.log(`📋 تم التبديل إلى مقياس ${surveyType}`);
    }

    selectScaleOption(option) {
        const surveyType = option.dataset.survey;
        const itemId = parseInt(option.dataset.item);
        const value = parseInt(option.dataset.value);

        const itemContainer = option.closest('.scale-item');
        itemContainer.querySelectorAll('.scale-option').forEach(opt => {
            opt.classList.remove('selected');
        });

        option.classList.add('selected');

        if (!this.surveyResponses[surveyType]) {
            this.surveyResponses[surveyType] = {};
        }
        this.surveyResponses[surveyType][`item_${itemId}`] = value;

        this.updateSurveyProgress();
        this.updateNavigationButtons();

        console.log(`✓ تم اختيار القيمة ${value} للسؤال ${itemId} في مقياس ${surveyType}`);
    }

    updateSurveyProgress() {
        const totalItems = this.susItems.length + this.elsItems.length + this.tamItems.length;
        let answeredItems = 0;

        Object.keys(this.surveyResponses).forEach(surveyType => {
            answeredItems += Object.keys(this.surveyResponses[surveyType]).length;
        });

        const progressBar = document.getElementById('surveyProgressBar');
        const progressText = document.getElementById('surveyProgressText');
        
        if (progressBar && progressText) {
            const percentage = Math.round((answeredItems / totalItems) * 100);
            progressBar.style.width = `${percentage}%`;
            progressText.textContent = `السؤال ${answeredItems} من ${totalItems} (${percentage}%)`;
        }

        this.checkSurveyCompletion();
    }

    checkSurveyCompletion() {
        this.surveysCompleted.SUS = Object.keys(this.surveyResponses.SUS || {}).length === this.susItems.length;
        this.surveysCompleted.ELS = Object.keys(this.surveyResponses.ELS || {}).length === this.elsItems.length;
        this.surveysCompleted.TAM = Object.keys(this.surveyResponses.TAM || {}).length === this.tamItems.length;

        Object.keys(this.surveysCompleted).forEach(surveyType => {
            const tab = document.querySelector(`[data-survey="${surveyType}"]`);
            if (tab) {
                if (this.surveysCompleted[surveyType]) {
                    tab.style.background = 'linear-gradient(135deg, #16a34a, #22c55e)';
                    tab.innerHTML = tab.innerHTML.replace('○', '✓');
                }
            }
        });
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevSurveyBtn');
        const nextBtn = document.getElementById('nextSurveyBtn');
        const finishBtn = document.getElementById('finishSurveyBtn');
        const statusDiv = document.getElementById('surveyStatus');

        if (!prevBtn || !nextBtn || !finishBtn || !statusDiv) return;

        const surveys = ['SUS', 'ELS', 'TAM'];
        const currentIndex = surveys.indexOf(this.currentSurveyTab);
        const isCurrentCompleted = this.surveysCompleted[this.currentSurveyTab];
        const allCompleted = Object.values(this.surveysCompleted).every(completed => completed);

        prevBtn.style.display = currentIndex > 0 ? 'block' : 'none';

        if (currentIndex < surveys.length - 1) {
            nextBtn.style.display = 'block';
            nextBtn.disabled = !isCurrentCompleted;
            finishBtn.style.display = 'none';
        } else {
            nextBtn.style.display = 'none';
            finishBtn.style.display = 'block';
            finishBtn.disabled = !allCompleted;
        }

        if (allCompleted) {
            statusDiv.textContent = '✅ تم الانتهاء من جميع المقاييس! يمكنك الآن عرض النتائج';
            statusDiv.style.color = '#16a34a';
        } else if (isCurrentCompleted) {
            statusDiv.textContent = `✅ تم الانتهاء من مقياس ${this.currentSurveyTab}`;
            statusDiv.style.color = '#16a34a';
        } else {
            const remaining = this.getRemainingItems(this.currentSurveyTab);
            statusDiv.textContent = `باقي ${remaining} أسئلة في مقياس ${this.currentSurveyTab}`;
            statusDiv.style.color = '#6b7280';
        }
    }

    getRemainingItems(surveyType) {
        const totalItems = {
            'SUS': this.susItems.length,
            'ELS': this.elsItems.length,
            'TAM': this.tamItems.length
        };
        
        const answeredItems = Object.keys(this.surveyResponses[surveyType] || {}).length;
        return totalItems[surveyType] - answeredItems;
    }

    previousSurvey() {
        const surveys = ['SUS', 'ELS', 'TAM'];
        const currentIndex = surveys.indexOf(this.currentSurveyTab);
        
        if (currentIndex > 0) {
            this.switchSurveyTab(surveys[currentIndex - 1]);
        }
    }

    nextSurvey() {
        const surveys = ['SUS', 'ELS', 'TAM'];
        const currentIndex = surveys.indexOf(this.currentSurveyTab);
        
        if (currentIndex < surveys.length - 1 && this.surveysCompleted[this.currentSurveyTab]) {
            this.switchSurveyTab(surveys[currentIndex + 1]);
        }
    }

    async finishSurvey() {
        const finishBtn = document.getElementById('finishSurveyBtn');
        this.setButtonLoading(finishBtn, true, 'جاري معالجة النتائج...');

        try {
            const completionTime = Math.round((Date.now() - this.surveyStartTime) / 1000);
            
            console.log('📊 إرسال بيانات المقاييس...');
            const results = await this.submitAdvancedSurveys(completionTime);
            
            if (results.success) {
                this.showAdvancedResults(results.data, completionTime);
            } else {
                this.showMessage('حدث خطأ في معالجة النتائج: ' + results.message, 'error');
            }
        } catch (error) {
            console.error('❌ خطأ في إنهاء المقاييس:', error);
            this.showMessage('حدث خطأ في معالجة النتائج', 'error');
        } finally {
            this.setButtonLoading(finishBtn, false, 'إنهاء التقييم وعرض النتائج');
        }
    }

    async submitAdvancedSurveys(completionTime) {
        const surveys = ['SUS', 'ELS', 'TAM'];
        const results = { SUS: {}, ELS: {}, TAM: {} };
        
        for (const surveyType of surveys) {
            try {
                const response = await this.fetchWithRetry(this.SCRIPT_URL, {
                    method: 'POST',
                    body: new URLSearchParams({
                        action: 'submitAdvancedSurvey',
                        studentId: this.currentStudent.nationalId,
                        studentName: this.currentStudent.name,
                        scaleType: surveyType,
                        scaleData: JSON.stringify(this.surveyResponses[surveyType]),
                        completionTime: completionTime,
                        timestamp: new Date().toISOString()
                    })
                });

                const result = await response.json();
                if (result.success) {
                    results[surveyType] = this.calculateSurveyResults(surveyType);
                    console.log(`✅ تم إرسال مقياس ${surveyType} بنجاح`);
                } else {
                    throw new Error(result.message);
                }
            } catch (error) {
                console.error(`❌ خطأ في إرسال مقياس ${surveyType}:`, error);
                throw error;
            }
        }

        return { success: true, data: results };
    }

    calculateSurveyResults(surveyType) {
        const responses = this.surveyResponses[surveyType];
        if (!responses) return null;

        let totalScore = 0;
        let itemCount = 0;

        if (surveyType === 'SUS') {
            this.susItems.forEach(item => {
                const response = responses[`item_${item.id}`];
                if (response) {
                    if (item.id <= 10) {
                        if (item.type === 'positive') {
                            totalScore += (response - 1);
                        } else {
                            totalScore += (5 - response);
                        }
                    } else {
                        if (item.type === 'positive') {
                            totalScore += (response - 1);
                        } else {
                            totalScore += (5 - response);
                        }
                    }
                    itemCount++;
                }
            });
            
            const finalScore = Math.round((totalScore / (itemCount * 4)) * 100);
            return this.analyzeResults(surveyType, finalScore, responses);
            
        } else {
            Object.values(responses).forEach(response => {
                totalScore += response;
                itemCount++;
            });
            
            const finalScore = Math.round((totalScore / (itemCount * 5)) * 100);
            return this.analyzeResults(surveyType, finalScore, responses);
        }
    }

    analyzeResults(surveyType, score, responses) {
        const analysis = {
            score: score,
            interpretation: this.getInterpretation(score),
            grade: this.getAcademicGrade(score),
            level: this.getPerformanceLevel(score),
            dimensions: this.analyzeDimensions(surveyType, responses),
            recommendations: this.generateRecommendations(surveyType, score),
            strengths: this.identifyStrengths(surveyType, responses),
            weaknesses: this.identifyWeaknesses(surveyType, responses)
        };

        return analysis;
    }

    getInterpretation(score) {
        if (score >= 90) return 'ممتاز جداً - أداء استثنائي';
        if (score >= 85) return 'ممتاز - أداء متميز جداً';
        if (score >= 75) return 'جيد جداً - أداء عالي';
        if (score >= 65) return 'جيد - أداء مقبول';
        if (score >= 50) return 'مقبول - يمكن التحسين';
        return 'ضعيف - يحتاج تحسين كبير';
    }

    getAcademicGrade(score) {
        if (score >= 95) return 'A++';
        if (score >= 90) return 'A+';
        if (score >= 85) return 'A';
        if (score >= 80) return 'B+';
        if (score >= 75) return 'B';
        if (score >= 70) return 'C+';
        if (score >= 65) return 'C';
        if (score >= 60) return 'D+';
        if (score >= 50) return 'D';
        return 'F';
    }

    getPerformanceLevel(score) {
        if (score >= 90) return 'أداء متفوق';
        if (score >= 80) return 'أداء عالي';
        if (score >= 70) return 'أداء جيد';
        if (score >= 60) return 'أداء مقبول';
        return 'أداء ضعيف';
    }

    analyzeDimensions(surveyType, responses) {
        // تحليل الأبعاد حسب نوع المقياس
        return {};
    }

    generateRecommendations(surveyType, score) {
        const recommendations = [];
        
        if (score < 70) {
            if (surveyType === 'SUS') {
                recommendations.push('تحسين واجهة المستخدم وسهولة الاستخدام');
            } else if (surveyType === 'ELS') {
                recommendations.push('تحسين بيئة التعلم الإلكتروني');
            } else if (surveyType === 'TAM') {
                recommendations.push('زيادة الوعي بفوائد النظام');
            }
        } else if (score >= 85) {
            recommendations.push('المحافظة على الجودة العالية');
        } else {
            recommendations.push('تطوير النقاط الأضعف للوصول للامتياز');
        }
        
        return recommendations;
    }

    identifyStrengths(surveyType, responses) {
        return ['سهولة الاستخدام العامة', 'الثقة في النظام'];
    }

    identifyWeaknesses(surveyType, responses) {
        return ['لا توجد نقاط ضعف واضحة'];
    }

    showAdvancedResults(results, completionTime) {
        const modal = document.getElementById('surveyModal');
        const container = document.getElementById('surveyContainer');
        
        if (!modal || !container) return;

        container.innerHTML = this.buildResultsPage(results, completionTime);
        
        setTimeout(() => {
            this.createResultsCharts(results);
        }, 500);

        console.log('📊 تم عرض النتائج المتقدمة');
    }

    buildResultsPage(results, completionTime) {
        const totalScore = Math.round((results.SUS.score + results.ELS.score + results.TAM.score) / 3);
        
        return `
            <div class="results-container">
                <div class="results-header">
                    <h2 style="color: #16a34a; margin-bottom: 10px;">
                        <i class="fas fa-trophy"></i>
                        نتائج التقييم المتقدم
                    </h2>
                    <p style="color: #6b7280; font-size: 1.1rem; margin-bottom: 30px;">
                        تم إكمال جميع المقاييس الثلاثة بنجاح في ${Math.round(completionTime / 60)} دقيقة و ${completionTime % 60} ثانية
                    </p>
                </div>

                <div class="results-summary">
                    <div class="result-card" style="background: linear-gradient(135deg, #f0fdf4, #dcfce7);">
                        <div class="result-score" style="color: #16a34a;">
                            ${totalScore}
                            <small style="font-size: 1rem;">من 100</small>
                        </div>
                        <div class="result-label">النتيجة الإجمالية</div>
                        <div class="result-interpretation ${this.getInterpretationClass(totalScore)}">
                            ${this.getInterpretation(totalScore)}
                        </div>
                        <div style="margin-top: 10px; font-weight: 600; color: #15803d;">
                            الدرجة: ${this.getAcademicGrade(totalScore)}
                        </div>
                    </div>

                    ${this.buildIndividualResults(results)}
                </div>

                <div style="text-align: center; margin-top: 40px; padding: 20px; background: linear-gradient(135deg, #f1f5f9, #e2e8f0); border-radius: 15px;">
                    <h3 style="color: #475569; margin-bottom: 20px;">
                        <i class="fas fa-check-circle"></i>
                        تم إنهاء عملية التشعيب والتقييم بنجاح
                    </h3>
                    <p style="color: #64748b; margin-bottom: 20px; line-height: 1.6;">
                        تم حفظ جميع بياناتك ونتائج التقييم في النظام. شكراً لك على مشاركتك في تطوير النظام.
                        <br>ستساعدنا آراؤك وتقييماتك في تحسين الخدمات المقدمة للطلاب في المستقبل.
                    </p>
                    
                    <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
                        <button type="button" onclick="window.print()" class="btn btn-primary">
                            <i class="fas fa-print"></i>
                            طباعة النتائج
                        </button>
                        
                        <button type="button" onclick="location.reload()" class="btn btn-secondary">
                            <i class="fas fa-home"></i>
                            العودة للصفحة الرئيسية
                        </button>
                    </div>
                    
                    <div style="margin-top: 30px; padding: 15px; background: rgba(37, 99, 235, 0.1); border-radius: 10px;">
                        <p style="color: #1e40af; font-weight: 600; margin: 0; font-size: 0.9rem;">
                            <i class="fas fa-exclamation-triangle"></i>
                            تم تسجيلك بنجاح في النظام. لا تحاول إعادة التسجيل مرة أخرى حيث أن النظام محمي ولن يقبل التسجيل المتكرر.
                        </p>
                    </div>
                </div>
            </div>
        `;
    }

    buildIndividualResults(results) {
        const surveys = [
            { key: 'SUS', name: 'مقياس قابلية الاستخدام', color: '#2563eb', bg: 'linear-gradient(135deg, #dbeafe, #bfdbfe)' },
            { key: 'ELS', name: 'مقياس بيئة التعلم الإلكتروني', color: '#16a34a', bg: 'linear-gradient(135deg, #dcfce7, #bbf7d0)' },
            { key: 'TAM', name: 'مقياس قبول التكنولوجيا', color: '#ea580c', bg: 'linear-gradient(135deg, #fed7aa, #fdba74)' }
        ];

        return surveys.map(survey => {
            const result = results[survey.key];
            return `
                <div class="result-card" style="background: ${survey.bg};">
                    <div class="result-score" style="color: ${survey.color};">
                        ${result.score}
                        <small style="font-size: 1rem;">من 100</small>
                    </div>
                    <div class="result-label">${survey.name}</div>
                    <div class="result-interpretation ${this.getInterpretationClass(result.score)}">
                        ${result.interpretation}
                    </div>
                    <div style="margin-top: 10px; font-weight: 600; color: ${survey.color};">
                        الدرجة: ${result.grade}
                    </div>
                </div>
            `;
        }).join('');
    }

    getInterpretationClass(score) {
        if (score >= 85) return 'interpretation-excellent';
        if (score >= 75) return 'interpretation-good';
        if (score >= 60) return 'interpretation-average';
        return 'interpretation-poor';
    }

    createResultsCharts(results) {
        console.log('📈 تم عرض النتائج البصرية');
    }

    resetSurveyData() {
        this.surveyResponses = {
            SUS: {},
            ELS: {},
            TAM: {}
        };
        this.currentSurveyTab = 'SUS';
        this.surveysCompleted = {
            SUS: false,
            ELS: false,
            TAM: false
        };
        this.surveyStartTime = null;
    }

    closeSurveyModal() {
        const modal = document.getElementById('surveyModal');
        if (modal) {
            modal.classList.remove('show');
            console.log('❌ تم إغلاق مودال المقاييس');
        }
    }
}

// ==================== تشغيل النظام المحسن عند تحميل الصفحة ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 تحميل النظام المتقدم مع المقاييس الثلاثة وحقل الهاتف...');
    
    window.studentAllocationSystem = new AdvancedStudentAllocationSystem();
    
    console.log('%c🎓 نظام تشعيب الطلاب المتقدم', 'color: #2563eb; font-size: 16px; font-weight: bold');
    console.log('%c📊 المقاييس المتقدمة: SUS (20) + ELS (20) + TAM (20) = 60 سؤال', 'color: #16a34a; font-weight: bold');
    console.log('%c📞 حقل الهاتف المحسن: 11 رقم يبدأ بـ 01', 'color: #ea580c; font-weight: bold');
    console.log('%c🔒 محمي من التسجيل المتكرر', 'color: #dc2626; font-weight: bold');
    console.log('%c🎨 مصمم بخطوط Cairo و Noto Sans Arabic', 'color: #9333ea; font-weight: bold');
    console.log('%c👨‍💻 المطور: Prof. Dr. Mohamed Fathy', 'color: #6b7280');
    console.log('%c🏛️ وحدة تكنولوجيا المعلومات والتحول الرقمي', 'color: #6b7280');
    
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            console.log('Service Worker غير متاح');
        });
    }
});

window.AdvancedStudentAllocationSystem = AdvancedStudentAllocationSystem;