// 页面加载动画
window.addEventListener('load', function() {
    setTimeout(function() {
        document.body.classList.add('loaded');
    }, 500);
});

// 平滑滚动
function smoothScroll(target) {
    window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
    });
}

// 添加按钮悬停效果
function addButtonHoverEffects() {
    const buttons = document.querySelectorAll('.btn, .back-button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 5px 15px rgba(33, 150, 243, 0.4)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
}

// 标题渐变动画
function animateGradient() {
    const titles = document.querySelectorAll('.page-title');
    titles.forEach(title => {
        title.style.backgroundSize = '300% 100%';
        title.style.animation = 'gradientShift 5s ease infinite';
    });
}

// 通用卡片渐显动画
function fadeInElements() {
    // 获取不同页面上的各种卡片元素
    const leftElements = document.querySelectorAll('.contact-info, .team-intro, .timeline-left');
    const rightElements = document.querySelectorAll('.contact-form, .member-card, .timeline-right, .work-card');
    const bottomElements = document.querySelectorAll('.map-container, .mission, .vision, .stat-card, .activity-gallery');
    const centerElements = document.querySelectorAll('.work-filters, .works-grid');
    
    // 初始化所有元素的样式
    leftElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(-50px)';
    });
    
    rightElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(50px)';
    });
    
    bottomElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
    });
    
    centerElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
    });
    
    // 延迟启动动画，确保页面元素已完全加载
    let delay = 300;
    
    // 为左侧元素应用动画
    leftElements.forEach(el => {
        setTimeout(() => {
            el.style.transition = 'all 0.8s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateX(0)';
        }, delay);
        delay += 100;
    });
    
    // 为右侧元素应用动画
    rightElements.forEach(el => {
        setTimeout(() => {
            el.style.transition = 'all 0.8s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateX(0)';
        }, delay);
        delay += 150;
    });
    
    // 为底部元素应用动画
    bottomElements.forEach(el => {
        setTimeout(() => {
            el.style.transition = 'all 0.8s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, delay);
        delay += 100;
    });
    
    // 为中心元素应用动画
    centerElements.forEach(el => {
        setTimeout(() => {
            el.style.transition = 'all 0.8s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, delay);
        delay += 150;
    });
}

// 初始化页面
function initPage() {
    addButtonHoverEffects();
    animateGradient();
    
    // 为返回首页按钮添加事件
    const backButtons = document.querySelectorAll('.back-button');
    backButtons.forEach(button => {
        button.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    });
    
    // 应用卡片渐显动画
    fadeInElements();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initPage);

// 窗口大小变化时重新初始化
window.addEventListener('resize', function() {
    initPage();
});

// 滚动效果
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const cards = document.querySelectorAll('.card');
    
    cards.forEach((card, index) => {
        if (scrollPosition > card.offsetTop - window.innerHeight * 0.8) {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
});

// 表单验证
function validateForm(form) {
    const name = form.querySelector('input[name="name"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const message = form.querySelector('textarea[name="message"]').value;
    
    if (!name || !email || !message) {
        alert('请填写所有必填字段');
        return false;
    }
    
    if (!isValidEmail(email)) {
        alert('请输入有效的电子邮箱地址');
        return false;
    }
    
    return true;
}

// 邮箱验证
function isValidEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
}

// 添加表单提交事件
function addFormSubmitEvents() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm(this)) {
                // 模拟表单提交
                this.innerHTML = '<div style="text-align: center; padding: 30px;"><p>感谢您的留言！我们会尽快回复您。</p><button class="btn btn-primary" onclick="window.location.reload()">返回</button></div>';
            }
        });
    });
}

// 在页面加载完成后添加表单提交事件
window.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('form')) {
        addFormSubmitEvents();
    }
});

// 技术线条动画
function animateTechLines() {
    const lines = document.querySelector('.tech-lines');
    if (lines) {
        let offset = 0;
        setInterval(() => {
            offset += 0.5;
            lines.style.backgroundPosition = `${offset}px ${offset}px`;
        }, 50);
    }
}

// 启动技术线条动画
window.addEventListener('DOMContentLoaded', function() {
    animateTechLines();
});