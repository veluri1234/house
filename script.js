
function handleSearch() {
    const inputElement = document.getElementById("searchInput");
    const inputValue = inputElement.value.trim();

    if (inputValue === "") {
        alert("Please enter a ZIP code or city.");
    } else {
        alert("Searching for: " + inputValue);
    }
}


document.addEventListener("DOMContentLoaded", function () {
    const searchBtn = document.querySelector("button");
    searchBtn.addEventListener("click", handleSearch);
});




const carouselItems = document.querySelectorAll('.carousel-item');
const indicatorDots = document.querySelectorAll('.indicator-dot');

let currentIndex = 0;


function updateCarousel(index) {
    carouselItems.forEach(item => item.classList.remove('active'));
    indicatorDots.forEach(dot => dot.classList.remove('active'));

    carouselItems[index].classList.add('active');
    indicatorDots[index].classList.add('active');
}


indicatorDots.forEach(dot => {
    dot.addEventListener('click', () => {
        currentIndex = Number(dot.dataset.index);
        updateCarousel(currentIndex);
    });
});


setInterval(() => {
    currentIndex = (currentIndex + 1) % carouselItems.length;
    updateCarousel(currentIndex);
}, 5000);