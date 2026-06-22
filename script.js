document.getElementById('send-btn').addEventListener('click', sendMessage);
document.getElementById('user-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const inputElement = document.getElementById('user-input');
    const messageText = inputElement.value.trim();
    
    if (messageText === '') return;

    // 사용자 메시지 추가
    appendMessage(messageText, 'user');
    inputElement.value = '';

    // 봇의 임시 응답 (실제 AI를 연결하려면 API 세팅이 필요합니다)
    setTimeout(() => {
        appendMessage("좋은 생각입니다! 그 문제를 해결하기 위해 우리 새로운 소재가 어떤 특별한 기능(성질)을 가지면 좋을까요?<br>(예: 가벼움, 강함, 잘 휘어짐, 열을 막음 등)", 'bot');
    }, 1000);
}

function appendMessage(text, sender) {
    const chatContainer = document.getElementById('chat-container');
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', sender);
    messageElement.innerHTML = text;
    chatContainer.appendChild(messageElement);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}