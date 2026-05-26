let carouselArr = [];

class Carousel {
  constructor(image, title, url) {
    this.image = image;
    this.title = title;
    this.url = url;
  }

  static Start(arr) {
    if (arr) {
      if (arr.length > 0) {
        Carousel._sequence = 0;
        Carousel._size = arr.length;
        Carousel._arr = arr;

        Carousel.Show();

        Carousel._interval = setInterval(function () {
          Carousel.Next();
        }, 2000);
      }
    } else {
      throw "Method Start need a Array Variable.";
    }
  }

  static Show() {
    let item = Carousel._arr[Carousel._sequence];

    let carouselDiv = document.getElementById("carousel");

    carouselDiv.style.backgroundImage = `url('${item.image}')`;
    carouselDiv.style.backgroundSize = "contain";
    carouselDiv.style.backgroundPosition = "center center";
    carouselDiv.style.backgroundRepeat = "no-repeat";

    let titleDiv = document.getElementById("carousel-title");

    titleDiv.innerHTML = `
            <a href="${item.url}">
                ${item.title}
            </a>
        `;
  }

  static Next() {
    Carousel._sequence++;

    if (Carousel._sequence >= Carousel._size) {
      Carousel._sequence = 0;
    }

    Carousel.Show();
  }

  static Previous() {
    Carousel._sequence--;

    if (Carousel._sequence < 0) {
      Carousel._sequence = Carousel._size - 1;
    }

    Carousel.Show();
  }
}
