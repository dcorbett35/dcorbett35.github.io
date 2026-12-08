var images = [
    "Images/soprano.avif",
    "Images/morty.avif",
    "Images/blt.avif"
];

var names = [
    "The Soprano",
    "The Morty",
    "The BLT"
];

var index = 0;

function nextImage() {

    index++;

    if (index >= images.length) {
        index = 0;
    }

    var photo = document.getElementById("sandwichImage");

    photo.src = images[index];
    photo.alt = names[index];

    document.getElementById("sandwichName").textContent = names[index];
}