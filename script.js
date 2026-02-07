document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const messagesContainer = document.getElementById('messages-container');

    // Auto-resize textarea
    userInput.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';

        // Enable/disable send button
        if (this.value.trim().length > 0) {
            sendBtn.removeAttribute('disabled');
        } else {
            sendBtn.setAttribute('disabled', 'true');
        }
    });

    // Handle Enter key (Shift+Enter for new line)
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Handle Send Button Click
    sendBtn.addEventListener('click', sendMessage);

    function sendMessage() {
        const text = userInput.value.trim();
        if (!text) return;

        // 1. Add User Message
        addMessage(text, 'user');

        // Clear input
        userInput.value = '';
        userInput.style.height = 'auto';
        sendBtn.setAttribute('disabled', 'true');

        // 2. Simulate AI Typing/Thinking (Mock)
        showTypingIndicator();

        // 3. Simulate AI Response (after delay)
        setTimeout(() => {
            removeTypingIndicator();
            const aiResponse = generateMockResponse(text);
            addMessage(aiResponse, 'ai');
        }, 1500); // 1.5s delay
    }

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender);

        let avatarHTML = '';
        if (sender === 'ai') {
            avatarHTML = `<div class="avatar-icon"><i data-lucide="bot"></i></div>`;
        }

        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        contentDiv.textContent = text; // Uses textContent for safety, would use innerHTML if markdown parsing

        messageDiv.innerHTML = `${avatarHTML}`;
        messageDiv.appendChild(contentDiv);

        messagesContainer.appendChild(messageDiv);

        // Re-initialize icons for the new element if needed (though static SVG is better)
        lucide.createIcons();

        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function showTypingIndicator() {
        // Simple mock for now
        const indicator = document.createElement('div');
        indicator.id = 'typing-indicator';
        indicator.classList.add('message', 'ai');
        indicator.innerHTML = `
            <div class="avatar-icon"><i data-lucide="bot"></i></div>
            <div class="message-content" style="color: var(--text-muted);">
                Typing...
            </div>
        `;
        messagesContainer.appendChild(indicator);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        lucide.createIcons();
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }

    function generateMockResponse(userText) {
        // Simple mock logic for demonstration
        const lowerText = userText.toLowerCase();

        if (lowerText.includes('hello') || lowerText.includes('hi')) {
            return "Hello! I'm ready to help you learn. What topic shall we explore today?";
        } else if (lowerText.includes('quantum')) {
            return "Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles. Would you like to start with the concept of wave-particle duality?";
        } else if (lowerText.includes('teach me')) {
            return `I'd love to teach you about "${userText.replace('teach me', '').trim()}". Let's break it down into simple concepts. First, what do you already know about this?`;
        } else {
            return "That's an interesting question! To give you the best explanation, could you tell me a bit more about what specifically you're looking to understand?";
        }
    }
});
