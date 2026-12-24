
let count = 0;

function updateCounter() {
    document.getElementById("count").innerText = count;

    document.getElementById("positive").innerText =
        count > 0 ? count : 0;

    document.getElementById("negative").innerText =
        count < 0 ? count : 0;

    document.getElementById("zero").innerText =
        count === 0 ? count : 0;
}

function increment() {
    count++;
    updateCounter();
}
function decrement() {
    count--;
    updateCounter();
}
function reset() {
    count = 0;
    updateCounter();
}
