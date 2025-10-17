(() => {
  const self = {};

  self.isProductPage = function () {
    return document.querySelector(".product-detail") !== null;
  };

  self.init = function () {
    if (!self.isProductPage()) {
      console.log("Not a product page. Carousel not initialized.");
      return;
    }

    self.buildHTML();
    self.buildCSS();
    self.fetchData();
    self.setEvents();
  };

  self.buildHTML = function () {
    const html = `
              <div class="crousel">
                  <div class="crousel-text"><h2>You Might Also Like</h2></div>
                  <div class="Slide">
                      <div class="left-arrow-icon1">
                          <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd">
                              <path d="M2.117 12l7.527 6.235-.644.765-9-7.521 9-7.479.645.764-7.529 6.236h21.884v1h-21.883z"/>
                          </svg>
                      </div>
                      <div class="slider">
                          ${Array(10)
                            .fill()
                            .map(
                              () => `
                              <div class="card">
                                  <div>
                                    <div class="bg-img">
                                        <img src="https://img-lcwaikiki.mncdn.com/mnresize/1024/-/pim/productimages/20221/5593210/v1/l_20221-s26331z8-cvl_a.jpg" alt="image" class="image-src" />
                                        <div class="fav-icon">
                                            <button type="button" class="favorite-button">
                                                <i class="fas fa-heart favorite__icon favorite--enable"></i>
                                                <i class="far fa-heart favorite__icon favorite--not"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <p class="product-desc">Bisiklet Yaka Düz Kısa Kollu Kadın Elbise</p>
                                    </div>
                                  </div>
                                  <div>
                                      <p class="product-price">125.99 TRY</p>
                                  </div>
                              </div>
                          `
                            )
                            .join("")}
                      </div>
                      <div class="right-arrow-icon1">
                          <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd">
                              <path d="M21.883 12l-7.527 6.235.644.765 9-7.521-9-7.479-.645.764 7.529 6.236h-21.884v1h21.883z"/>
                          </svg>
                      </div>
                  </div>
              </div>
          `;
    const productDetailElement = document.querySelector(".product-detail");
    if (productDetailElement) {
      productDetailElement.insertAdjacentHTML("beforeend", html);
    } else {
      console.error(
        "Could not find .product-detail element to append carousel"
      );
    }
  };

  self.buildCSS = function () {
    const css = `
              .crousel {
                  width: 100%;
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  max-width: 1200px;
                  margin: 20px auto;
                  font-family: Arial, sans-serif;
                  box-sizing: border-box;
              }
              .crousel-text {
                  width: 100%;
                  color: grey;
              }
              .slider {
                  width: 100%;
                  display: flex;
                  justify-content: space-between;
                  overflow: hidden; 
              }
              .slider .card:nth-child(n + 7) {
                  display: none;
              }
              .card {
                  width: 15%;
                  display: flex;
                  flex-direction: column;
                  justify-content: space-between;
              }
              .bg-img > img {
                  width: 100%;
                  object-fit: cover;
                  cursor: pointer;
              }
              .bg-img {
                  position: relative;
                  width: 100%;
              }
              .fav-icon {
                  position: absolute;
                  background-color: white;
                  border-radius: 5px;
                  border: 1px solid grey;
                  width: 25px;
                  height: 25px;
                  top: 5%;
                  right: 7.5%;
                  display: flex;
                  justify-content: center;
                  align-items: center;
              }
              .product-desc {
                  color: grey;
                  cursor: pointer;
                  margin: 5px 0;
                  font-size: 14px;
              }
              .product-price {
                  color: mediumblue;
                  cursor: pointer;
                  font-weight: bold;
                  margin: 5px 0;
              }
              .favorite-button {
                  cursor: pointer;
                  border: 0;
                  color: grey;
                  background: transparent;
                  position: relative;
                  width: 100%;
                  height: 100%;
                  padding: 0;
              }
              .favorite-button .favorite__icon {
                  width: 100%;
                  opacity: 0;
                  transition: opacity 0.3s, transform 0.3s;
                  transform: scale(0.6);
                  position: absolute;
                  top: 25%;
                  left: 0%;
              }
              .favorite-button.is-favorite .favorite--enable {
                  opacity: 1;
                  color: blue;
                  transform: scale(1);
              }
              .favorite-button:not(.is-favorite) .favorite--not {
                  opacity: 1;
                  transform: scale(1);
              }
              .Slide {
                  display: flex;
                  align-items: center;
                  gap: 1em;
                  width: 100%;
              }
              .left-arrow-icon1 {
                  cursor: pointer;
              }
              .right-arrow-icon1 {
                  cursor: pointer;
                  
              }
            
              @media only screen and (max-device-width: 720px) {
                .fav-icon {
                    position: absolute;
                    background-color: white;
                    border-radius: 1px;
                    border: 1px solid grey;
                    width: 10px;
                    height: 10px;
                    top: 5%;
                    right: 7.5%;
                }
                .favorite-button .favorite__icon {
                    width: 50%;
                    opacity: 0;
                    transition: opacity 0.3s, transform 0.3s;
                    transform: scale(0.6);
                    position: absolute;
                    top: -25%;
                    left: 25%;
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
      "https://use.fontawesome.com/releases/v5.15.4/css/all.css";
    document.head.appendChild(fontAwesomeLink);
  };

  self.fetchData = async function () {
    const url =
      "https://gist.githubusercontent.com/sevindi/5765c5812bbc8238a38b3cf52f233651/raw/56261d81af8561bf0a7cf692fe572f9e1e91f372/products.json";
    try {
      const response = await fetch(url, { method: "GET" });
      const res = await response.json();

      const productDesc = document.querySelectorAll(".product-desc");
      const productPrice = document.querySelectorAll(".product-price");
      const productImg = document.querySelectorAll(".image-src");

      productDesc.forEach((desc, index) => {
        if (res[index]) {
          desc.innerHTML = res[index].name;
          desc.addEventListener("click", () => {
            window.open(res[index].url);
          });
        }
      });

      productPrice.forEach((price, index) => {
        if (res[index]) {
          price.innerHTML = res[index].price + " TRY";
          price.addEventListener("click", () => {
            window.open(res[index].url);
          });
        }
      });

      productImg.forEach((image, index) => {
        if (res[index]) {
          image.src = res[index].img;
          image.addEventListener("click", () => {
            window.open(res[index].url);
          });
        }
      });
    } catch (error) {
      console.log(error);
    }
  };

  self.setEvents = function () {
    const favoriteButtons = document.querySelectorAll(".favorite-button");
    favoriteButtons.forEach((button, index) => {
      button.addEventListener("click", () => {
        if (!button.classList.contains("is-favorite")) {
          localStorage.setItem(index + "favorite", "is-favorite");
          localStorage.setItem(index, index);
          button.classList.add("is-favorite");
        } else {
          button.classList.remove("is-favorite");
          localStorage.removeItem(index + "favorite");
          localStorage.removeItem(index, index);
        }
      });
    });
    favoriteButtons.forEach((each, index) => {
      if (
        localStorage.getItem(index) &&
        localStorage.getItem(index + "favorite")
      ) {
        each.classList.add("is-favorite");
      } else {
        each.classList.remove("is-favorite");
      }
    });

    const slider = document.querySelector(".slider");
    const nextBTN = document.querySelector(".right-arrow-icon1");
    const prevBTN = document.querySelector(".left-arrow-icon1");

    nextBTN.addEventListener("click", () => {
      slider.append(slider.querySelector(".card:first-child"));
    });

    prevBTN.addEventListener("click", () => {
      slider.prepend(slider.querySelector(".card:last-child"));
    });
  };

  self.init();
})();
