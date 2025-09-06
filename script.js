const shareBtn = document.querySelector(".share-btn");
const flexRow = document.querySelector(".flex-row");


shareBtn.addEventListener("click", () => {
  if (window.matchMedia("(max-width: 980px)").matches) {
    flexRow.classList.toggle("active");
  } else {
    shareBtn.classList.toggle("active");
  }
});
