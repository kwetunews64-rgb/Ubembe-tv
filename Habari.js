// script.js

document.addEventListener("DOMContentLoaded", () => {
  const habariItems = document.querySelectorAll(".habari-item");

  // Scroll animation - habari zinaonekana polepole
  function showOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    habariItems.forEach(item => {
      const boxTop = item.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        item.classList.add("visible");
      } else {
        item.classList.remove("visible");
      }
    });
  }

  window.addEventListener("scroll", showOnScroll);
  showOnScroll(); // run once on load

  // Video popup effect
  const videos = document.querySelectorAll("video");
  videos.forEach(video => {
    video.addEventListener("click", () => {
      if (video.requestFullscreen) {
        video.requestFullscreen();
      } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
      } else if (video.msRequestFullscreen) {
        video.msRequestFullscreen();
      }
    });
  });
});
