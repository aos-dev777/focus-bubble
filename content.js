const nudgeMessage = `
  🧠 Stay focused!
  You're currently on a distracting site.
  What’s your goal today? Knock it out first, then come back 😎
`;

// Dim the whole page
document.body.style.filter = 'blur(5px)';
document.body.style.transition = 'filter 0.5s';

// Create popup overlay
const nudgeBox = document.createElement('div');
nudgeBox.style.position = 'fixed';
nudgeBox.style.top = '20px';
nudgeBox.style.left = '20px';
nudgeBox.style.right = '20px';
nudgeBox.style.padding = '16px';
nudgeBox.style.background = '#fff';
nudgeBox.style.border = '2px solid #1a73e8';
nudgeBox.style.borderRadius = '12px';
nudgeBox.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
nudgeBox.style.zIndex = '9999';
nudgeBox.style.fontFamily = 'Segoe UI';
nudgeBox.innerText = nudgeMessage;

document.body.appendChild(nudgeBox);
