let btn = document.querySelector("button");
let header = document.querySelector("h1");


 let count = 0;

btn.addEventListener("click",() => {
    count++;
    header.textContent = count;
}
)
