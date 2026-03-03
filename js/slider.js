var slider = tns({
  container: ".testimonialSlider",
  items: 1,
  slideBy: "page",
  speed: 100,
  autoplay: true,
  controlsContainer: "#controls",
  prevButton: '.prev',
  nextButton: '.next',
  nav: true,
  navPosition: "bottom",
  autoplayButtonOutput: false,
  rewind: true,
  navContainer: ".tns-nav"
});

const prev = document.querySelector('.prev');

prev.addEventListener("click",(event)=>{
    event.preventDefault();
});
const next = document.querySelector(".next");

next.addEventListener("click", (event) => {
  event.preventDefault();
});
