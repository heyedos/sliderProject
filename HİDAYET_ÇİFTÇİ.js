(() => {
  const init = async () => {
    const url = window.location.href;
    if (url !== "https://www.e-bebek.com/") {
      console.log("Wrong Page");
      return;
    }
    buildHTML();
    buildCSS();
    await fetchData();
    setEvents();
  };

  const buildHTML = () => {
    const starIcon = `<i class="fa-solid fa-star" style="color:#F4A722;"></i>`;
    const emptyStarIcon = `<i class="fa-regular fa-star" style="color:#F4A722;"></i>`;
    const leftArrow = `<i class="fa-solid fa-chevron-left" style="color:#FCA426;"></i>`;
    const rightArrow = `<i class="fa-solid fa-chevron-right" style="color:#FCA426;"></i>`;
    const heartIcon = `<i class="fa-regular fa-heart" style="color:#FCA426;"></i>`;
    const discountArrow = `<i class="fa-solid fa-arrow-down" style="color:#FFF;"></i>`;

    const html = `
        <div class="loader">...Loading</div>
        <div class="crousel">
          <div class="crousel-arrow" id="leftArrow">${leftArrow}</div>
          <div class="slider-container">
            <div class="header-Text">
              <h2>BEĞENEBİLECEĞİNİZİ DÜŞÜNDÜKLERİMİZ</h2>
            </div>
            <div class="slider-Content">${Array(8)
              .fill()
              .map(
                () => `<div class="slider-card">
                <div class="item-content">
                  <div class="image-top">
                    <div class="icon-Heart ">${heartIcon}</div>
                    <img
                      class="productImg"
                      src="https://cdn05.e-bebek.com/mnresize/300/300/media/p/organik-6li-agiz-mendili-24x24-cm_8682766103779_01.jpg"
                      alt="mendil"
                    />
                  </div>
                  <div class="item-description">
                    <b class="productName">HelloBaby - </b>
                    <p class="item-desc">
                      Yenidoğan 6lı Ağız Mendili 24x24cm Unisex
                    </p>
                  </div>
                  <div class="review-content">
                    ${Array(4)
                      .fill()
                      .map(() => starIcon)
                      .join("")}
                      ${emptyStarIcon}
                    <p class="review-Number">(37)</p>
                  </div>
                  <div class="item-Price">
                    <div class="discountAmount">
                      <p class="net-Price">89.99 TL</p>
                      <p class="discountRate">%0</p>
                      <p class="discountIcon">${discountArrow}</p>
                    </div>
                    <p class="previoesPrice">89.99 TL</p>
                  </div>
                  <div>
                    <p class="campaignText">Farklı ürünlerde 3 al 2 öde</p>
                  </div>
                </div>
                <div class="purchaseButton">
                  <button class="btnPurchase">Sepete Ekle</button>
                </div>
              </div>`
              )
              .join("")}</div>
          </div>
          <div class="crousel-arrow" id="rightArrow">${rightArrow}</div>
        </div>`;

    const productDetailElement = document.querySelector(".banner > .container");
    if (productDetailElement) {
      productDetailElement.insertAdjacentHTML("beforeend", html);
    } else {
      console.error("Could not find element to append carousel, wrong page");
    }
  };

  const buildCSS = () => {
    const css = `
    .crousel {
      background-color: white;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1em;
      padding: 1em;
      width: 100%;
      height: 100%;
    }
    .crousel-arrow,
    .header-Text,
    .btnPurchase {
      background-color: #fdf6ea;
    }
    .header-Text > h2,
    .btnPurchase {
      color: #f18800;
      font-weight: 600;
    }
    .header-Text {
      margin-top: 1em;
      padding: 2em 4em;
      border-radius: 2em 2em 0 0;
    }
    .crousel-arrow {
      cursor: pointer;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: .5em .75em;
      font-size: 15px;
    }

    .slider-Content {
      display: flex;
      justify-content: space-between;
      flex-grow: 1;
      gap: 1em;
      padding-top: 1em;
      padding-bottom: 1em;
      box-shadow: 0 1px #f0f0f0;
      border-radius: 0 0 3em 3em;
    }

    .slider-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 0.5em;
      width: 100%;
      flex: 1;
      border: 1px solid #f0f0f0;
      border-radius: 1em;
    }
    
    .slider-Content > .slider-card:nth-child(n+6) {
      display: none;
    }

    .item-content {
      display: flex;
      flex-grow: 1;
      flex-direction: column;
      align-items: stretch;
    }

    .item-desc, .net-Price {
      color: #6f6f6e;
    }

    .purchaseButton {
      display: flex;
      width: 100%;
      align-items: center;
      justify-content: center;
      padding: 1em;
    }


    .btnPurchase {
      border: 0;
      border-width: 0;
      cursor: pointer;
      padding: 1em 5em;
      border-radius: 5em;
    }
    .discountAmount {
      display: flex;
      align-items: center;
      justify-items: center;
      gap: 0.5em;
    }
    .discountAmount > p {
      margin: 0;
      font-size: 18px;
    }
    .previoesPrice {
      color: #6f6f6e;
      font-weight: 600;
      font-size: 25px;
      margin-bottom: 5px;
    }
    .campaignText {
      color: #00a163;
      background-color: #e9f7f2;
      display: inline-block;
      padding: 0.25em 0.5em;
      border-radius: 1em;
    }

    .productImg {
      object-fit: cover;
    }
    .starIcon {
      width: 5%;
    }
    .discountIcon {
      display: flex;
      align-items: center;
      justify-items: center;
      background-color: #00a163;
      font-size: 10px;
      border-radius: 50%;
      padding: 5px 7px;
    }
    .discountRate {
      color: #00a163;
      font-size: 20px;
      font-weight: 800;
    }
    .review-content {
      display: flex;
      align-items: center;
      justify-content: start;
      gap: 0.35em;
    }

    .net-Price {
      text-decoration-line: line-through;
    }
    .image-top {
      position: relative;
      cursor: pointer;
    }
    .icon-Heart {
      position: absolute;
      right: 0;
      cursor: pointer;
      background-color: white;
      border-radius: 50%;
      padding: 0.5em;
      display: flex;
      justify-content: center;
      align-items: center;
      border: solid #f0f0f0;
      border-width: 1px 2px 2px 2px;
      font-size: 20px;
    }
    .review-Number {
      margin: 0;
    }
    
    .item-description {
      min-height: 50px;
      margin-top: .5em;
    }
    
    .productName , .item-desc {
    display: inline;
    }

    .loader {
    display: none;
    }

    @media only screen and (max-device-width: 1024px) {
      .slider-Content > .slider-card:nth-child(n+4) {
      display: none;
      }
    }

    @media only screen and (max-device-width: 768px) {
      .slider-Content > .slider-card:nth-child(n+3) {
      display: none;
      }
    }
      
    @media only screen and (max-device-width: 425px) {
      .slider-Content > .slider-card:nth-child(n+2) {
      display: none;
      }
    }
    `;
    const styleElement = document.createElement("style");
    styleElement.classList.add("carousel-style");
    styleElement.textContent = css;
    document.head.appendChild(styleElement);

    const fontAwesomeLink = document.createElement("link");
    fontAwesomeLink.rel = "stylesheet";
    fontAwesomeLink.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css";
    document.head.appendChild(fontAwesomeLink);
  };

  const fetchData = async () => {
    const LOCAL_STORAGE_KEY = "carouselProducts";
    let data;
    const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
    const loader = document.querySelector(".loader");
    const crousel = document.querySelector(".crousel");
    loader.style.display = "block";
    crousel.style.display = "none";
    if (localData) {
      try {
        data = JSON.parse(localData);
        if (!Array.isArray(data)) throw new Error("data is not array");
        console.log("products fetch from local storage");
      } catch (error) {
        console.log("data removed from local storage: " + error);
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      }
    }

    if (!Array.isArray(data)) {
      const url =
        "https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json";
      try {
        const response = await fetch(url, { method: "GET" });
        if (!response.ok) throw new Error("failed to fetch data");
        data = await response.json();
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
        console.log("data fetched from api");
      } catch (error) {
        console.error("error: ", error);
        return;
      }
    }

    const productImg = document.querySelectorAll(".productImg");
    const productName = document.querySelectorAll(".productName");
    const productDesc = document.querySelectorAll(".item-desc");
    const productPrice = document.querySelectorAll(".previoesPrice");
    const originalPrice = document.querySelectorAll(".net-Price");
    const buttons = document.querySelectorAll(".btnPurchase");
    const discount = document.querySelectorAll(".discountAmount");
    const discountRate = document.querySelectorAll(".discountRate");
    const heartIcons = document.querySelectorAll(".icon-Heart > i");

    heartIcons.forEach((icons, index) => {
      icons.dataset.id = data[index].id;
    });

    buttons.forEach((btn, index) => {
      if (!data[index]) return;
      btn.addEventListener("click", () => {
        window.open(data[index].url);
      });
    });

    productImg.forEach((key, index) => {
      if (data[index]) {
        key.src = data[index].img;
        key.addEventListener("click", () => {
          window.open(data[index].url);
        });
      }
    });
    productName.forEach((key, index) => {
      if (data[index]) {
        key.innerHTML = data[index].brand + " - ";
      }
    });
    productDesc.forEach((key, index) => {
      if (data[index]) {
        key.innerHTML = data[index].name;
      }
    });
    productPrice.forEach((key, index) => {
      if (data[index]) {
        key.innerHTML = data[index].price + " TL";
      }
    });
    originalPrice.forEach((key, index) => {
      if (data[index]) {
        key.innerHTML = data[index].original_price + " TL";
      }
    });
    discount.forEach((key, index) => {
      if (!data[index]) return;
      const rate =
        ((data[index].original_price - data[index].price) /
          data[index].original_price) *
        100;
      rate > 0
        ? (discountRate[index].innerHTML = "%" + rate.toFixed(0))
        : (key.style.visibility = "hidden");
    });
    loader.style.display = "none";
    crousel.style.display = "flex";
  };

  const setEvents = () => {
    const slider = document.querySelector(".slider-Content");
    const nextBTN = document.querySelector("#rightArrow");
    const prevBTN = document.querySelector("#leftArrow");

    nextBTN.addEventListener("click", () => {
      slider.append(slider.querySelector(".slider-card:first-child"));
    });

    prevBTN.addEventListener("click", () => {
      slider.prepend(slider.querySelector(".slider-card:last-child"));
    });
    const heartIcons = document.querySelectorAll(".icon-Heart > i");

    let favorites = [];
    try {
      const storedFavs = localStorage.getItem("favorites");
      if (storedFavs) {
        const parsedFavs = JSON.parse(storedFavs);
        if (!Array.isArray(parsedFavs))
          throw new Error("favorites is not an array");
        else favorites = parsedFavs;
      }
    } catch (error) {
      console.log("removed local storages:" + error);
      localStorage.removeItem("favorites");
      favorites = [];
    }

    heartIcons.forEach((icon, index) => {
      if (favorites.includes(icon.dataset.id)) {
        icon.classList.replace("fa-regular", "fa-solid");
      } else {
        icon.classList.replace("fa-solid", "fa-regular");
      }
      icon.addEventListener("click", () => {
        if (favorites.includes(icon.dataset.id)) {
          favorites = favorites.filter((id) => id !== icon.dataset.id);
          icon.classList.replace("fa-solid", "fa-regular");
        } else {
          favorites.push(icon.dataset.id);
          icon.classList.replace("fa-regular", "fa-solid");
        }
        localStorage.setItem("favorites", JSON.stringify(favorites));
      });
    });
  };

  init();
})();
