document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);

    const category = params.get("category");

    const images = galleries[category] || [];

    const galleryImage = document.getElementById("gallery-image");
    const counter = document.getElementById("gallery-counter");

    const left = document.querySelector(".left");
    const right = document.querySelector(".right");

    let current = 0;

    function showImage(){

        if(images.length===0){

            galleryImage.alt="No images found";

            counter.textContent="No images";

            return;

        }

        galleryImage.style.opacity="0";

        setTimeout(()=>{

            galleryImage.src=images[current];

            counter.textContent=`Image ${current+1} of ${images.length}`;

            galleryImage.style.opacity="1";

        },300);

    }

    right.addEventListener("click",()=>{

        current++;

        if(current>=images.length){

            current=0;

        }

        showImage();

    });

    left.addEventListener("click",()=>{

        current--;

        if(current<0){

            current=images.length-1;

        }

        showImage();

    });

    setInterval(()=>{

        current++;

        if(current>=images.length){

            current=0;

        }

        showImage();

    },6000);

    showImage();

    // =============================
// REQUEST PANEL
// =============================

const panel = document.getElementById("orderPanel");
const openBtn = document.getElementById("select-design");
const closeBtn = document.getElementById("closePanel");

const categoryInput = document.getElementById("selectedCategory");
const imageInput = document.getElementById("selectedImage");

if (panel && openBtn && closeBtn) {

    openBtn.addEventListener("click", () => {

        panel.classList.add("active");

        categoryInput.value = category
            .replace(/-/g, " ")
            .replace(/\b\w/g, c => c.toUpperCase());

        imageInput.value = `Image ${current + 1} of ${images.length}`;

    });

    closeBtn.addEventListener("click", () => {

        panel.classList.remove("active");

    });

}

});

const sendBtn = document.getElementById("sendWhatsapp");

sendBtn.addEventListener("click", () => {

   
    const price = document.getElementById("selectedPrice").value.trim();
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const notes = document.getElementById("notes").value.trim();

    if (!price || !name || !phone) {

        alert("Please complete all required fields.");

        return;

    }

    const message = `Hello Arthur Wooden Furniture,

I am interested in one of your furniture designs.



Price on image:
${price}

Customer Name:
${name}

Phone Number:
${phone}

Special Request:
${notes}`;

    const whatsappNumber = "27671079824"; // Replace if needed

    const url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

});

