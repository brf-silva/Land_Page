const next = document.getElementById("next");
const back = document.getElementById("back");
const imagen = document.querySelectorAll(".slide img");
const slide = document.querySelector(".slide");
const slideContainer = document.querySelector(".slide-container");
const search = document.querySelector(".search");
const clearBnt = document.getElementById("clear-bnt");
let index = 0;

search.addEventListener("input", () => {
  if (search.value.trim() !== "") {
    clearBnt.classList.remove("hide");
  } else {
    clearBnt.classList.add("hide");
  }
});

clearBnt.addEventListener("focus", () => {
  search.value = "";
  clearBnt.classList.add("hide");
});

next.addEventListener("click", () => {
  index++;

  if (index >= imagen.length) {
    index = 0;
  }

  slide.style.transform = `translateX(-${index * 100}%)`;
});

back.addEventListener("click", () => {
  if (index > 0) {
    index--;

    slide.style.transform = `translateX(-${index * 100}%)`;
  }
});

slideContainer.addEventListener("mouseenter", () => {
  next.classList.remove("hide");
  back.classList.remove("hide");
});

slideContainer.addEventListener("mouseleave", () => {
  next.classList.add("hide");
  back.classList.add("hide");
});
