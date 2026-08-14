var index = 0;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("last").addEventListener('click', () => move(false));
    document.getElementById("next").addEventListener('click', () => move(true));

    document.querySelector("footer").classList.add("bg-ts");
    document.querySelector("header").classList.add("bg-ts");
    const btns = document.getElementsByClassName("btn");
    Array.from(btns).forEach(btn => { btn.classList.add("bg-ts");});

    const now = new Date();
    let age = now.getFullYear() - 2006;
    const month = now.getMonth() - 2;
    if (month < 0 || (month == 0 && now.getDate() < 12)) age--;
    document.getElementById("age").innerHTML = age;
    document.getElementById("years").innerHTML = now.getFullYear() - 2019; 
});

function move(pos){
    index = pos? index + 1 : index - 1;
    if (index < 0) index = 2;
    if (index > 2) index = 0;
    const slider = document.getElementById("slider-content");
    slider.style.transform = `translateX(${index * -100}vw)`;
    const colors = ["#418a69","#4b418a", "#8a4161"];
    const root = document.documentElement;
    root.style.setProperty("--def-color", colors[index]);
}