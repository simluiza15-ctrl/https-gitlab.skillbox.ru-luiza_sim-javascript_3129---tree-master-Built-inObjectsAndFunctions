const giftArr = [
    {
        title: "Скидка 20% на первую покупку в нашем магазине!",
        icon: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
    },
    {
        title: "Скидка 10% на всё!",
        icon: "https://cdn-icons-png.flaticon.com/512/808/808439.png"
    },
    {
        title: "Подарок при первой покупке в нашем магазине!",
        icon: "https://cdn-icons-png.flaticon.com/512/2541/2541988.png"
    },
    {
        title: "Бесплатная доставка для вас!",
        icon: "https://cdn-icons-png.flaticon.com/512/3500/3500833.png"
    },
    {
        title: "Сегодня день больших скидок!",
        icon: "https://cdn-icons-png.flaticon.com/512/4844/4844460.png"
    }
];

function showPopup() {
    const randomGift = giftArr[Math.floor(Math.random() * giftArr.length)];

    const popup = document.createElement("div");
    popup.className = "popup-container";

    popup.innerHTML = `
    <div class="popup">
      <img src="${randomGift.icon}" alt="gift">
      <div>
        <p class="popup-title">${randomGift.title}</p>
        <button class="popup-btn">Отлично!</button>
      </div>
    </div>
  `;

    document.body.appendChild(popup);

    popup.querySelector(".popup-btn").addEventListener("click", () => {
        popup.remove();
    });
}

setTimeout(showPopup, 3000);
