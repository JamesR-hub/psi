const closeOrder = document.getElementById('closeOrder')
const doneBtn = document.getElementById('doneButton')

function openSection(sectionId) {
  const sections = document.querySelectorAll('.hero');

  sections.forEach(section => {
    section.classList.remove('active');
  });

  document.getElementById(sectionId).classList.add('active');
}
function openOrder() {
  document.getElementById("popup").style.display = "flex";
}
closeOrder.addEventListener('click', () => {
  document.getElementById("popup").style.display = "none";
  document.getElementById("orderModal").style.display = "flex"
})


