// API Base URLs - can be switched between Docker and Kubernetes
window.API_BASE = {
    articles: 'http://localhost:5000',
    users: 'http://localhost:5001',
    comments: 'http://localhost:5002'
};

// Get current API_BASE (supports dynamic switching)
function getAPIBase() {
    return window.API_BASE;
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 News Aggregator Dashboard Loading...');
    
    // Initialize deployment mode handlers
    initializeDeploymentModeToggle();
    
    checkServiceStatus();
    loadArticles();
    loadUsers();
    setInterval(checkServiceStatus, 30000); // Check every 30 seconds
});

// Deployment mode toggle functionality
function initializeDeploymentModeToggle() {
    const dockerModeRadio = document.getElementById('docker-mode');
    const kubernetesModeRadio = document.getElementById('kubernetes-mode');
    
    // Add event listeners for mode switching
    dockerModeRadio.addEventListener('change', function() {
        if (this.checked) {
            switchToDockerMode();
        }
    });
    
    kubernetesModeRadio.addEventListener('change', function() {
        if (this.checked) {
            switchToKubernetesMode();
        }
    });
    
    // Check if we're in Kubernetes mode based on API URLs
    checkCurrentDeploymentMode();
}

function switchToDockerMode() {
    console.log('🐳 Switching to Docker mode...');
    
    // Update UI elements
    document.getElementById('deployment-description').textContent = 
        'Complete API Testing Dashboard - Docker Containerized Architecture';
    document.getElementById('system-title').textContent = 
        'System Status & Architecture Overview';
    
    // Hide Kubernetes-specific elements
    document.getElementById('k8s-status-bar').classList.add('d-none');
    document.getElementById('k8s-resources').classList.add('d-none');
    document.getElementById('k8s-commands').classList.add('d-none');
    document.getElementById('k8s-status-grid').classList.add('d-none');
    document.getElementById('docker-status-grid').classList.remove('d-none');
    
    // Hide Kubernetes pod info
    document.querySelectorAll('.k8s-pod-info').forEach(el => el.classList.add('d-none'));
    document.querySelectorAll('.docker-port').forEach(el => el.classList.remove('d-none'));
    document.querySelectorAll('.k8s-port').forEach(el => el.classList.add('d-none'));
    
    // Remove Kubernetes styling
    document.body.classList.remove('k8s-active');
    
    // Update API URLs to localhost (Docker)
    updateAPIEndpoints('docker');
    
    // Show Docker transition message
    showDeploymentMessage('Docker Mode Active', 'Using localhost endpoints with Docker containers', 'primary');
}

function switchToKubernetesMode() {
    console.log('☸️ Switching to Kubernetes mode...');
    
    // Update UI elements
    document.getElementById('deployment-description').textContent = 
        'Enterprise Kubernetes Orchestration - Auto-Scaling Microservices Platform';
    document.getElementById('system-title').textContent = 
        'Kubernetes Cluster Status & Pod Management';
    
    // Show Kubernetes-specific elements
    document.getElementById('k8s-status-bar').classList.remove('d-none');
    document.getElementById('k8s-resources').classList.remove('d-none');
    document.getElementById('k8s-commands').classList.remove('d-none');
    document.getElementById('k8s-status-grid').classList.remove('d-none');
    document.getElementById('docker-status-grid').classList.add('d-none');
    
    // Show Kubernetes pod info
    document.querySelectorAll('.k8s-pod-info').forEach(el => el.classList.remove('d-none'));
    document.querySelectorAll('.docker-port').forEach(el => el.classList.add('d-none'));
    document.querySelectorAll('.k8s-port').forEach(el => el.classList.remove('d-none'));
    
    // Add Kubernetes styling
    document.body.classList.add('k8s-active');
    
    // Update API URLs to Minikube IP (Kubernetes)
    updateAPIEndpoints('kubernetes');
    
    // Show Kubernetes transition message
    showDeploymentMessage('Kubernetes Mode Active', 'Using Minikube NodePort services with auto-scaling', 'success');
    
    // Simulate fetching Kubernetes status
    fetchKubernetesStatus();
}

function updateAPIEndpoints(mode) {
    if (mode === 'docker') {
        // Update to localhost endpoints
        window.API_BASE = {
            articles: 'http://localhost:5000',
            users: 'http://localhost:5001',
            comments: 'http://localhost:5002'
        };
    } else if (mode === 'kubernetes') {
        // Get Minikube IP and update endpoints
        // In a real implementation, this would fetch the actual Minikube IP
        const minikubeIP = '192.168.49.2'; // Default Minikube IP
        window.API_BASE = {
            articles: `http://${minikubeIP}:30000`,
            users: `http://${minikubeIP}:30001`,
            comments: `http://${minikubeIP}:30002`
        };
        
        // Update the display
        document.getElementById('k8s-ip').textContent = minikubeIP;
    }
    
    console.log('🔄 Updated API endpoints:', window.API_BASE);
}

function checkCurrentDeploymentMode() {
    // Check if current API_BASE uses localhost (Docker) or Minikube IP (Kubernetes)
    const articlesUrl = API_BASE.articles;
    
    if (articlesUrl.includes('localhost')) {
        document.getElementById('docker-mode').checked = true;
        switchToDockerMode();
    } else {
        document.getElementById('kubernetes-mode').checked = true;
        switchToKubernetesMode();
    }
}

function fetchKubernetesStatus() {
    // Simulate fetching Kubernetes pod status
    // In a real implementation, this would call kubectl or Kubernetes API
    
    setTimeout(() => {
        // Simulate pod status updates
        document.getElementById('k8s-pod-count').textContent = '6/6 Running';
        document.getElementById('article-replicas').textContent = '2';
        document.getElementById('user-replicas').textContent = '2';
        document.getElementById('comment-replicas').textContent = '2';
        
        // Simulate resource usage (would be real data from Kubernetes metrics)
        const cpuUsage = Math.floor(Math.random() * 30) + 40; // 40-70%
        const memUsage = Math.floor(Math.random() * 20) + 50; // 50-70%
        
        // Update progress bars
        document.querySelector('.progress-bar.bg-primary').style.width = `${cpuUsage}%`;
        document.querySelector('.progress-bar.bg-success').style.width = `${memUsage}%`;
        
        // Update text
        document.querySelector('.progress-bar.bg-primary').parentElement.nextElementSibling.textContent = 
            `${cpuUsage}% of allocated CPU`;
        document.querySelector('.progress-bar.bg-success').parentElement.nextElementSibling.textContent = 
            `${memUsage}% of allocated memory`;
            
        console.log('☸️ Kubernetes status updated');
    }, 1000);
}

function showDeploymentMessage(title, message, type) {
    // Create a toast-like notification for deployment mode changes
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '350px';
    
    const icon = type === 'success' ? 'dharmachakra' : type === 'primary' ? 'docker' : 'info-circle';
    const iconPrefix = type === 'primary' ? 'fab' : 'fas';
    
    alertDiv.innerHTML = `
        <strong><i class="${iconPrefix} fa-${icon} me-2"></i>${title}</strong><br>
        <small>${message}</small>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 4000);
}

// Enhanced Service Status Check
async function checkServiceStatus() {
    const API_BASE = getAPIBase();
    const services = [
        { name: 'articles', url: API_BASE.articles, id: 'article-status' },
        { name: 'users', url: API_BASE.users, id: 'user-status' },
        { name: 'comments', url: API_BASE.comments, id: 'comment-status' }
    ];

    for (let service of services) {
        try {
            const response = await fetch(`${service.url}/${service.name}`, { 
                method: 'GET',
                mode: 'cors',
                signal: AbortSignal.timeout(5000) // 5 second timeout
            });
            
            const statusElement = document.getElementById(service.id);
            
            if (response.ok) {
                statusElement.innerHTML = '<i class="fas fa-check-circle me-1"></i>Online';
                statusElement.className = 'badge status-badge bg-success';
            } else {
                statusElement.innerHTML = '<i class="fas fa-exclamation-triangle me-1"></i>Issues';
                statusElement.className = 'badge status-badge bg-warning';
            }
        } catch (error) {
            console.error(`❌ Error checking ${service.name}:`, error);
            const statusElement = document.getElementById(service.id);
            statusElement.innerHTML = '<i class="fas fa-times-circle me-1"></i>Offline';
            statusElement.className = 'badge status-badge bg-danger';
        }
    }
}

// Article Service Functions
async function createArticle() {
    const API_BASE = getAPIBase();
    const title = document.getElementById('article-title').value.trim();
    const author = document.getElementById('article-author').value.trim();
    const content = document.getElementById('article-content').value.trim();

    if (!title || !author || !content) {
        showAlert('Please fill in all article fields', 'warning');
        return;
    }

    try {
        console.log('📝 Creating article:', { title, author });
        
        const response = await fetch(`${API_BASE.articles}/articles`, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, author, content })
        });

        const data = await response.json();
        displayResponse('article-output', data, response.status);
        
        if (response.ok) {
            // Clear form
            document.getElementById('article-title').value = '';
            document.getElementById('article-author').value = '';
            document.getElementById('article-content').value = '';
            
            showAlert('Article created successfully!', 'success');
            
            // Reload articles for comment dropdown
            setTimeout(loadArticles, 1000);
        } else {
            showAlert('Failed to create article', 'error');
        }
    } catch (error) {
        console.error('❌ Error creating article:', error);
        displayResponse('article-output', { error: error.message }, 500);
        showAlert('Error creating article: ' + error.message, 'error');
    }
}

async function getArticles() {
    const API_BASE = getAPIBase();
    try {
        console.log('📰 Fetching all articles...');
        
        const response = await fetch(`${API_BASE.articles}/articles`, {
            mode: 'cors'
        });
        const data = await response.json();
        displayResponse('article-output', data, response.status);
    } catch (error) {
        console.error('❌ Error fetching articles:', error);
        displayResponse('article-output', { error: error.message }, 500);
    }
}

async function getArticleById() {
    const API_BASE = getAPIBase();
    const articleId = document.getElementById('article-id').value.trim();
    
    if (!articleId) {
        showAlert('Please enter an Article ID', 'warning');
        return;
    }
    
    try {
        console.log('📰 Fetching article by ID:', articleId);
        
        const response = await fetch(`${API_BASE.articles}/articles/${articleId}`, {
            mode: 'cors'
        });
        const data = await response.json();
        displayResponse('article-output', data, response.status);
        
        if (!response.ok) {
            showAlert('Failed to fetch article', 'error');
        }
    } catch (error) {
        console.error('❌ Error fetching article by ID:', error);
        displayResponse('article-output', { error: error.message }, 500);
        showAlert('Error fetching article: ' + error.message, 'error');
    }
}

// User Service Functions
async function createUser() {
    const name = document.getElementById('user-name').value.trim();
    const email = document.getElementById('user-email').value.trim();
    const password = document.getElementById('user-password').value.trim();

    if (!name || !email || !password) {
        showAlert('Please fill in all user fields', 'warning');
        return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAlert('Please enter a valid email address', 'warning');
        return;
    }

    try {
        console.log('👤 Creating user:', { name, email });
        
        const response = await fetch(`${API_BASE.users}/users`, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();
        displayResponse('user-output', data, response.status);
        
        if (response.ok) {
            // Clear form
            document.getElementById('user-name').value = '';
            document.getElementById('user-email').value = '';
            document.getElementById('user-password').value = '';
            
            showAlert('User created successfully!', 'success');
            
            // Reload users for comment dropdown
            setTimeout(loadUsers, 1000);
        } else {
            showAlert('Failed to create user', 'error');
        }
    } catch (error) {
        console.error('❌ Error creating user:', error);
        displayResponse('user-output', { error: error.message }, 500);
        showAlert('Error creating user: ' + error.message, 'error');
    }
}

async function getUsers() {
    try {
        console.log('👥 Fetching all users...');
        
        const response = await fetch(`${API_BASE.users}/users`, {
            mode: 'cors'
        });
        const data = await response.json();
        displayResponse('user-output', data, response.status);
    } catch (error) {
        console.error('❌ Error fetching users:', error);
        displayResponse('user-output', { error: error.message }, 500);
    }
}

async function getUserById() {
    const userId = document.getElementById('user-get-id').value.trim();
    
    if (!userId) {
        showAlert('Please enter a User ID', 'warning');
        return;
    }
    
    try {
        console.log('👤 Fetching user by ID:', userId);
        
        const response = await fetch(`${API_BASE.users}/users/${userId}`, {
            mode: 'cors'
        });
        const data = await response.json();
        displayResponse('user-output', data, response.status);
        
        if (!response.ok) {
            showAlert('Failed to fetch user', 'error');
        }
    } catch (error) {
        console.error('❌ Error fetching user by ID:', error);
        displayResponse('user-output', { error: error.message }, 500);
        showAlert('Error fetching user: ' + error.message, 'error');
    }
}

// Comment Service Functions
async function loadArticles() {
    try {
        console.log('📰 Loading articles for dropdown...');
        
        const response = await fetch(`${API_BASE.articles}/articles`, {
            mode: 'cors'
        });
        
        console.log('📰 Articles API response status:', response.status);
        const data = await response.json();
        console.log('📰 Articles API data:', data);
        
        const select = document.getElementById('comment-article-id');
        if (!select) {
            console.error('❌ Could not find comment-article-id select element!');
            return;
        }
        
        select.innerHTML = '<option value="">-- Select an Article --</option>';
        
        if (response.ok && data.articles && data.articles.length > 0) {
            data.articles.forEach(article => {
                const option = document.createElement('option');
                option.value = article.id;
                option.textContent = `${article.id}: ${article.title.substring(0, 50)}${article.title.length > 50 ? '...' : ''}`;
                select.appendChild(option);
                console.log(`📰 Added article option: ${option.value} - ${option.textContent}`);
            });
            console.log(`✅ Loaded ${data.articles.length} articles into dropdown`);
        } else {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'No articles available - Create one first';
            option.disabled = true;
            select.appendChild(option);
            console.log('ℹ️ No articles found');
        }
    } catch (error) {
        console.error('❌ Error loading articles:', error);
        const select = document.getElementById('comment-article-id');
        if (select) {
            select.innerHTML = '<option value="">Error loading articles</option>';
        }
    }
}

async function loadUsers() {
    try {
        console.log('👥 Loading users for dropdown...');
        
        const response = await fetch(`${API_BASE.users}/users`, {
            mode: 'cors'
        });
        
        console.log('👥 Users API response status:', response.status);
        const data = await response.json();
        console.log('👥 Users API data:', data);
        
        const select = document.getElementById('comment-user-id');
        if (!select) {
            console.error('❌ Could not find comment-user-id select element!');
            return;
        }
        
        select.innerHTML = '<option value="">-- Select a User --</option>';
        
        if (response.ok) {
            // Handle both array format and object with users array
            const users = Array.isArray(data) ? data : (data.users || []);
            
            if (users.length > 0) {
                users.forEach(user => {
                    const option = document.createElement('option');
                    option.value = user.id;
                    option.textContent = `${user.id}: ${user.name || user.username} (${user.email})`;
                    select.appendChild(option);
                    console.log(`👥 Added user option: ${option.value} - ${option.textContent}`);
                });
                console.log(`✅ Loaded ${users.length} users into dropdown`);
            } else {
                const option = document.createElement('option');
                option.value = '';
                option.textContent = 'No users available - Create one first';
                option.disabled = true;
                select.appendChild(option);
                console.log('ℹ️ No users found');
            }
        }
    } catch (error) {
        console.error('❌ Error loading users:', error);
        const select = document.getElementById('comment-user-id');
        if (select) {
            select.innerHTML = '<option value="">Error loading users</option>';
        }
    }
}

async function createUserComment() {
    console.log('🚀 Starting comment creation...');
    
    const articleSelect = document.getElementById('comment-article-id');
    const userSelect = document.getElementById('comment-user-id');
    const contentInput = document.getElementById('comment-content');
    
    if (!articleSelect || !userSelect || !contentInput) {
        console.error('❌ Could not find form elements!');
        alert('Error: Form elements not found');
        return;
    }
    
    const article_id = articleSelect.value;
    const user_id = userSelect.value;
    const content = contentInput.value.trim();

    console.log('💬 Form values:', { 
        article_id, 
        user_id, 
        content,
        articleSelectElement: articleSelect.outerHTML.substring(0, 100) + '...',
        userSelectElement: userSelect.outerHTML.substring(0, 100) + '...'
    });

    // Enhanced validation with better logging
    if (!article_id || article_id === '' || article_id === '0') {
        console.log('❌ Article validation failed:', { article_id, type: typeof article_id });
        alert('Please select an article from the dropdown');
        return;
    }
    
    if (!user_id || user_id === '' || user_id === '0') {
        console.log('❌ User validation failed:', { user_id, type: typeof user_id });
        alert('Please select a user from the dropdown');
        return;
    }
    
    if (!content) {
        console.log('❌ Content validation failed:', { content, length: content.length });
        alert('Please enter comment content');
        return;
    }

    try {
        const payload = { 
            article_id: parseInt(article_id), 
            user_id: parseInt(user_id), 
            content: content 
        };
        
        console.log('📤 Sending payload to API:', payload);
        console.log('📤 API URL:', `${API_BASE.comments}/comments`);
        
        const response = await fetch(`${API_BASE.comments}/comments`, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });

        console.log('📥 Response status:', response.status);
        console.log('📥 Response ok:', response.ok);
        console.log('📥 Response headers:', [...response.headers.entries()]);
        
        const data = await response.json();
        console.log('📥 Response data:', data);
        
        displayResponse('comment-output', data, response.status);
        
        if (response.ok) {
            console.log('✅ Comment created successfully!');
            // Clear form
            articleSelect.value = '';
            userSelect.value = '';
            contentInput.value = '';
            
            alert('Comment created successfully!');
        } else {
            console.log('❌ Comment creation failed');
            alert(`Failed to create comment: ${data.message || 'Unknown error'}`);
        }
    } catch (error) {
        console.error('❌ Error creating comment:', error);
        displayResponse('comment-output', { error: error.message }, 500);
        alert('Error creating comment: ' + error.message);
    }
}

// Debug function to test comment creation with hardcoded values
async function debugCreateUserComment() {
    console.log('🐛 DEBUG: Testing comment creation with hardcoded values');
    
    try {
        const payload = {
            article_id: 1,
            user_id: 1,
            content: "This is a debug test comment with hardcoded values"
        };
        
        console.log('🐛 DEBUG payload:', payload);
        
        const response = await fetch(`${API_BASE.comments}/comments`, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });
        
        console.log('🐛 DEBUG response status:', response.status);
        const data = await response.json();
        console.log('🐛 DEBUG response data:', data);
        
        displayResponse('comment-output', data, response.status);
        
        if (response.ok) {
            alert('DEBUG SUCCESS: Comment created with hardcoded values!');
        } else {
            alert('DEBUG FAILED: ' + JSON.stringify(data));
        }
    } catch (error) {
        console.error('🐛 DEBUG ERROR:', error);
        alert('DEBUG ERROR: ' + error.message);
    }
}

async function getComments() {
    try {
        console.log('💬 Fetching all comments...');
        
        const response = await fetch(`${API_BASE.comments}/comments`, {
            mode: 'cors'
        });
        const data = await response.json();
        displayResponse('comment-output', data, response.status);
    } catch (error) {
        console.error('❌ Error fetching comments:', error);
        displayResponse('comment-output', { error: error.message }, 500);
    }
}

async function getCommentById() {
    const commentId = document.getElementById('comment-get-id').value.trim();
    
    if (!commentId) {
        showAlert('Please enter a Comment ID', 'warning');
        return;
    }
    
    try {
        console.log('💬 Fetching comment by ID:', commentId);
        
        const response = await fetch(`${API_BASE.comments}/comments/${commentId}`, {
            mode: 'cors'
        });
        const data = await response.json();
        displayResponse('comment-output', data, response.status);
        
        if (!response.ok) {
            showAlert('Failed to fetch comment', 'error');
        }
    } catch (error) {
        console.error('❌ Error fetching comment by ID:', error);
        displayResponse('comment-output', { error: error.message }, 500);
        showAlert('Error fetching comment: ' + error.message, 'error');
    }
}

// Utility Functions
function displayResponse(elementId, data, status) {
    console.log(`Displaying response in ${elementId}:`, data);
    const responseElement = document.getElementById(elementId);
    
    if (!responseElement) {
        console.error(`Element with ID ${elementId} not found`);
        return;
    }
    
    let preElement = responseElement.querySelector('pre');
    if (!preElement) {
        // Create pre element if it doesn't exist
        preElement = document.createElement('pre');
        responseElement.appendChild(preElement);
    }
    
    // Add timestamp
    const timestamp = new Date().toLocaleTimeString();
    
    if (status >= 200 && status < 300) {
        preElement.className = 'success-output';
        responseElement.classList.remove('show-error');
        responseElement.classList.add('show');
        
        if (typeof data === 'string') {
            preElement.textContent = `✅ [${timestamp}] ${data}`;
        } else {
            preElement.textContent = `✅ [${timestamp}] Response:\n${JSON.stringify(data, null, 2)}`;
        }
    } else {
        preElement.className = 'error-output';
        responseElement.classList.add('show-error', 'show');
        
        if (data.message) {
            preElement.textContent = `❌ [${timestamp}] Error: ${data.message}`;
        } else if (data.error) {
            preElement.textContent = `❌ [${timestamp}] Error: ${data.error}`;
        } else if (typeof data === 'string') {
            preElement.textContent = `❌ [${timestamp}] Error: ${data}`;
        } else {
            preElement.textContent = `❌ [${timestamp}] Error:\n${JSON.stringify(data, null, 2)}`;
        }
    }
    
    // Scroll to the output
    preElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showAlert(message, type) {
    // Create a toast-like alert
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'warning'} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-triangle' : 'info-circle';
    
    alertDiv.innerHTML = `
        <i class="fas fa-${icon} me-2"></i>${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 3000);
}

// Add sample data function
function addSampleData() {
    // Sample article
    document.getElementById('article-title').value = 'Breaking: New Technology Advances in AI';
    document.getElementById('article-author').value = 'Dr. Sarah Johnson';
    document.getElementById('article-content').value = 'Artificial Intelligence continues to revolutionize industries with groundbreaking developments in machine learning, natural language processing, and computer vision.';
    
    // Sample user
    document.getElementById('user-name').value = 'John Doe';
    document.getElementById('user-email').value = 'john.doe@example.com';
    document.getElementById('user-password').value = 'securepassword123';
    
    // Sample comment content
    document.getElementById('comment-content').value = 'This is a fascinating article! The implications for future technology are incredible.';
    
    showAlert('Sample data loaded! You can now test each service.', 'success');
}

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    if (event.ctrlKey && event.shiftKey) {
        switch(event.key) {
            case 'A':
                event.preventDefault();
                getArticles();
                break;
            case 'U':
                event.preventDefault();
                getUsers();
                break;
            case 'C':
                event.preventDefault();
                getComments();
                break;
            case 'S':
                event.preventDefault();
                addSampleData();
                break;
        }
    }
});

// Add some debugging for development
window.API_BASE = API_BASE;
window.debugMode = true;

console.log('🎯 News Aggregator Dashboard Ready!');
console.log('💡 Use Ctrl+Shift+S to add sample data for testing');
console.log('🔧 API Endpoints:', API_BASE);
