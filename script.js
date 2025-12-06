
const display = document.querySelector('.display h1');
const decreaseCount = document.querySelector('.decrease');
const resetCount = document.querySelector('.reset');
const increaseCount = document.querySelector('.increase');

var myCount = {
  count: 0
}

let currentCount = 0;

decreaseCount.addEventListener('click', () => {
  if (currentCount == 0) {
    myCount.count = 0;
  } else {
    currentCount--;
    myCount.count = currentCount;
  }
  display.textContent = myCount.count;
});

increaseCount.addEventListener('click', () => {
  currentCount++;
  myCount.count = currentCount;
  display.textContent = myCount.count;
});

resetCount.addEventListener('click', () => {
  currentCount = 0;
  myCount.count = currentCount;
  display.textContent = myCount.count;
})





