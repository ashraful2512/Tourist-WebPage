const touristSpots = [
  {
    name: "Goa Beach",
    image: "goa.jpeg",
  },
  {
    name: "Ooty",
    image: "ooty.jpeg",
  },
  {
    name: "Kerala Backwaters",
    image: "kerala.jpeg",
  },
  {
    name: "Hampi",
    image: "hampi.jpeg",
  },
  { name: "Rishikesh", image: "rishikesh.jpeg" },
  {
    name: "Jaipur",
    image: "jaipur.jpeg",
  },
  {
    name: "Kalpa",
    image: "kalpa.jpeg",
  },
  {
    name: "Sandakphu",
    image: "sandakphu.jpeg",
  },
];

const container = document.getElementById("spots");

touristSpots.forEach((spot) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${spot.image}">
    <h3>${spot.name}</h3>
  `;
  container.appendChild(card);
});
