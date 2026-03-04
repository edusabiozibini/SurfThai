$(document).ready(function() {
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    });

    const sections = $('section');
    const navItems = $('.nav-item');

    $(window).on('scroll', function () {
        const header = $('header');
        const scrollPosition = $(window).scrollTop() - header.outerHeight();
        
         let activeSectionIndex = 0;

        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none')
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0 ,0.1)');
        }

        sections.each(function(i) {
            const section = $(this)
            const sectionTop = section.offset().top - 96;
            const sectionBottom = sectionTop+ section.outerHeight();

            if(scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false;
            }
        })
        
        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');
    });

    ScrollReveal().reveal('#cta' , {
        origin: 'left', 
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.project' , {
        origin: 'left', 
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('#testimonial_chef' , {
        origin: 'left', 
        duration: 1000,
        distance: '2%'
    });

    ScrollReveal().reveal('.feedback' , {
        origin: 'right', 
        duration: 2000,
        distance: '2%'
    })
});


document.querySelectorAll(".mini-carousel").forEach(carousel => {
  const track = carousel.querySelector(".mini-track");
  const prevBtn = carousel.querySelector(".mini-arrow.prev");
  const nextBtn = carousel.querySelector(".mini-arrow.next");
  const images = track.querySelectorAll("img");

  let index = 0;

  function updateCarousel() {
    const width = carousel.offsetWidth;
    track.style.transform = `translateX(-${index * width}px)`;
  }

  nextBtn.addEventListener("click", () => {
    index++;
    if (index >= images.length) index = 0;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    index--;
    if (index < 0) index = images.length - 1;
    updateCarousel();
  });

  window.addEventListener("resize", updateCarousel);
  updateCarousel();
});

// ===== CARRINHO =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// pegar todos os botões de comprar
document.querySelectorAll(".project").forEach(project => {
    const button = project.querySelector(".btn-default");
    const title = project.querySelector(".project-title").innerText;
    const priceText = project.querySelector(".project-price h4").innerText;

    // converter "R$280,00" para número
    const price = parseFloat(
        priceText.replace("R$", "")
                 .replace(",", ".")
    );

    button.addEventListener("click", () => {
        cart.push({
            name: title,
            price: price
        });

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Produto adicionado ao carrinho 🛒🔥");
    });
});
