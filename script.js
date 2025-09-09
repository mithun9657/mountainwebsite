let head = document.getElementById("head");
let part2 = document.getElementById("part2");
let part3 = document.getElementById("part3");

window.addEventListener("scroll", () => {
    let scrollY = window.scrollY;

    head.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.2}px))`;

    part2.style.transform = `translateY(${scrollY * 0.5}px)`;

    part3.style.transform = `translateY(${scrollY * 0.8}px)`;
});
