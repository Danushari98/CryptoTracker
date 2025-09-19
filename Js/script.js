const coins = [
  { name: "Bitcoin", symbol: "BTC", price: "$66,000" },
  { name: "Ethereum", symbol: "ETH", price: "$3,500" },
  { name: "Solana", symbol: "SOL", price: "$150" },
  { name: "Ripple", symbol: "XRP", price: "$0.55" },
  { name: "Dogecoin", symbol: "DOGE", price: "$0.08" }
];

const coinList = document.getElementById("coinList");

coins.forEach(coin => {
  const card = document.createElement("div");
  card.className = "coin";
  card.innerHTML = `
    <h4>${coin.name} (${coin.symbol})</h4>
    <p>Price: ${coin.price}</p>
  `;
  coinList.appendChild(card);
});
