
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('I LOVE U').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300); // 1000ms delay
      } else {
        // Wait 1.5 seconds and then start the transition to show the custom text
        setTimeout(startSceneTransition, 1500);
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);
};

function startSceneTransition() {
  document.body.classList.add("show-text");

  // Delay typing slightly so the flower transition starts first
  setTimeout(() => {
    typeMessage();
  }, 1200);
}

function typeMessage() {
  const messageText = "I'm still looking for a word stronger than 'I love you' to say to u... And yes, I love u more than a simple 'I love you. I choose u, and I will choose you over and over. Without any pause, without a doubt, in a heartbeat. I'll always keep choosing you. Will love you no matter what happens to you.";
  const messageElement = document.getElementById('message');
  let msgIndex = 0;

  function type() {
    if (msgIndex < messageText.length) {
      messageElement.innerHTML += messageText[msgIndex];
      msgIndex++;
      setTimeout(type, 80); // Smooth typewriter effect
    }
  }

  type();
}

// Background Music Control
window.addEventListener('DOMContentLoaded', () => {
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-control');
  
  if (!audio || !musicBtn) return;

  function updateMusicButtonState() {
    if (audio.paused) {
      musicBtn.classList.remove('playing');
      musicBtn.classList.add('paused');
    } else {
      musicBtn.classList.add('playing');
      musicBtn.classList.remove('paused');
    }
  }

  // Sync button state on audio play/pause
  audio.addEventListener('play', updateMusicButtonState);
  audio.addEventListener('pause', updateMusicButtonState);

  // Toggle playback
  musicBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Avoid triggering document-level click listener
    if (audio.paused) {
      audio.play().catch(err => console.log('Playback failed:', err));
    } else {
      audio.pause();
    }
  });

  // Autoplay attempt
  audio.play().then(() => {
    updateMusicButtonState();
  }).catch(() => {
    // Autoplay blocked, wait for user interaction to start the music
    musicBtn.classList.add('paused');
    
    const playOnInteraction = () => {
      audio.play().then(() => {
        updateMusicButtonState();
        document.removeEventListener('click', playOnInteraction);
        document.removeEventListener('touchstart', playOnInteraction);
      }).catch(err => console.log('Interaction playback failed:', err));
    };

    document.addEventListener('click', playOnInteraction);
    document.addEventListener('touchstart', playOnInteraction);
  });
});