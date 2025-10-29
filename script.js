document.addEventListener('DOMContentLoaded', () => {
    // عناصر الرسالة الترحيبية
    const welcomePopup = document.getElementById('welcome-popup');
    const nextButton = document.getElementById('next-button');
    
    // عناصر شاشة تسجيل الدخول
    const loginScreen = document.getElementById('login-screen');
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginError = document.getElementById('login-error');

    // عناصر شاشة الـ ID
    const idScreen = document.getElementById('id-screen');
    const generatedIdInput = document.getElementById('generated-id');
    const copyIdButton = document.getElementById('copy-id-button');
    const portalLink = document.getElementById('portal-link');

    // --- منطق الرسالة الترحيبية الإجبارية ---
    let countdown = 5;
    const interval = setInterval(() => {
        countdown--;
        nextButton.textContent = `التالي (${countdown})`;
        if (countdown <= 0) {
            clearInterval(interval);
            nextButton.textContent = 'التالي';
            nextButton.disabled = false;
        }
    }, 1000);

    nextButton.addEventListener('click', () => {
        welcomePopup.classList.remove('active');
        loginScreen.classList.remove('hidden');
    });

    // --- منطق تسجيل الدخول الوهمي ---
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = usernameInput.value;
        const password = passwordInput.value;

        // كلمة مرور موحدة لجميع الطلاب (يمكنك تغييرها)
        const MASTER_PASSWORD = "2025"; 

        if (password === MASTER_PASSWORD) {
            // إنشاء ID عشوائي بناءً على اسم الطالب
            const randomPart = Math.random().toString(36).substr(2, 6).toUpperCase();
            const generatedId = `HMAS-${username.replace(/\s+/g, '').toUpperCase()}-${randomPart}`;
            
            generatedIdInput.value = generatedId;

            // إخفاء شاشة تسجيل الدخول وإظهار شاشة الـ ID
            loginScreen.classList.add('hidden');
            idScreen.classList.remove('hidden');
        } else {
            loginError.textContent = 'كلمة المرور غير صحيحة. حاول مجددًا.';
        }
    });

    // --- منطق نسخ الـ ID ---
    copyIdButton.addEventListener('click', () => {
        generatedIdInput.select();
        document.execCommand('copy');
        
        // تغيير نص الزر للإشارة إلى أنه تم النسخ
        copyIdButton.innerHTML = '<i class="fas fa-check"></i> تم النسخ';
        
        // تفعيل رابط الدخول إلى البوابة
        portalLink.classList.remove('disabled-link');
        portalLink.title = "اضغط هنا للدخول إلى البوابة";
    });
});
