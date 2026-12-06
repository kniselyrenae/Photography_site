/* Kniselys.photos — portfolio template
   Gallery data: one entry per photo. To add a photo, drop the file in
   assets/images/ and add one line here (newest first).
   Fields: src (local file), title (short title you write yourself),
   cat (one of the five categories), ig (link to the Instagram post),
   date (month + year the photo was posted). */

const PHOTOS = [
  {
    src: "assets/images/photo-01.jpg",
    title: "Jeep in the sun",
    cat: "Cars & Adventure",
    ig: "https://www.instagram.com/p/DToi0fuAClj/",
    date: "January 2026",
  },
  {
    src: "assets/images/photo-02.jpg",
    title: "Sunset on the porch",
    cat: "Family & Kids",
    ig: "https://www.instagram.com/p/DNdZXyUgZm8/",
    date: "August 2025",
  },
  {
    src: "assets/images/photo-03.jpg",
    title: "Sliding together",
    cat: "Family & Kids",
    ig: "https://www.instagram.com/p/DNHSzhjA3XB/",
    date: "August 2025",
  },
  {
    src: "assets/images/photo-04.jpg",
    title: "Waterfall at Gambrill State Park",
    cat: "Nature & Scenic",
    ig: "https://www.instagram.com/p/DKpjkqbAk8M/",
    date: "June 2025",
  },
  {
    src: "assets/images/photo-05.jpg",
    title: "Iguana on the rocks, St. Thomas",
    cat: "Travel & Places",
    ig: "https://www.instagram.com/p/DE7_31MvkE6/",
    date: "January 2025",
  },
  {
    src: "assets/images/photo-06.jpg",
    title: "River and railroad bridge",
    cat: "Nature & Scenic",
    ig: "https://www.instagram.com/p/DCU6oZwyH-9/",
    date: "November 2024",
  },
  {
    src: "assets/images/photo-07.jpg",
    title: "Little explorer on the rocks",
    cat: "Family & Kids",
    ig: "https://www.instagram.com/p/DBEi6-vpUp9/",
    date: "October 2024",
  },
  {
    src: "assets/images/photo-08.jpg",
    title: "Standing tall in the field",
    cat: "Family & Kids",
    ig: "https://www.instagram.com/p/DBEi3N7Jeyq/",
    date: "October 2024",
  },
  {
    src: "assets/images/photo-09.jpg",
    title: "Big world, little man",
    cat: "Family & Kids",
    ig: "https://www.instagram.com/p/DBEizdxJEq9/",
    date: "October 2024",
  },
  {
    src: "assets/images/photo-10.jpg",
    title: "Harpers Ferry tunnel",
    cat: "Travel & Places",
    ig: "https://www.instagram.com/p/DA3qN17p5Tg/",
    date: "October 2024",
  },
  {
    src: "assets/images/photo-11.jpg",
    title: "Little driver, big adventure",
    cat: "Cars & Adventure",
    ig: "https://www.instagram.com/p/DA1Y0RDyAuR/",
    date: "October 2024",
  },
  {
    src: "assets/images/photo-12.jpg",
    title: "Frenchie close-up",
    cat: "Pets",
    ig: "https://www.instagram.com/p/DAwyDSSgWND/",
    date: "October 2024",
  },
  {
    src: "assets/images/photo-13.jpg",
    title: "Historic Harpers Ferry",
    cat: "Travel & Places",
    ig: "https://www.instagram.com/p/DArnRNlAvVx/",
    date: "October 2024",
  },
  {
    src: "assets/images/photo-14.jpg",
    title: "Rocky peaks",
    cat: "Nature & Scenic",
    ig: "https://www.instagram.com/p/DAo9HpjA0qO/",
    date: "October 2024",
  },
  {
    src: "assets/images/photo-15.jpg",
    title: "River valley",
    cat: "Nature & Scenic",
    ig: "https://www.instagram.com/p/DAjTIH1y90u/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-16.jpg",
    title: "Vintage truck at the pumpkin patch",
    cat: "Cars & Adventure",
    ig: "https://www.instagram.com/p/DAhOv_jg_ts/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-17.jpg",
    title: "Pumpkin patch pickup",
    cat: "Family & Kids",
    ig: "https://www.instagram.com/p/DAhOsvOgZWJ/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-18.jpg",
    title: "Yellow blooms",
    cat: "Nature & Scenic",
    ig: "https://www.instagram.com/p/DAeyV52gLWp/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-19.jpg",
    title: "Through the tunnel",
    cat: "Travel & Places",
    ig: "https://www.instagram.com/p/DAeyS56gw7P/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-20.jpg",
    title: "Trestle in the park",
    cat: "Nature & Scenic",
    ig: "https://www.instagram.com/p/DATjVdrgauu/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-21.jpg",
    title: "Sniffing the flowers",
    cat: "Pets",
    ig: "https://www.instagram.com/p/DARTb2AS7BB/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-22.jpg",
    title: "Exploring the garden",
    cat: "Family & Kids",
    ig: "https://www.instagram.com/p/DAGyH0mpww8/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-23.jpg",
    title: "Sunflower in bloom",
    cat: "Nature & Scenic",
    ig: "https://www.instagram.com/p/C__HeH5vmia/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-24.jpg",
    title: "Running into the trees",
    cat: "Family & Kids",
    ig: "https://www.instagram.com/p/C_-06rUgn0W/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-25.jpg",
    title: "Overlooking the valley",
    cat: "Family & Kids",
    ig: "https://www.instagram.com/p/C_t2q7-AmNd/",
    date: "September 2024",
  },
  {
    src: "assets/images/photo-26.jpg",
    title: "Blue wildflower",
    cat: "Nature & Scenic",
    ig: "https://www.instagram.com/p/C_t2owLAS17/",
    date: "September 2024",
  },
];

const CATEGORIES = [
  "All",
  "Family & Kids",
  "Nature & Scenic",
  "Cars & Adventure",
  "Pets",
  "Travel & Places",
];

const galleryEl = document.getElementById("gallery");
const filtersEl = document.getElementById("filters");
let activeFilter = "All";
let visiblePhotos = PHOTOS.slice();

/* ---------- Gallery rendering ---------- */
function renderFilters() {
  filtersEl.innerHTML = "";
  CATEGORIES.forEach(function (cat) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn" + (cat === activeFilter ? " active" : "");
    btn.textContent = cat;
    btn.setAttribute("aria-pressed", cat === activeFilter ? "true" : "false");
    btn.addEventListener("click", function () {
      activeFilter = cat;
      renderFilters();
      renderGallery();
    });
    filtersEl.appendChild(btn);
  });
}

function renderGallery() {
  visiblePhotos =
    activeFilter === "All"
      ? PHOTOS.slice()
      : PHOTOS.filter(function (p) {
          return p.cat === activeFilter;
        });
  galleryEl.innerHTML = "";
  visiblePhotos.forEach(function (photo, i) {
    const figure = document.createElement("figure");
    figure.className = "gallery-item";
    figure.innerHTML =
      '<img src="' +
      photo.src +
      '" alt="' +
      photo.title +
      '" loading="lazy">' +
      '<figcaption><span class="photo-title">' +
      photo.title +
      "</span>" +
      '<span class="photo-cat">' +
      photo.cat +
      "</span></figcaption>";
    figure.addEventListener("click", function () {
      openLightbox(i);
    });
    galleryEl.appendChild(figure);
  });
  document.getElementById("gallery-count").textContent =
    visiblePhotos.length + (visiblePhotos.length === 1 ? " photo" : " photos");
}

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbTitle = document.getElementById("lightbox-title");
const lbMeta = document.getElementById("lightbox-meta");
const lbLink = document.getElementById("lightbox-ig");
let lbIndex = 0;

function showLightboxPhoto() {
  const photo = visiblePhotos[lbIndex];
  lbImg.src = photo.src;
  lbImg.alt = photo.title;
  lbTitle.textContent = photo.title;
  lbMeta.textContent = photo.cat + "  ·  " + photo.date;
  lbLink.href = photo.ig;
}

function openLightbox(i) {
  lbIndex = i;
  showLightboxPhoto();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function stepLightbox(dir) {
  lbIndex = (lbIndex + dir + visiblePhotos.length) % visiblePhotos.length;
  showLightboxPhoto();
}

document
  .getElementById("lightbox-close")
  .addEventListener("click", closeLightbox);
document
  .getElementById("lightbox-prev")
  .addEventListener("click", function (e) {
    e.stopPropagation();
    stepLightbox(-1);
  });
document
  .getElementById("lightbox-next")
  .addEventListener("click", function (e) {
    e.stopPropagation();
    stepLightbox(1);
  });
lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", function (e) {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

/* ---------- Booking form (opens the visitor's email app) ---------- */
document
  .getElementById("booking-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("bk-name").value.trim();
    const email = document.getElementById("bk-email").value.trim();
    const type = document.getElementById("bk-type").value;
    const date = document.getElementById("bk-date").value;
    const message = document.getElementById("bk-message").value.trim();

    const subject = "Photoshoot booking request — " + type;
    const body =
      "Hi Renae,\n\n" +
      "I'd like to book a photoshoot.\n\n" +
      "Name: " +
      name +
      "\n" +
      "Email: " +
      email +
      "\n" +
      "Shoot type: " +
      type +
      "\n" +
      "Preferred date: " +
      (date || "Flexible") +
      "\n\n" +
      message +
      "\n\nThanks!";
    window.location.href =
      "mailto:renaeknisely@yahoo.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    document.getElementById("booking-note").hidden = false;
  });

  document.getElementById("booking-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("bk-name").value.trim();
  const email = document.getElementById("bk-email").value.trim();
  const type = document.getElementById("bk-type").value;
  const date = document.getElementById("bk-date").value;
  const message = document.getElementById("bk-message").value.trim();
  const note = document.getElementById("booking-note");
  const btn = e.target.querySelector('button[type="submit"]');

  btn.disabled = true;
  btn.textContent = "Sending…";

  emailjs.send("service_npr5tb6", "YOUR_BOOKING_TEMPLATE_ID", {
    from_name: name,
    name: name,
    from_email: email,
    email: email,
    reply_to: email,
    shoot_type: type,
    preferred_date: date || "Flexible",
    message: message
  }).then(function () {
    note.textContent = "Thanks! Your booking request is on its way — I'll get back to you soon.";
    note.hidden = false;
    e.target.reset();
    btn.disabled = false;
    btn.textContent = "Send booking request";
  }, function () {
    note.textContent = "Hmm, that didn't send. Please email renaeknisely@yahoo.com directly or DM @kniselys.photos.";
    note.hidden = false;
    btn.disabled = false;
    btn.textContent = "Send booking request";
  });
})

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

renderFilters();
renderGallery();
