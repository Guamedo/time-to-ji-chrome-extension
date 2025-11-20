
const timer = document.querySelector('#timer');

const jiStartDate = new Date(2026, 5, 22, 8, 0, 0);

updateTimer();

function updateTimer() {
  const nowDate = new Date();

  const diff = jiStartDate - nowDate;
  if(diff > 0){
    const diffSeconds = Math.floor(diff / 1000);
    const days = Math.floor(diffSeconds / (3600 * 24));
    const hours = Math.floor(diffSeconds % (3600 * 24) / 3600);
    const minutes = Math.floor(diffSeconds % 3600 / 60);
    const seconds = diffSeconds % 60;
    timer.innerHTML = `${days.toString().padStart(2, '0')}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }else{
    timer.innerHTML = '00:00:00:00';
  }
}

setInterval(updateTimer, 1000);