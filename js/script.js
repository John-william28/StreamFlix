
document.addEventListener('DOMContentLoaded', function() {
    
  
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');
    const profileBtn = document.querySelector('.profile-btn');
    const profileDropdown = document.querySelector('.profile-dropdown');
    const searchForm = document.querySelector('.search-form');
    const searchInput = document.querySelector('.search-input');
    
   
    const heroActions = document.querySelectorAll('.hero-actions .btn');
    
   
    const movieCards = document.querySelectorAll('.movie-card');

  
    
    
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(20, 20, 20, 0.98)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'rgba(20, 20, 20, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        }
        
       
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });

   
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
          
            navLinks.forEach(l => l.classList.remove('active'));
            
          
            this.classList.add('active');
            
          
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

   
    navLinks.forEach(link => {
        link.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

  
    
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const query = searchInput.value.trim();
        
        if (query) {
         
            searchInput.style.transform = 'scale(0.98)';
            setTimeout(() => {
                searchInput.style.transform = '';
            }, 150);
            
           
            showNotification(`Recherche pour: "${query}"`);
            searchInput.value = '';
        }
    });

  
    searchInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    searchInput.addEventListener('blur', function() {
        this.parentElement.style.transform = '';
    });

   
    
    profileBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
        
        if (!isExpanded) {
            profileDropdown.style.opacity = '1';
            profileDropdown.style.visibility = 'visible';
            profileDropdown.style.transform = 'translateY(0)';
        } else {
            profileDropdown.style.opacity = '0';
            profileDropdown.style.visibility = 'hidden';
            profileDropdown.style.transform = 'translateY(-10px)';
        }
    });

    
    document.addEventListener('click', function() {
        profileBtn.setAttribute('aria-expanded', 'false');
        profileDropdown.style.opacity = '0';
        profileDropdown.style.visibility = 'hidden';
        profileDropdown.style.transform = 'translateY(-10px)';
    });

    
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach((item, index) => {
        item.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const nextItem = dropdownItems[index + 1] || dropdownItems[0];
                nextItem.focus();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prevItem = dropdownItems[index - 1] || dropdownItems[dropdownItems.length - 1];
                prevItem.focus();
            } else if (e.key === 'Escape') {
                profileBtn.focus();
                profileBtn.click();
            }
        });
    });

  
    
    heroActions.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const btnText = this.textContent.trim();
            
           
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
           
            switch(btnText) {
                case 'Lecture':
                    showNotification('Lecture d\'Inception en cours...', 'success');
                    break;
                case 'Plus d\'infos':
                    showNotification('Affichage des détails d\'Inception...', 'info');
                    break;
                case 'Ma Liste':
                    showNotification('Inception ajouté à votre liste !', 'success');
                   
                    const icon = this.querySelector('svg');
                    if (icon) {
                        icon.innerHTML = '<path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" fill="none"></path>';
                    }
                    break;
            }
        });
    });

  
    
    movieCards.forEach(card => {
      
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
            
          
            const movieInfo = this.querySelector('.movie-info');
            movieInfo.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '';
            
            const movieInfo = this.querySelector('.movie-info');
            movieInfo.style.transform = '';
        });
        
        
        card.addEventListener('click', function() {
            const movieTitle = this.querySelector('.movie-title').textContent;
            
           
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            showNotification(`Ouverture de "${movieTitle}"...`, 'info');
        });
        
       
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Voir ${this.querySelector('.movie-title').textContent}`);
    });

  
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    
    const animatedElements = document.querySelectorAll('.content-row, .movie-card');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.6s ease-out';
        el.style.transitionDelay = `${index * 0.1}s`;
        
        observer.observe(el);
    });

    
    
    function showNotification(message, type = 'info') {
      
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close" aria-label="Fermer la notification">×</button>
            </div>
        `;
        
       
        const notificationStyles = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 2000;
                background: rgba(31, 31, 31, 0.95);
                border: 1px solid rgba(255, 255, 255, 0.2);
                border-radius: 8px;
                padding: 1rem 1.5rem;
                max-width: 350px;
                backdrop-filter: blur(20px);
                transform: translateX(400px);
                transition: all 0.3s ease-out;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            }
            
            .notification-success {
                border-left: 4px solid #10b981;
            }
            
            .notification-info {
                border-left: 4px solid #3b82f6;
            }
            
            .notification-error {
                border-left: 4px solid #ef4444;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 1rem;
            }
            
            .notification-message {
                color: white;
                font-size: 0.9rem;
                flex: 1;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: rgba(255, 255, 255, 0.7);
                font-size: 1.2rem;
                cursor: pointer;
                padding: 0;
                line-height: 1;
                transition: color 0.2s;
            }
            
            .notification-close:hover {
                color: white;
            }
            
            .notification.show {
                transform: translateX(0);
            }
        `;
        
       
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = notificationStyles;
            document.head.appendChild(style);
        }
        
       
        document.body.appendChild(notification);
        
       
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            hideNotification(notification);
        });
        
        
        setTimeout(() => {
            hideNotification(notification);
        }, 4000);
    }
    
    function hideNotification(notification) {
        notification.style.transform = 'translateX(400px)';
        notification.style.opacity = '0';
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

  
    
    window.addEventListener('error', function(e) {
        console.error('Erreur JavaScript:', e.error);
        showNotification('Une erreur s\'est produite', 'error');
    });

   
    function throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
  
    window.addEventListener('scroll', throttle(() => {
       
    }, 16));

   
    
    console.log('StreamFlix initialisé avec succès!');
    

    setTimeout(() => {
        showNotification('Bienvenue sur StreamFlix !', 'success');
    }, 1000);
});