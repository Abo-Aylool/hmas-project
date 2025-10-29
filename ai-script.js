document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');

    if (!chatForm) return; // للتأكد من أننا في صفحة الذكاء الاصطناعي فقط

    setTimeout(() => {
        addMessage('ai', 'مرحباً بك! أنا مساعد HMAS الذكي. كيف يمكنني مساعدتك اليوم؟');
    }, 500);

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userMessage = userInput.value.trim();
        if (userMessage === '') return;

        addMessage('user', userMessage);
        userInput.value = '';

        showTypingIndicator();

        setTimeout(() => {
            const aiResponse = getAIResponse(userMessage);
            hideTypingIndicator();
            addMessage('ai', aiResponse);
        }, 1500 + Math.random() * 1000); // تأخير عشوائي لجعل الرد يبدو طبيعياً
    });

    function addMessage(sender, message) {
        const messageWrapper = document.createElement('div');
        messageWrapper.className = `chat-message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.innerHTML = `<i class="fas ${sender === 'user' ? 'fa-user' : 'fa-robot'}"></i>`;
        
        const content = document.createElement('div');
        content.className = 'message-content';
        content.textContent = message;
        
        messageWrapper.appendChild(avatar);
        messageWrapper.appendChild(content);
        chatBox.appendChild(messageWrapper);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function showTypingIndicator() {
        const typingWrapper = document.createElement('div');
        typingWrapper.id = 'typing-indicator';
        typingWrapper.className = 'chat-message ai-message';
        
        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.innerHTML = '<i class="fas fa-robot"></i>';
        
        const content = document.createElement('div');
        content.className = 'message-content typing-indicator';
        content.innerHTML = '<span></span><span></span><span></span>';
        
        typingWrapper.appendChild(avatar);
        typingWrapper.appendChild(content);
        chatBox.appendChild(typingWrapper);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function hideTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    function getAIResponse(question) {
        let bestMatch = null;
        let highestScore = 0;

        for (const key in HMAS_AI_DB) {
            const score = similarity(question, key);
            if (score > highestScore && score > 0.5) { // حد التشابه
                highestScore = score;
                bestMatch = HMAS_AI_DB[key];
            }
        }
        return bestMatch || "عذرًا، ليس لدي إجابة على هذا السؤال حاليًا. ما زلت أتعلم. يمكنك محاولة صياغة سؤالك بشكل مختلف.";
    }

    function similarity(s1, s2) {
        let longer = s1;
        let shorter = s2;
        if (s1.length < s2.length) { [longer, shorter] = [s2, s1]; }
        let longerLength = longer.length;
        if (longerLength === 0) return 1.0;
        return (longerLength - editDistance(longer, shorter)) / parseFloat(longerLength);
    }

    function editDistance(s1, s2) {
        s1 = s1.toLowerCase();
        s2 = s2.toLowerCase();
        const costs = [];
        for (let i = 0; i <= s1.length; i++) {
            let lastValue = i;
            for (let j = 0; j <= s2.length; j++) {
                if (i === 0) costs[j] = j;
                else {
                    if (j > 0) {
                        let newValue = costs[j - 1];
                        if (s1.charAt(i - 1) !== s2.charAt(j - 1))
                            newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                        costs[j - 1] = lastValue;
                        lastValue = newValue;
                    }
                }
            }
            if (i > 0) costs[s2.length] = lastValue;
        }
        return costs[s2.length];
    }
});
