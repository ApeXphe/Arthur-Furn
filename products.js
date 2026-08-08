// ==========================================
// WOODEN FURN PRODUCTS
// ==========================================

const selectedItems = [];

const catalogContainer = document.getElementById("catalog");

// Build every category
catalog.forEach(category => {

    // Create section
    const section = document.createElement("section");
    section.className = "category-section";
    section.id = category.id;

    section.innerHTML = `
        <div class="category-header">
            <h2>${category.category}</h2>
            <p>${category.items.length} Designs Available</p>
        </div>

        <div class="product-grid"></div>
    `;

    const grid = section.querySelector(".product-grid");

    // Create every product
    category.items.forEach(item => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.dataset.category = category.category;
card.dataset.number = item.number;

        card.innerHTML = `

    <div class="number">

        ${item.number}

    </div>

    <img
        src="${item.image}"
        alt="${item.title}"
        loading="lazy"
    >

    <div class="details"></div>

`;

        // Make WHOLE CARD clickable
        

        // Add card to grid
        grid.appendChild(card);
    });

    // Append completed section to container
    catalogContainer.appendChild(section);

});
// ==========================================

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const closeButton = document.querySelector(".close-lightbox");

function openLightbox(image, title){

    console.log("Opening:", image);

    lightboxImage.src = image;
    lightboxImage.alt = title;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}

function closeLightbox(){

    lightbox.classList.remove("active");

    lightboxImage.src="";

    document.body.style.overflow="auto";

}

closeButton.onclick = closeLightbox;

lightbox.onclick = function(e){

    if(e.target===lightbox){

        closeLightbox();

    }

};

document.onkeydown=function(e){

    if(e.key==="Escape"){

        closeLightbox();

    }

};

// Close button
closeButton.addEventListener("click", closeLightbox);

// Click outside image
lightbox.addEventListener("click",(e)=>{

    if(e.target === lightbox){

        closeLightbox();

    }

});

// ESC key closes lightbox
document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        closeLightbox();

    }

});

// ===============================
// WHATSAPP ORDER
// ===============================

const whatsappForm = document.getElementById("whatsappForm");

whatsappForm.addEventListener("submit", function(e){

    e.preventDefault();

    const items =
        document.getElementById("selectedImages").value.trim();

    const name =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const notes =
        document.getElementById("customerNotes").value.trim();

    if(items==="" || name==="" || phone===""){

        alert("Please complete all required fields.");

        return;

    }

    const message =

`Hello Arthur Wooden Furn,

I would like to enquire about the following furniture:

${items}

Customer Details

Name: ${name}

Phone: ${phone}

Additional Notes:
${notes || "None"}

Thank you.`;

    const whatsappNumber = "27671079824"; // <-- CHANGE THIS

    const url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url,"_blank");

});

// ==============================
// CLICK ANY CARD
// ==============================

document.addEventListener("click", function(e){

    const card = e.target.closest(".product-card");

    if(!card) return;

    // Toggle selection
    card.classList.toggle("selected");

    // Get information
    const category = card.dataset.category;
    const number = card.dataset.number;

    const key = `${category} - ${number}`;

    if(card.classList.contains("selected")){

        if(!selectedItems.includes(key)){

            selectedItems.push(key);

        }

    }else{

        const index = selectedItems.indexOf(key);

        if(index > -1){

            selectedItems.splice(index,1);

        }

    }

    document.getElementById("selectedImages").value =
        selectedItems.join(", ");

    // OPEN IMAGE
    const image = card.querySelector("img");

    openLightbox(image.src,image.alt);

});

// ==========================================
// CATEGORY NAVIGATION
// ==========================================

document.querySelectorAll(".categories button").forEach(button => {

    button.addEventListener("click", () => {

        const targetId = button.dataset.target;

        const targetSection = document.getElementById(targetId);

        if (!targetSection) return;

        targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

// ==========================
// MOBILE MENU
// ==========================

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click",()=>{

    menuToggle.classList.toggle("active");
    nav.classList.toggle("active");

});

// Close menu after clicking a link
document.querySelectorAll(".nav a").forEach(link=>{

    link.addEventListener("click",()=>{

        menuToggle.classList.remove("active");
        nav.classList.remove("active");

    });

});