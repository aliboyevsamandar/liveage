const myBirthDate = new Date("2010-07-06T00:00:00");

const mainAgeEl = document.getElementById("mainAge");
const subAgeEl = document.getElementById("subAge");

setInterval(() => {
  const now = new Date();
  const diff = now - myBirthDate;

  const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  const months = Math.floor((diff / (1000 * 60 * 60 * 24 * 30.44)) % 12);
  const days = Math.floor((diff / (1000 * 60 * 60 * 24)) % 30.44);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  const milliseconds = diff % 1000;

  mainAgeEl.textContent = `${years} year ${months} month ${days} day`;
  subAgeEl.textContent = `${hours} hour ${minutes} minute ${seconds} second`;
}, 1);
