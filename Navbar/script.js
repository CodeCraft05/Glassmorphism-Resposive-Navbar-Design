const links = document.querySelectorAll(".nav-links a");
const spotlight = document.querySelector(".spotlight");

links.forEach(link => {
  link.addEventListener("mouseenter", () => {
    const { offsetLeft, offsetWidth } = link;

    spotlight.style.width = offsetWidth + "px";
    spotlight.style.transform = `translateX(${offsetLeft}px)`;
  });
});

document.querySelector(".nav-links")
  .addEventListener("mouseleave", () => {
    spotlight.style.width = "0";
});
