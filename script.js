const startYear = 2024; 
const currentYear = new Date().getFullYear();
const yearSpan = document.getElementById("current-year");

if (currentYear > startYear) {
    yearSpan.textContent = `${startYear} - ${currentYear}`;
} else {
    yearSpan.textContent = currentYear;
}

const toggle = document.getElementById('mode-toggle')
toggle.addEventListener('change', () =>{
    document.body.classList.toggle('dark');
});
const cards = document.querySelectorAll('.card');
const modal = document.getElementById('modal');
const closebtn = document.querySelector('.close');
const modalTitle = modal.querySelector('h2');

cards.forEach(card => {
    card.addEventListener('click', () =>{
        modal.style.display = 'flex';
        modalTitle.textContent = 'Lorem Ipsum';
    })
})

closebtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if(e.target === modal) {
        modal.style.display = 'none';
    }

});

