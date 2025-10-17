const burger = document.querySelector('.header__burger');
const nav = document.querySelector('.header__navigation');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.classList.toggle('lock');
});

// ----------------------

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const popup = document.getElementById('popup');
    popup.classList.add('active');
});

document.getElementById('closePopup').addEventListener('click', function () {
    const popup = document.getElementById('popup');
    popup.classList.remove('active');
});


// ------------------------

