/**
 * Full Stack JavaScript Learning App
 * Frontend JavaScript - Client Side Logic
 */

// ============================================
// DOM Elements
// ============================================

const greetingMessage = document.getElementById('greeting-message');
const topicsContainer = document.getElementById('topics-container');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');
const responseContainer = document.getElementById('response-container');
const responseContent = document.getElementById('response-content');
const statusInfo = document.getElementById('status-info');

// ============================================
// Initialize App
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Application initialized');
  
  // Load greeting on page load
  loadGreeting();
  
  // Load topics
  loadTopics();
  
  // Check server status
  checkServerStatus();
  
  // Add event listeners
  sendButton.addEventListener('click', sendMessage);
  messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
});

// ============================================
// API Functions
// ============================================

/**
 * Fetch greeting from server
 */
async function loadGreeting() {
  try {
    console.log('📝 Loading greeting...');
    const response = await fetch('/api/hello');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    greetingMessage.textContent = data.message;
    greetingMessage.classList.remove('loading');
    console.log('✅ Greeting loaded:', data.message);
  } catch (error) {
    console.error('❌ Error loading greeting:', error);
    greetingMessage.textContent = 'حدث خطأ في تحميل الرسالة';
    greetingMessage.classList.remove('loading');
  }
}

/**
 * Fetch learning topics from server
 */
async function loadTopics() {
  try {
    console.log('📚 Loading topics...');
    const response = await fetch('/api/data');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    displayTopics(data.topics);
    console.log('✅ Topics loaded:', data.topics.length, 'items');
  } catch (error) {
    console.error('❌ Error loading topics:', error);
    topicsContainer.textContent = 'حدث خطأ في تحميل المواضيع';
  }
}

/**
 * Display topics in the DOM
 * @param {Array} topics - Array of topic strings
 */
function displayTopics(topics) {
  topicsContainer.innerHTML = '';
  
  topics.forEach((topic, index) => {
    const card = document.createElement('div');
    card.className = 'topic-card';
    card.textContent = `${index + 1}. ${topic}`;
    card.addEventListener('click', () => {
      console.log('📌 Selected topic:', topic);
      alert(`تم اختيار: ${topic}`);
    });
    topicsContainer.appendChild(card);
  });
}

/**
 * Send message to server
 */
async function sendMessage() {
  const message = messageInput.value.trim();
  
  if (!message) {
    alert('الرجاء إدخال رسالة');
    return;
  }

  try {
    console.log('📤 Sending message:', message);
    sendButton.disabled = true;
    sendButton.textContent = 'جاري الإرسال...';
    
    const response = await fetch('/api/message', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    displayResponse(data);
    console.log('✅ Message sent successfully:', data);
  } catch (error) {
    console.error('❌ Error sending message:', error);
    displayResponse({
      error: 'حدث خطأ في الإرسال',
      message: error.message
    });
  } finally {
    sendButton.disabled = false;
    sendButton.textContent = 'إرسال';
  }
}

/**
 * Display API response
 * @param {Object} data - Response data from server
 */
function displayResponse(data) {
  responseContainer.classList.remove('hidden');
  responseContent.textContent = JSON.stringify(data, null, 2);
  
  // Scroll to response
  responseContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Check server status
 */
async function checkServerStatus() {
  try {
    console.log('🔍 Checking server status...');
    const startTime = performance.now();
    
    const response = await fetch('/api/hello');
    const endTime = performance.now();
    const responseTime = (endTime - startTime).toFixed(2);
    
    if (response.ok) {
      statusInfo.innerHTML = `
        <p class="text-success">✅ السرفر يعمل بشكل صحيح</p>
        <p>⏱️ وقت الاستجابة: ${responseTime}ms</p>
        <p>🌐 URL: <code>http://localhost:3000</code></p>
      `;
      statusInfo.classList.add('success');
      console.log('✅ Server is online - Response time:', responseTime, 'ms');
    }
  } catch (error) {
    statusInfo.innerHTML = `
      <p class="text-error">❌ لا يمكن الاتصال بالسرفر</p>
      <p>تأكد من تشغيل السرفر على المنفذ 3000</p>
    `;
    statusInfo.classList.add('error');
    console.error('❌ Server offline:', error);
  }
}

// ============================================
// Utility Functions
// ============================================

/**
 * Log user actions
 */
function logAction(action, details = '') {
  const timestamp = new Date().toLocaleTimeString('ar-SA');
  console.log(`[${timestamp}] ${action}`, details);
}

// Export for testing (optional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    loadGreeting,
    loadTopics,
    sendMessage,
    checkServerStatus
  };
}
