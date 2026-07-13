const featuredImg = document.getElementById('featured-img');
const thumbnails = document.querySelectorAll('.thumb');

// Loop through each thumbnail and add a click event listener
thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', function() {
        
        // 1. Get the custom high-res image link from data-large attribute
        const newSrc = this.getAttribute('data-large');
        
        // 2. Fade out the current main image slightly for a smooth transition
        featuredImg.style.opacity = '0.3';
        
        setTimeout(() => {
            // 3. Swap the source to the new clicked image
            featuredImg.setAttribute('src', newSrc);
            // Fade the main image back in
            featuredImg.style.opacity = '1';
        }, 200);

        // 4. Remove the 'active' border style from all thumbnails
        thumbnails.forEach(t => t.classList.remove('active'));
        
        // 5. Add 'active' border style to the current clicked thumbnail
        this.classList.add('active');
    });
});