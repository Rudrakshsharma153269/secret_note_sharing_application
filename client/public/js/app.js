/**
 * Client-side JavaScript for Secret Note Sharing Application
 */

// Copy token functionality
function copyToken() {
    const tokenInput = document.getElementById('token');
    if (!tokenInput) return;
    
    // Select the text
    tokenInput.select();
    tokenInput.setSelectionRange(0, 99999);
    
    let success = false;
    
    // Try clipboard API first
    if (navigator.clipboard) {
        navigator.clipboard.writeText(tokenInput.value)
            .then(() => showCopyFeedback())
            .catch(() => {
                // Fallback to execCommand
                try {
                    success = document.execCommand('copy');
                    if (success) showCopyFeedback();
                    else showCopyError();
                } catch (err) {
                    showCopyError();
                }
            });
    } else {
        // Use execCommand for older browsers
        try {
            success = document.execCommand('copy');
            if (success) showCopyFeedback();
            else showCopyError();
        } catch (err) {
            showCopyError();
        }
    }
}

// Show copy feedback
function showCopyFeedback() {
    const btn = document.querySelector('.btn-copy');
    if (btn) {
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.style.background = '#28a745';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 1500);
    }
}

// Show copy error feedback
function showCopyError() {
    const btn = document.querySelector('.btn-copy');
    if (btn) {
        const originalText = btn.textContent;
        btn.textContent = 'Select & Copy';
        btn.style.background = '#ffc107';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 3000);
    }
}



// Form validation and submission handling
document.addEventListener('DOMContentLoaded', function() {
    // Auto-focus on first input
    const firstInput = document.querySelector('input[type="text"], textarea');
    if (firstInput) {
        firstInput.focus();
    }
    
    // Add form validation and submission handling
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            console.log('Form submission started');
            
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#dc3545';
                    console.log('Validation failed for field:', field.name);
                } else {
                    field.style.borderColor = '';
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                showMessage('Please fill in all required fields', 'error');
                return;
            }
            
            // Log form data for debugging
            const formData = new FormData(form);
            console.log('Form data:', Object.fromEntries(formData));
            console.log('Form action:', form.action);
            console.log('Form method:', form.method);
        });
    });
});

// Show message function
function showMessage(text, type = 'info') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = text;
    
    // Insert at the top of the container
    const container = document.querySelector('.container');
    if (container) {
        container.insertBefore(messageDiv, container.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// Character counter for textarea
function addCharacterCounter() {
    const textarea = document.querySelector('textarea');
    if (textarea) {
        const counter = document.createElement('div');
        counter.className = 'char-counter';
        counter.style.textAlign = 'right';
        counter.style.fontSize = '0.9rem';
        counter.style.color = '#666';
        counter.style.marginTop = '0.5rem';
        
        const updateCounter = () => {
            const length = textarea.value.length;
            counter.textContent = `${length} characters`;
            
            if (length > 10000) {
                counter.style.color = '#dc3545';
            } else if (length > 8000) {
                counter.style.color = '#ffc107';
            } else {
                counter.style.color = '#666';
            }
        };
        
        textarea.addEventListener('input', updateCounter);
        textarea.parentNode.appendChild(counter);
        updateCounter();
    }
}

// Initialize character counter on page load
document.addEventListener('DOMContentLoaded', addCharacterCounter);

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to submit form
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const form = document.querySelector('form');
        if (form) {
            form.submit();
        }
    }
    
    // Escape to clear form
    if (e.key === 'Escape') {
        const textarea = document.querySelector('textarea');
        const input = document.querySelector('input[type="text"]');
        
        if (textarea && document.activeElement === textarea) {
            if (confirm('Clear the note content?')) {
                textarea.value = '';
                textarea.focus();
            }
        } else if (input && document.activeElement === input) {
            input.value = '';
        }
    }
});

// Add loading state to buttons
function addLoadingState() {
    const buttons = document.querySelectorAll('button[type="submit"]');
    buttons.forEach(button => {
        const form = button.closest('form');
        if (form) {
            form.addEventListener('submit', function(e) {
                const originalText = button.textContent;
                button.textContent = 'Processing...';
                button.disabled = true;
                
                // Re-enable after 15 seconds as fallback
                setTimeout(() => {
                    button.textContent = originalText;
                    button.disabled = false;
                }, 15000);
            });
        }
    });
}

// Initialize loading state on page load
document.addEventListener('DOMContentLoaded', addLoadingState);