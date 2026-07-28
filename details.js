let crosses = [
  {
    id: 1,
    btn1: "Новинка",
    icon: "fa-regular fa-heart",
    img1: "img1.png",
    nomi: "Nike Air Zoom Pegasus 41",
    narxi: "12 490 ₽",
    btn2: "Купить",
  },
  {
    id: 2,
    btn1: "Новинка",
    icon: "fa-regular fa-heart",
    img1: "img2.png",
    nomi: "Nike Air Zoom Pegasus 41",
    narxi: "12 490 ₽",
    btn2: "Купить",
  },
  {
    id: 3,
    btn1: "Новинка",
    icon: "fa-regular fa-heart",
    img1: "img3.png",
    nomi: "Nike Air Zoom Pegasus 41",
    narxi: "12 490 ₽",
    btn2: "Купить",
  },
  {
    id: 4,
    btn1: "Новинка",
    icon: "fa-regular fa-heart",
    img1: "img2.png",
    nomi: "Nike Air Zoom Pegasus 41",
    narxi: "12 490 ₽",
    btn2: "Купить",
  },
  {
    id: 5,
    btn1: "Новинка",
    icon: "fa-regular fa-heart",
    img1: "img3.png",
    nomi: "Nike Air Zoom Pegasus 41",
    narxi: "12 490 ₽",
    btn2: "Купить",
  },
];
function yaratish() {
  let cards = document.querySelector(".cards");
  if (!cards) return;
  let cardHTML = crosses.map((e) => {
    return `
        <div class="card bg-[#F8F8F6] p-5 rounded-[25px]">
          <div class="ab-box flex items-center justify-between">
            <button class="text-white bg-black px-3 py-2 rounded-[20px]">${e.btn1}</button>
            <i class="${e.icon}"></i>
          </div>
          <div class="img-box my-[20px]">
          <img src="${e.img1}" alt="">
          </div>
          <h3 class="text-black font-semibold">${e.nomi}</h3>
          <div class="price flex items-center justify-between">
            <span class="text-black font-bold">${e.narxi}</span>
            <button class="text-white bg-black px-3 py-2 rounded-[20px]">${e.btn2}</button>
          </div>
        </div>
    `;
  });
  cards.innerHTML = cardHTML.join("");
}
yaratish();
