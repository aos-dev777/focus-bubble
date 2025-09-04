// 🧠 Load saved goal on popup open
document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.sync.get(['focusGoal'], (data) => {
      const goal = data.focusGoal || '';
      document.getElementById('savedGoal').textContent = goal ? `🎯 ${goal}` : '';
    });
  });
  
  // 📝 Save today's goal
  document.getElementById('saveGoal').addEventListener('click', () => {
    const goal = document.getElementById('goalInput').value;
    chrome.storage.sync.set({ focusGoal: goal }, () => {
      document.getElementById('savedGoal').textContent = `🎯 ${goal}`;
      document.getElementById('goalInput').value = '';
    });
  });
  
  // ⏱ Pomodoro Timer Logic
  let timer;
  let minutes = 25;
  let seconds = 0;
  let running = false;
  
  const updateTimerDisplay = () => {
    const min = String(minutes).padStart(2, '0');
    const sec = String(seconds).padStart(2, '0');
    document.getElementById('timer').textContent = `${min}:${sec}`;
  };
  
  const startTimer = () => {
    if (running) return;
    running = true;
    timer = setInterval(() => {
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(timer);
          alert("⏰ Time's up! Take a break.");
          running = false;
          minutes = 25;
          seconds = 0;
          updateTimerDisplay();
          return;
        } else {
          minutes--;
          seconds = 59;
        }
      } else {
        seconds--;
      }
      updateTimerDisplay();
    }, 1000);
  };
  
  document.getElementById('start').addEventListener('click', startTimer);
  
  document.getElementById('reset').addEventListener('click', () => {
    clearInterval(timer);
    running = false;
    minutes = 25;
    seconds = 0;
    updateTimerDisplay();
  });
  
  updateTimerDisplay(); // Set initial display
  
  // 🚫 Focus Mode Toggle (save state to storage)
  document.getElementById('focusToggle').addEventListener('change', (e) => {
    chrome.storage.sync.set({ focusMode: e.target.checked });
  });
  