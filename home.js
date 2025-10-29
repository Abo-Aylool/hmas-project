document.addEventListener('DOMContentLoaded', () => {
    const notificationPopup = document.getElementById('notification-popup');
    const closeNotificationButton = document.getElementById('close-notification');

    // للتحكم في إظهار الإشعار:
    // 1. أزل الكلاس 'hidden' من العنصر notification-popup في ملف home.html
    // 2. أو قم بتشغيل الكود التالي
    
    // مثال: إظهار الإشعار عند فتح الصفحة
    // notificationPopup.classList.add('active');

    closeNotificationButton.addEventListener('click', () => {
        notificationPopup.classList.remove('active');
    });
});
