document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Slightly before it fully enters viewport
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed if you only want it to animate once
                // observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // Simple interaction for the disabled checkboxes just for effect
    const checkboxes = document.querySelectorAll('.bucket-item');
    checkboxes.forEach(item => {
        item.addEventListener('click', () => {
            const checkbox = item.querySelector('input[type="checkbox"]');
            // Since it's disabled, we manually toggle it for the visual effect if the user clicks the card
            if(checkbox.disabled) {
                checkbox.disabled = false;
                checkbox.checked = !checkbox.checked;
                checkbox.disabled = true;
            }
        });
    });

    // Memory Reveal Interaction
    const memories = document.querySelectorAll('.hidden-memory');
    memories.forEach(memory => {
        memory.addEventListener('click', () => {
            memory.classList.add('revealed');
        });
    });
});
