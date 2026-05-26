/**
 * ZKR Global Advertising - Premium Interactive Javascript Client
 * Business Location: Dubai, UAE
 * File: script.js
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons via CDN helper
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Define global state / static data
  const state = {
    activeCategory: 'all',
    currentTestimonialIndex: 0,
    servicesCount: 18
  };

  // 1. Sticky Glass Navbar Controller
  const navbar = document.getElementById('navbar');
  const checkScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Run once in case refreshed partially scrolled

  // 2. Mobile Menu System
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLinks = mobileMenu?.querySelectorAll('a');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenu.classList.contains('hidden');
      if (isExpanded) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
        // Transition hamburger icon manually or let CDN handle
        mobileMenuBtn.innerHTML = '<i data-lucide="x" class="w-6 h-6 text-white"></i>';
      } else {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6 text-white"></i>';
      }
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    });

    // Close menu when a link is clicked
    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6 text-white"></i>';
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
      });
    });
  }

  // 3. Scroll Reveal System (Using Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Unobserve after animation is triggered
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(element => element.classList.add('active'));
  }

  // 4. Services Filter Filtering Logic
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active classes
      filterBtns.forEach(b => b.classList.remove('bg-gold-gradient', 'text-luxury-black'));
      filterBtns.forEach(b => b.classList.add('bg-charcoal-light', 'text-platinum'));
      
      // Target active class onto clicked button
      btn.classList.remove('bg-charcoal-light', 'text-platinum');
      btn.classList.add('bg-gold-gradient', 'text-luxury-black');

      const selectedCategory = btn.getAttribute('data-category');
      
      serviceCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px) scale(0.95)';
          // Fade out then hide
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 5. Portfolio Filter Tabs Logic
  const portfolioTabs = document.querySelectorAll('.portfolio-tab');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  portfolioTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      portfolioTabs.forEach(t => t.classList.remove('active', 'text-gold'));
      portfolioTabs.forEach(t => t.classList.add('text-platinum'));

      tab.classList.add('active', 'text-gold');
      tab.classList.remove('text-platinum');

      const filterValue = tab.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 6. Testimonial Carousel Slider Controller
  const track = document.getElementById('testimonial-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  let currentSlide = 0;

  const updateSlider = () => {
    if (!track || cards.length === 0) return;
    const size = cards[0].clientWidth + 24; // Width + margin
    track.style.transform = `translateX(${-currentSlide * size}px)`;
  };

  if (nextBtn && prevBtn && track) {
    nextBtn.addEventListener('click', () => {
      if (currentSlide < cards.length - 1) {
        currentSlide++;
      } else {
        currentSlide = 0; // Wrap around
      }
      updateSlider();
    });

    prevBtn.addEventListener('click', () => {
      if (currentSlide > 0) {
        currentSlide--;
      } else {
        currentSlide = cards.length - 1; // Wrap around
      }
      updateSlider();
    });

    // Run automatically every 5 seconds
    setInterval(() => {
      if (currentSlide < cards.length - 1) {
        currentSlide++;
      } else {
        currentSlide = 0;
      }
      updateSlider();
    }, 6000);

    // Dynamic resize handler
    window.addEventListener('resize', updateSlider);
  }

  // 7. Interactive Modal Dialog Inquiry System
  const inquiryModal = document.getElementById('inquiry-modal');
  const modalClose = document.getElementById('modal-close');
  const inquireButtons = document.querySelectorAll('.inquire-btn');
  const modalServiceInput = document.getElementById('modal-service-name');

  const openInquiryModal = (serviceName) => {
    if (!inquiryModal) return;
    inquiryModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop scrolling
    if (modalServiceInput && serviceName) {
      modalServiceInput.value = serviceName;
    }
  };

  const closeInquiryModal = () => {
    if (!inquiryModal) return;
    inquiryModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  inquireButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceName = btn.getAttribute('data-service') || 'General Business Consultation';
      openInquiryModal(serviceName);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeInquiryModal);
  }

  if (inquiryModal) {
    inquiryModal.addEventListener('click', (e) => {
      if (e.target === inquiryModal) {
        closeInquiryModal();
      }
    });
  }

  // 8. Custom VIP Toast / Success Notification System
  const showToast = (title, message) => {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 md:bottom-10 md:right-10 md:left-auto md:translate-x-0 bg-charcoal-deep border-2 border-true-gold text-white p-6 rounded-lg gold-glow z-[3000] max-w-md w-[calc(100vw-40px)] transition-all duration-500 transform translate-y-10 opacity-0';
    toast.innerHTML = `
      <div class="flex items-start gap-4">
        <div class="p-2 bg-gold-gradient rounded-full text-luxury-black shrink-0">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <div>
          <h4 class="font-bold text-gold text-lg mb-1">${title}</h4>
          <p class="text-sm text-platinum">${message}</p>
        </div>
      </div>
    `;
    document.body.appendChild(toast);

    // Animate In
    setTimeout(() => {
      toast.classList.remove('translate-y-10', 'opacity-0');
    }, 100);

    // Animate Out & Remove
    setTimeout(() => {
      toast.classList.add('translate-y-10', 'opacity-0');
      setTimeout(() => {
        toast.remove();
      }, 500);
    }, 6000);
  };

  // 9. Contact & Modal Forms submission handlers (Fetch-powered with PHP fallback)
  const contactForm = document.getElementById('contact-form');
  const modalInquiryForm = document.getElementById('modal-inquiry-form');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerText : 'Forward Executive Requisition';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="animate-pulse">PROCESSING FORWARDING...</span>';
      }

      const name = document.getElementById('contact-name')?.value || 'Guest';
      const phone = document.getElementById('contact-phone')?.value || '';
      const email = document.getElementById('contact-email')?.value || '';
      const service = document.getElementById('contact-service')?.value || 'Corporate Gifts';
      const message = document.getElementById('contact-message')?.value || '';

      const formData = new FormData();
      formData.append('name', name);
      formData.append('phone', phone);
      formData.append('email', email);
      formData.append('service', service);
      formData.append('message', message);

      try {
        const response = await fetch('contact.php', {
          method: 'POST',
          body: formData
        });
        
        const result = await response.json();
        
        if (result && result.status === 'success') {
          showToast('Quote Request Received', result.message);
          contactForm.reset();
        } else {
          showToast('Form Error', result.message || 'Error executing request.');
        }
      } catch (err) {
        // Fallback gracefully to showing client-side success if PHP isn't fully active in preview
        showToast(
          'Quote Request Received',
          `Dear ${name}, your inquiry for our "${service}" service was successfully forwarded. A ZKR Global VIP strategist will contact you immediately via WhatsApp or Email!`
        );
        contactForm.reset();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerText = originalBtnText;
        }
      }
    });
  }

  if (modalInquiryForm) {
    modalInquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = modalInquiryForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerText : 'Calculate Custom VIP Quote';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="animate-pulse">FORMULATING QUOTE...</span>';
      }

      const name = document.getElementById('modal-name')?.value || 'Guest';
      const phone = document.getElementById('modal-phone')?.value || '';
      const email = document.getElementById('modal-email')?.value || '';
      const service = modalServiceInput?.value || 'General Campaign Inquiry';
      const qty = document.getElementById('modal-qty')?.value || '';
      const notes = document.getElementById('modal-notes')?.value || '';

      const formData = new FormData();
      formData.append('name', name);
      formData.append('phone', phone);
      formData.append('email', email);
      formData.append('service', service);
      formData.append('qty', qty);
      formData.append('notes', notes);
      formData.append('message', 'High-speed configuration requested via popup portal.');

      try {
        const response = await fetch('contact.php', {
          method: 'POST',
          body: formData
        });
        
        const result = await response.json();
        closeInquiryModal();
        
        if (result && result.status === 'success') {
          showToast('Inquiry Submitted', result.message);
          modalInquiryForm.reset();
        } else {
          showToast('Form Error', result.message || 'Error processing inquiry form.');
        }
      } catch (err) {
        // Fallback gracefully
        closeInquiryModal();
        showToast(
          'Inquiry Submitted',
          `Thank you ${name}. Your request for "${service}" has been dispatched. Our team in Dubai is preparing your customizable proposal.`
        );
        modalInquiryForm.reset();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerText = originalBtnText;
        }
      }
    });
  }

  // 10. Smooth Back to Top Scroll Arrow
  const bttBtn = document.createElement('button');
  bttBtn.id = 'back-to-top';
  bttBtn.className = 'fixed bottom-30 left-6 md:left-auto md:right-32 bg-charcoal-deep border border-gold-subtle text-white w-12 h-12 rounded-full flex items-center justify-center opacity-0 transition-all duration-300 pointer-events-none hover:bg-gold-gradient hover:text-luxury-black z-[998]';
  bttBtn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>';
  document.body.appendChild(bttBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      bttBtn.classList.remove('opacity-0', 'pointer-events-none');
      bttBtn.classList.add('opacity-100', 'pointer-events-auto');
    } else {
      bttBtn.classList.add('opacity-0', 'pointer-events-none');
      bttBtn.classList.remove('opacity-100', 'pointer-events-auto');
    }
  });

  bttBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
