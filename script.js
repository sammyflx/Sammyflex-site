// Simple interactivity example: Smooth scroll when clicking header button
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.querySelector('header .btn');
    btn.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector('#contact');
        target.scrollIntoView({behavior: 'smooth'});
    });

    // Optional: Add alert on WhatsApp button
    const waBtn = document.querySelector('#contact a[href*="wa.me"]');
    waBtn.addEventListener('click', function() {
        alert("Opening WhatsApp to contact Sammy Flex!");
    });
});