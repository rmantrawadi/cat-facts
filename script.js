const catFacts = [
  "Cats spend 70% of their lives sleeping — that's 13 to 16 hours a day!",
  "A group of cats is called a clowder.",
  "Cats have over 20 muscles that control each ear independently.",
  "A cat's nose print is unique, like a human fingerprint.",
  "Cats can rotate their ears 180 degrees.",
  "The world's richest cat inherited $12.5 million from its owner.",
  "Cats can jump up to six times their body length in a single bound.",
  "A cat's purr vibrates at a frequency that may promote healing.",
  "Ancient Egyptians worshipped cats and mummified them alongside humans.",
  "Cats have a special organ that allows them to taste scents in the air.",
  "The average cat can run up to 30 mph for short distances.",
  "Cats have 230 bones — humans have 206.",
  "A cat's whiskers are roughly as wide as its body, helping it judge spaces.",
  "Cats sweat through their paw pads, not their skin.",
  "The oldest known pet cat existed 9,500 years ago.",
  "Cats can make over 100 different sounds; dogs only make about 10.",
  "A cat's heart beats nearly twice as fast as a human's.",
  "Cats have a third eyelid called a nictitating membrane.",
  "The largest cat breed is the Maine Coon, which can weigh up to 25 lbs.",
  "Cats use their tails for balance and communication.",
  "A cat's brain is 90% similar to a human's — more than a dog's.",
  "Cats walk by moving both right legs, then both left legs.",
  "The record for the longest cat ever measured is over 48 inches.",
  "Cats can see in light six times dimmer than what humans need.",
  "A cat named Stubbs was mayor of Talkeetna, Alaska for 20 years.",
];

const factText = document.getElementById("factText");
const factBtn = document.getElementById("factBtn");
const factCard = document.querySelector(".fact-card");

let lastFactIndex = -1;

function getRandomFact() {
  let index;
  do {
    index = Math.floor(Math.random() * catFacts.length);
  } while (index === lastFactIndex && catFacts.length > 1);

  lastFactIndex = index;
  return catFacts[index];
}

function showFact() {
  factBtn.classList.add("loading");
  factCard.classList.remove("reveal");

  void factCard.offsetWidth;

  const fact = getRandomFact();
  factText.textContent = fact;
  factCard.classList.add("reveal");

  setTimeout(() => {
    factBtn.classList.remove("loading");
  }, 300);
}

factBtn.addEventListener("click", showFact);
