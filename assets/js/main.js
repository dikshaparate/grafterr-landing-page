async function loadData() {
  try {
    const data = await getContent();

    document.getElementById("hero-title").textContent = data.hero.title;

    document.getElementById("hero-subtitle").textContent = data.hero.subtitle;

    document.getElementById("hero-description").textContent =
      data.hero.description;

    document.getElementById("hero-btn").textContent = data.hero.button;

    let cards = "";

    data.features.products.forEach((product) => {
      cards += `
            <div class="swiper-slide">

                <div class="card">

                    <p>${product.name}</p>

                    <div class="box ${product.class}"></div>

                </div>

            </div>
            `;
    });

    document.getElementById("product-container").innerHTML = cards;

    new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 35,
      loop: true,

      speed: 1000,

      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },

      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },

      breakpoints: {
        0: {
          slidesPerView: 1,
          spaceBetween: 20,
        },

        768: {
          slidesPerView: 2,
          spaceBetween: 25,
        },

        1400: {
          slidesPerView: 3,
          spaceBetween: 35,
        },
      },
    });
  } catch (error) {
    console.log("Error loading data:", error);
  }
}

loadData();
