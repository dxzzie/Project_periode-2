const endDate = new Date(2026, 11, 18).getTime();
  const display = document.getElementById("countdown");

  const timer = setInterval(() => {
    const left = endDate - Date.now();

    if (left <= 0) {
      display.textContent = "The countdown is over!";
      clearInterval(timer);
      return;
    }

    const days = Math.floor(left / 86400000);
    const hours = Math.floor(left / 3600000) % 24;
    const minutes = Math.floor(left / 60000) % 60;
    const seconds = Math.floor(left / 1000) % 60;

    display.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, 1000);