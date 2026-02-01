const contactForm = document.getElementById('contactForm');
const popup = document.getElementById('popup');
const orderModal = document.getElementById('orderModal');
const doneBtn = document.getElementById('doneButton');
const productInput = document.getElementById('productName');

function openSection(sectionId){
  const sections = document.querySelectorAll('.hero');
  sections.forEach(s => s.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
}

// Open popup and set product name
function openOrder(productName){
  productInput.value = productName;
  popup.style.display = 'flex';
}

// Submit contact form
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  popup.style.display = 'none';
  orderModal.style.display = 'flex';
});

// Close order modal
doneBtn.addEventListener('click', () => {
  orderModal.style.display = 'none';
});
