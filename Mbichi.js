// ====== Mfano wa data za habari ======
const newsData = [
  {
    img: "UBE.JPG",
    text: "Vita mashariki mwa DRC vinaendelea kuleta athari kubwa kwa wakazi wa maeneo hayo. Serikali ya DRC yaahidi kuongeza ulinzi."
  },
  {
    img: "IMB.JPG",
    text: "Jeshi la wazalendo lashirikiana na serikali kukomesha uvunjifu wa amani eneo la Fizi, amesema kamanda William Amuri."
  },
  {
    img: "Presse.JPG",
    text: "Ubembe TV yazindua kampeni ya kijamii kusaidia watoto yatima kwa kutoa elimu ya bure mtandaoni."
  }
];

// ====== Onyesha habari kwenye ukurasa ======
const container = document.querySelector(".content.Mbichi");

newsData.forEach(news => {
  const item = document.createElement("div");
  item.classList.add("Mbichi-item");
  item.innerHTML = `
    <img src="${news.img}" alt="Mbichi">
    <p>${news.text}</p>
  `;
  container.appendChild(item);
});
