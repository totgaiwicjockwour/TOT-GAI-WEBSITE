
const photos = [
  "student-photo.jpg",
  "student-photo-2.jpg"
];

let currentPhoto = 0;

const studentPhoto = document.getElementById("studentPhoto");
const photoCount = document.getElementById("photoCount");
const previousButton = document.getElementById("previousPhoto");
const nextButton = document.getElementById("nextPhoto");
const portraitFrame = document.querySelector(".portrait-frame");

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  studentPhoto.src = photos[currentPhoto];
  photoCount.textContent =
    String(currentPhoto + 1).padStart(2, "0") +
    " / " + String(photos.length).padStart(2, "0");
}

previousButton.addEventListener("click", function () {
  showPhoto(currentPhoto - 1);
});

nextButton.addEventListener("click", function () {
  showPhoto(currentPhoto + 1);
});

portraitFrame.addEventListener("click", function () {
  showPhoto(currentPhoto + 1);
});

// Keep the page from opening an empty "#" link before you add its URL.
document.querySelectorAll(".project-link").forEach(function (link) {
  link.addEventListener("click", function (event) {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Add your published website URL to this link in index.html first.");
    }
  });
});
