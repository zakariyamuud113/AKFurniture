document.addEventListener('DOMContentLoaded', function() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
});

/* FILTER GALLERY & CATALOGUE */

const filterButtons = document.querySelectorAll('.filter-btn');
const filterableItems = document.querySelectorAll('.gallery-item, .product-card');

filterButtons.forEach(button => {

  button.addEventListener('click', () => {

    filterButtons.forEach(btn =>
      btn.classList.remove('active-filter')
    );

    button.classList.add('active-filter');

    const filter = button.getAttribute('data-filter');

    filterableItems.forEach(item => {

      if(filter === 'all'){
        item.style.display = 'block';
      }
      else if(item.classList.contains(filter)){
        item.style.display = 'block';
      }
      else{
        item.style.display = 'none';
      }

    });

  });

});

/* IMAGE MODAL */

const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.getElementById('closeModal');

galleryItems.forEach(item => {

  const image = item.querySelector('img');

  image.addEventListener('click', () => {

    modal.style.display = 'flex';
    modalImg.src = image.src;

  });

});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {

  if(e.target !== modalImg){
    modal.style.display = 'none';
  }

});


/* PRODUCT MODAL */

// const productModal = document.getElementById('productModal');
// const closeProductModal = document.getElementById('closeProductModal');

// const modalProductName = document.getElementById('modalProductName');
// const modalProductImage = document.getElementById('modalProductImage');
// const modalProductDescription = document.getElementById('modalProductDescription');
// const modalProductPrice = document.getElementById('modalProductPrice');

// const viewButtons = document.querySelectorAll('.view-btn');

// viewButtons.forEach(button => {

//   button.addEventListener('click', () => {

//     const name = button.dataset.name;
//     const image = button.dataset.image;
//     const description = button.dataset.description;
//     const price = button.dataset.price;

//     modalProductName.textContent = name;
//     modalProductImage.src = image;
//     modalProductDescription.textContent = description;
//     modalProductPrice.textContent = price;

//     productModal.style.display = 'flex';

//   });

// });

// closeProductModal.addEventListener('click', () => {
//   productModal.style.display = 'none';
// });

// productModal.addEventListener('click', (e) => {

//   if(e.target === productModal){
//     productModal.style.display = 'none';
//   }

// });

/* PREFILL PRODUCT */

const urlParams = new URLSearchParams(window.location.search);

const product = urlParams.get('product');

const productField = document.getElementById('productField');

if(productField && product){

  productField.value = product;

}

/* WHATSAPP FORM */

const whatsappForm = document.getElementById('whatsappForm');

if(whatsappForm){

  whatsappForm.addEventListener('submit', function(e){

    e.preventDefault();

    const name = this.querySelector('input[placeholder="Full Name"]').value;
    const email = this.querySelector('input[placeholder="Email Address"]').value;
    const phone = this.querySelector('input[placeholder="Phone Number"]').value;
    const product = document.getElementById('productField').value;
    const message = this.querySelector('textarea').value;

    const whatsappMessage =
`Hello AK Furniture,

My name is ${name} and i saw your products on your website.

I am interested in:
${product}

Phone Number:
${phone}

Email:
${email}

Project Details:
${message}`;

    const whatsappURL =
`https://wa.me/256759930035?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, '_blank');

  });

}