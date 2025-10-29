document.addEventListener('DOMContentLoaded', () => {
    const welcomePopup = document.getElementById('welcome-popup');
    const nextButton = document.getElementById('next-button');
    const authContainer = document.querySelector('.auth-container');
    const popupTitleElement = document.getElementById('popup-title');
    const popupBodyElement = document.getElementById('popup-body');

    // ===================================================================
    // 1. التحكم في ظهور الرسالة الترحيبية
    // ===================================================================
    const SYSTEM_VERSION = "1.0"; // **غيّر هذا الرقم (مثلاً إلى 1.1) لإجبار الرسالة على الظهور للجميع**
    const lastShownVersion = localStorage.getItem('welcomeMessageVersion');
    const lastShownTime = localStorage.getItem('welcomeMessageTime');
    const oneWeekInMs = 7 * 24 * 60 * 60 * 1000;

    const shouldShowPopup = 
        !lastShownVersion || 
        lastShownVersion !== SYSTEM_VERSION ||
        !lastShownTime || 
        (Date.now() - lastShownTime > oneWeekInMs);

    if (shouldShowPopup) {
        welcomePopup.classList.add('active');
        document.body.style.overflow = 'hidden';
        startTypingEffect();
    } else {
        welcomePopup.remove();
        authContainer.style.display = 'flex';
    }
    
    // ===================================================================
    // 2. تأثير الكتابة والرسالة الحماسية
    // ===================================================================
    function startTypingEffect() {
        const titleText = "عودة أسطورية... نظام HMAS يتجدد!";
        const bodyHTML = `
            <h4>إلى كل طالب مجتهد، إلى كل باحث عن المعرفة،</h4>
            <p>بعد طول انتظار، وبعد رحلة شاقة من التطوير والتحديات، أعلنها لكم اليوم: نظام HMAS قد عاد! ليس كالسابق، بل كطائر الفينيق الذي ينهض من الرماد، أقوى وأجمل وأكثر كفاءة من أي وقت مضى. أعلم أن فترة التوقف كانت صعبة، ولكن كل لحظة تأخير كانت من أجل بناء هذا الصرح الذي ترونه اليوم.</p>
            
            <h4>ما الجديد في هذه الثورة التقنية؟</h4>
            <ul class="features-list">
                <li><span>تصميم من المستقبل:</span> تم التخلي عن كل ما هو قديم. الآن، يتمتع النظام بواجهة داكنة أنيقة ومريحة للعين، مع هوية بصرية مستوحاة من شعار HMAS الجديد.</li>
                <li><span>سرعة البرق (Serverless):</span> النظام يعمل بالكامل على جهازك، مما يعني استجابة فورية وتجربة خالية من بطء الخوادم ومشاكلها.</li>
                <li><span>حسابك، مملكتك:</span> نظام حسابات محلي وآمن بالكامل. بياناتك مشفرة ومحفوظة على متصفحك فقط، لا أحد يراها غيرك.</li>
            </ul>

            <h4>تنبيه بخصوص المساعد الذكي (HMAS AI):</h4>
            <p>في قلب هذا النظام، تكمن بذرة طموحة لمساعد ذكي. حاليًا، هو في مراحله <strong>البدائية جدًا</strong>، وقد لا يتمكن من الإجابة على كل استفساراتكم. لكن هذه هي البداية فقط! مستقبل هذا الذكاء الاصطناعي يعتمد عليكم. تواصلوا مع المطور بأفكاركم واقتراحاتكم لتدريبه وتطويره ليصبح الرفيق الدراسي الذي تحلمون به.</p>
            
            <h4>كلمة من القلب:</h4>
            <p>هذا المشروع هو نتاج جهد فردي خالص، تم تطويره بحب وشغف من زميلكم، المهندس <strong>حميد السامعي</strong>، كهدية لكم. نعدكم بأن عجلة التطوير لن تتوقف. استعدوا، فالقادم أفضل بكثير!</p>
        `;

        typeWriter(titleText, popupTitleElement, 50, () => {
            popupBodyElement.innerHTML = bodyHTML; // إظهار المحتوى دفعة واحدة بعد العنوان
            startCountdown();
        });
    }

    function typeWriter(text, element, speed, callback) {
        let i = 0;
        element.innerHTML = "";
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) {
                callback();
            }
        }
        type();
    }
    // ===================================================================
    // 3. العد التنازلي والانتقال
    // ===================================================================
    function startCountdown() {
        let countdown = 15;
        nextButton.disabled = false;
        nextButton.textContent = `أوافق وأكمل (${countdown})`;

        const interval = setInterval(() => {
            countdown--;
            if (countdown > 0) {
                nextButton.textContent = `أوافق وأكمل (${countdown})`;
            } else {
                clearInterval(interval);
                nextButton.textContent = 'أوافق وأكمل';
            }
        }, 1000);

        nextButton.addEventListener('click', () => {
            if (countdown > 0) return;
            welcomePopup.classList.remove('active');
            authContainer.style.display = 'flex';
            document.body.style.overflow = 'auto';
            
            // حفظ وقت وظروف عرض الرسالة
            localStorage.setItem('welcomeMessageTime', Date.now());
            localStorage.setItem('welcomeMessageVersion', SYSTEM_VERSION);
        });
    }

    // ===================================================================
    // 4. منطق نماذج تسجيل الدخول وإنشاء الحساب
    // ===================================================================
    const loginFormContainer = document.getElementById('login-form-container');
    const registerFormContainer = document.getElementById('register-form-container');
    const showRegisterLink = document.getElementById('show-register');
    const showLoginLink = document.getElementById('show-login');

    showRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginFormContainer.classList.remove('active');
        registerFormContainer.classList.add('active');
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        registerFormContainer.classList.remove('active');
        loginFormContainer.classList.add('active');
    });

    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        const storedUser = JSON.parse(localStorage.getItem('hmasUser'));
        const loginError = document.getElementById('login-error');

        if (storedUser && storedUser.username === username && storedUser.password === password) {
            sessionStorage.setItem('loggedInUser', username);
            window.location.href = 'home.html';
        } else {
            loginError.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة.';
        }
    });

    const registerForm = document.getElementById('register-form');
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('register-username').value;
        const password = document.getElementById('register-password').value;
        
        const newUser = { username, password };
        localStorage.setItem('hmasUser', JSON.stringify(newUser));
        
        sessionStorage.setItem('loggedInUser', username);
        window.location.href = 'home.html';
    });
});
