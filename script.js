let timeLeft = 3600;
let intervalId = null;

function minsHours (seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    var formatted = mins.toString().padStart(2, '0') + ':' + secs.toString().padStart(2, '0');
    return formatted
}

document.getElementById('startBtn').addEventListener('click', () => {
  if (intervalId || timeLeft <= 0) return;
  intervalId = setInterval(() => {
    timeLeft--;
    document.getElementById('timer').textContent = minsHours(timeLeft);
    if (timeLeft <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      document.getElementById('message').textContent = '    Timer complete!';
    }
  }, 1000);
});

function timerReset () {
    timeLeft = 3600;
    document.getElementById('timer').textContent = minsHours(timeLeft);
    document.getElementById('message').textContent = '';
}

document.addEventListener('mousemove', () => {
    if (intervalId) {
        timerReset(); 
    }
})

document.addEventListener('keypress', () => {
    if(intervalId) {
        timerReset();
    }
})

document.getElementById('timer').textContent=minsHours(timeLeft);



