// const btn = document.querySelector('button');
// btn.addEventListener('scrol', () => {
//     console.log('san bosidn')
// })

// const items = document.querySelectorAll('li')
// items.forEach((items)=>{
//     items.addEventListener('click', (e) => {
//         console.log('item cliked')
//     })
// })
// li larni hammasini chiqazish


// const items = document.querySelectorAll('li')
// items.forEach((items)=>{
//     items.addEventListener('click', (e) => {
//         console.log(e.target)
//     })
// })
// li ichidagilar chiqzidai


// const items = document.querySelectorAll('li')
// items.forEach((items) => {
//     items.addEventListener('click', (e) => {
//         e.target.style.backgroundColor = 'green'
//         e.target.style.borderRadius ='50px'
//     })
// })
// style da

function updateClock() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

setInterval(updateClock, 1000);
updateClock();