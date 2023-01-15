
const slider = document.querySelector(".scrollable");
const sliderLogos = document.querySelector(".logosContainer");
let mouseDown = false;
let startX, scrollLeft;

let startDragging = function (e) {
  mouseDown = true;
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
};
let startDraggingLogos = function (e) {
  mouseDown = true;
  startX = e.pageX - sliderLogos.offsetLeft;
  scrollLeft = sliderLogos.scrollLeft;
};
let stopDragging = function (event) {
  mouseDown = false;
};

slider.addEventListener("mousemove", (e) => {
  e.preventDefault();
  if (!mouseDown) {
    return;
  }
  const x = e.pageX - slider.offsetLeft;
  const scroll = x - startX;
  slider.scrollLeft = scrollLeft - scroll;
});

sliderLogos.addEventListener("mousemove", (e) => {
  e.preventDefault();
  if (!mouseDown) {
    return;
  }
  const x = e.pageX - slider.offsetLeft;
  const scroll = x - startX;
  sliderLogos.scrollLeft = scrollLeft - scroll;
});

// Add the event listeners
slider.addEventListener("mousedown", startDragging, false);
slider.addEventListener("mouseup", stopDragging, false);
slider.addEventListener("mouseleave", stopDragging, false);

sliderLogos.addEventListener("mousedown", startDragging, false);
sliderLogos.addEventListener("mouseup", stopDragging, false);
sliderLogos.addEventListener("mouseleave", stopDragging, false);
