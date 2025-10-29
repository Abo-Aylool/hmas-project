document.addEventListener('DOMContentLoaded', () => {
    // التحقق من تسجيل الدخول
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    if (!loggedInUser) {
        window.location.href = 'index.html'; // العودة لصفحة الدخول
    } else {
        document.getElementById('welcome-user').textContent = `مرحباً بك، ${loggedInUser}!`;
    }

    // منطق إظهار وإخفاء الملفات في الأقسام
    const sectionCards = document.querySelectorAll('.section-card');
    sectionCards.forEach(card => {
        const fileList = card.querySelector('.file-list');
        if (fileList) { // فقط البطاقات التي تحتوي على ملفات تكون قابلة للنقر
            card.addEventListener('click', () => {
                fileList.classList.toggle('hidden');
            });
        }
    });

    // منطق إغلاق رسالة الإشعار
    const notificationPopup = document.getElementById('notification-popup');
    const closeNotificationButton = document.getElementById('close-notification');
    closeNotificationButton.addEventListener('click', () => {
        notificationPopup.classList.add('hidden');
    });
});
