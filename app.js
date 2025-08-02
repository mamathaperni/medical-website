
window.onload = function () {
  alert("Welcome to Healthy Life Medical Website!");
};


function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}


document.getElementById('appointmentForm').addEventListener('submit', function (e) {
  e.preventDefault();
  alert("Thank you! Your appointment has been booked.");
  this.reset();
});

