// 表单提交处理
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;
            
            // 显示提交中状态
            submitBtn.textContent = '提交中...';
            submitBtn.disabled = true;

            const formData = new FormData(form);
            
            // 检查是否配置了 Formspree ID
            const formAction = form.action;
            if (formAction.includes('YOUR_FORMSPREE_ID')) {
                showFormStatus('⚠️ 表单尚未配置：请联系网站管理员设置 Formspree ID', 'error');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                return;
            }

            // 发送表单数据
            fetch(formAction, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    showFormStatus('✅ 留言提交成功！我们会尽快与您联系。', 'success');
                    form.reset();
                } else {
                    response.json().then(data => {
                        if (data.errors) {
                            showFormStatus('❌ ' + data.errors.map(e => e.message).join(', '), 'error');
                        } else {
                            showFormStatus('❌ 提交失败，请稍后重试。', 'error');
                        }
                    }).catch(() => {
                        showFormStatus('❌ 提交失败，请稍后重试。', 'error');
                    });
                }
            })
            .catch(error => {
                console.error('Form submission error:', error);
                showFormStatus('❌ 网络错误，请检查网络连接后重试。', 'error');
            })
            .finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
    }

    function showFormStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = 'form-status ' + type;
        
        // 5 秒后自动隐藏
        setTimeout(() => {
            formStatus.className = 'form-status';
        }, 5000);
    }

    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // 减去导航栏高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 滚动动画 - 元素进入视口时淡入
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

    // 为卡片元素添加初始样式并观察
    document.querySelectorAll('.product-card, .service-card, .stat-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
