document.addEventListener("DOMContentLoaded", () => {

  const intro = document.getElementById("intro-section");
  const birthday = document.getElementById("birthday-section");
  const startBtn = document.getElementById("startButton");
  const warningText = document.getElementById("warning-text");

  const ghost1 = document.getElementById("ghost1");
  const ghost2 = document.getElementById("ghost2");

  const wind = document.getElementById("windSound");
  const creepy = document.getElementById("creepyMusic");
  const surprise = document.getElementById("surpriseSound");
  const fireworks = document.getElementById("fireworksSound");
  const balloons = document.getElementById("balloonsSound");
  const happy = document.getElementById("happyMusic");

  const scaryTexts = [
    "Don't Touch...",
    "Are you sure?",
    "Something is watching you",
    "Last warning",
    "You shouldn't be here"
  ];

  // Change scary text
  setInterval(() => {
    warningText.textContent =
      scaryTexts[Math.floor(Math.random() * scaryTexts.length)];
  }, 2000);

  // Ghosts appear randomly
  setInterval(() => {
    ghost1.style.opacity = Math.random() > 0.5 ? "0.6" : "0";
    ghost2.style.opacity = Math.random() > 0.5 ? "0.6" : "0";
  }, 2500);

  startBtn.addEventListener("click", () => {

    // Start horror sounds (allowed after click)
    wind.volume = 0.5;
    creepy.volume = 0.4;
    wind.play();
    creepy.play();

    // Fade out intro
    intro.style.opacity = "0";

    setTimeout(() => {
      intro.classList.add("hidden-content");

      // Show birthday
      birthday.classList.remove("hidden-content");
      birthday.style.opacity = "1";

      // Stop horror
      wind.pause();
      creepy.pause();

      // Surprise 🎉
      surprise.play();
      fireworks.play();
      balloons.play();

      happy.volume = 0.6;
      happy.play();

    }, 1500);
  });

});