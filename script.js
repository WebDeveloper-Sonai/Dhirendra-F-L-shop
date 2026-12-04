const wineArray = document.querySelectorAll(".wine-wrapper");
const photos = document.querySelector(".photos");
const previousButton = document.querySelector(".photo-previous");
const nextButton = document.querySelector(".photo-next");
const title = document.querySelector("h1");
const description = document.querySelector(".wine-info");
const wineWheel = document.querySelector(".wine-wheel");
const fruitsWheel = document.querySelector(".fruits-wheel");
const wineText = document.querySelector(".wine-text");
const wheelWines = wineWheel.querySelectorAll("img");
const wheelFruits = fruitsWheel.querySelectorAll("img");

let currentwine = wineArray[0];
let deg = -45;
let wheelPosition = 0;

const winePositions = [
  "dynamic-wine-1",
  "dynamic-wine-2",
  "dynamic-wine-3",
  "dynamic-wine-4",
];
const fruitPositions = [
  "dynamic-fruits-1",
  "dynamic-fruits-2",
  "dynamic-fruits-3",
  "dynamic-fruits-4",
];

function updateWheelImages(images, activeIndex, positions) {
  images.forEach((image, imageIndex) => {
    image.classList.toggle("active", imageIndex === activeIndex);
    positions.forEach((position) => image.classList.remove(position));
    image.classList.add(positions[wheelPosition]);
  });
}

function updatePhotoButtons() {
  const maxScroll = photos.scrollWidth - photos.clientWidth;
  previousButton.disabled = photos.scrollLeft <= 1;
  nextButton.disabled = photos.scrollLeft >= maxScroll - 1;
}

function scrollPhotos(direction) {
  photos.scrollBy({
    left: direction * photos.clientWidth * 0.8,
    behavior: "smooth",
  });
}

previousButton.addEventListener("click", () => scrollPhotos(-1));
nextButton.addEventListener("click", () => scrollPhotos(1));
photos.addEventListener("scroll", updatePhotoButtons);
window.addEventListener("resize", updatePhotoButtons);
updatePhotoButtons();

const wineData = [
  {
    name: "100 Pipers",
    descriptioN:
      "100 Pipers is a is a popular blended Scotch whisky produced by Pernod Ricard. Originally introduced by Seagram in 1965, it is distilled in Scotland and bottled locally in India.",
    backgroundColor:
      "linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%, rgba(0,212,255,1) 100%)",
  },
  {
    name: "Haywards 5000",
    descriptioN:
      "A luscious elixir extracted from ripe plums. Bursting with rich flavor and natural sweetness, it delivers a refreshing and satisfying experience. Indulge in the succulent essence of plums while enjoying the numerous health benefits it offers.",
    backgroundColor:
      "linear-gradient(90deg, rgba(2,19,45,1) 4%, rgba(120,109,181,1) 49%, rgba(230,132,132,1) 100%, rgba(0,212,255,1) 100%)",
  },
  {
    name: "Bagpiper Classic",
    descriptioN:
      "A vibrant and tangy elixir extracted from ripe kiwis. Packed with essential nutrients, it offers a refreshing and invigorating experience. The perfect balance of sweetness and tanginess makes it a popular choice for a healthy and flavorful beverage.",
    backgroundColor:
      "linear-gradient(90deg, rgba(9,111,55,1) 0%, rgba(39,196,129,1) 49%, rgba(47,209,232,1) 100%, rgba(0,212,255,1) 100%)",
  },
  {
    name: "Ballantine's Finest",
    descriptioN:
      "Ballantine's Finest is a refreshing fresh fruit wine that is full of vitamin C and antioxidants and lot of invigorating flavor. Apart from fresh and ripe strawberries, this recipe also uses lime wine to make it tantalizing.",
    backgroundColor:
      "linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%, rgba(0,212,255,1) 100%)",
  },
  {
    name: "Blenders Pride",
    descriptioN: "A smooth, refined whisky with a rich and balanced character.",
    backgroundColor:
      "linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%)",
  },
  {
    name: "Heineken",
    descriptioN: "A crisp, refreshing beer with a bright malt character.",
    backgroundColor:
      "linear-gradient(90deg, rgba(9,111,55,1) 0%, rgba(39,196,129,1) 49%, rgba(47,209,232,1) 100%)",
  },
  {
    name: "Honey Bee",
    descriptioN: "A smooth whisky with warm notes and an inviting finish.",
    backgroundColor:
      "linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%)",
  },
  {
    name: "Jack Daniel",
    descriptioN: "A Tennessee whiskey with mellow oak character.",
    backgroundColor:
      "linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%)",
  },
  {
    name: "Johnnie Walker",
    descriptioN: "A blended Scotch whisky with depth and a smoky finish.",
    backgroundColor:
      "linear-gradient(90deg, rgba(2,19,45,1) 4%, rgba(120,109,181,1) 49%, rgba(230,132,132,1) 100%)",
  },
  {
    name: "Magic Moments Apple",
    descriptioN: "A crisp apple vodka with refreshing fruit flavor.",
    backgroundColor:
      "linear-gradient(90deg, rgba(9,111,55,1) 0%, rgba(39,196,129,1) 49%, rgba(47,209,232,1) 100%)",
  },
  {
    name: "Magic Moments Pure Grain",
    descriptioN: "A clean, smooth vodka for cocktails or sipping.",
    backgroundColor:
      "linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%)",
  },
  {
    name: "Mansion House",
    descriptioN: "A distinctive whisky with a warm, satisfying finish.",
    backgroundColor:
      "linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%)",
  },
  {
    name: "Morpheus",
    descriptioN: "A premium brandy with a rich aroma and smooth oak notes.",
    backgroundColor:
      "linear-gradient(90deg, rgba(2,19,45,1) 4%, rgba(120,109,181,1) 49%, rgba(230,132,132,1) 100%)",
  },
  {
    name: "Old Monk",
    descriptioN: "A classic dark rum with mellow vanilla and caramel notes.",
    backgroundColor:
      "linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%)",
  },
  {
    name: "Royal Stag",
    descriptioN: "A bold whisky with a smooth, balanced character.",
    backgroundColor:
      "linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%)",
  },
  {
    name: "Smirnoff",
    descriptioN: "A versatile vodka with clean taste and a crisp finish.",
    backgroundColor:
      "linear-gradient(90deg, rgba(2,19,45,1) 4%, rgba(120,109,181,1) 49%, rgba(230,132,132,1) 100%)",
  },
  {
    name: "Glenlivet",
    descriptioN: "A refined single malt Scotch whisky with orchard fruit notes.",
    backgroundColor:
      "linear-gradient(90deg, rgba(9,111,55,1) 0%, rgba(39,196,129,1) 49%, rgba(47,209,232,1) 100%)",
  },
  {
    name: "VAT 69",
    descriptioN: "A mellow blended Scotch whisky with an approachable finish.",
    backgroundColor:
      "linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%)",
  },
];

wineArray.forEach((element, index) => {
  element.addEventListener("click", () => {
    document.querySelector("main").style.background =
      wineData[index].backgroundColor;
    deg -= 90;
    wheelPosition = (wheelPosition + 1) % winePositions.length;
    wineWheel.style.transform = `rotate(${deg}deg)`;
    fruitsWheel.style.transform = `rotate(${deg}deg)`;
    updateWheelImages(wheelWines, index, winePositions);
    updateWheelImages(wheelFruits, index, fruitPositions);
    title.innerHTML = wineData[index].name;
    description.innerHTML = wineData[index].descriptioN;
    currentwine.classList.remove("activePhoto");
    element.classList.add("activePhoto");
    currentwine = element;
    wineText.classList.add("fade-in");
    setTimeout(() => {
      wineText.classList.remove("fade-in");
    }, 1500);
  });
});
