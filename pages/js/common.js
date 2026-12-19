document.addEventListener("DOMContentLoaded" , ()=>{
    const currentPage = location.pathname.split("/").pop();
    if(!currentPage) currentPage = 'index.html';

    document.querySelectorAll('.nav-link').forEach(link =>{
        const href = link.getAttribute('href');

        const cleanhref = (href || '').replace(/^\.?\//, "");

        if(cleanhref === currentPage){
            link.classList.add('active');
        }
        else{
            link.classList.remove('active');
        }
    });
});


// top button
const scrollTopBtn = document.getElementById('Top');

if(scrollTopBtn){
    const toggleScrollBtn = ()=>{

    if(window.scrollY > 50){
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.pointerEvents = 'auto';
        scrollTopBtn.style.bottom = '20px';
    }
    else{
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.pointerEvents = 'none';
        scrollTopBtn.style.bottom = '0';
    }
    }
    window.addEventListener('scroll' , toggleScrollBtn);
    toggleScrollBtn();

    scrollTopBtn.addEventListener('click' , ()=>{
        window.scrollTo({top: 0 , behavior: 'smooth'})
    })
}

// load of site
    window.addEventListener('load', function () {
      const preloader = document.getElementById('preloader');
        console.log(preloader);
        
      setTimeout(function () {
        preloader.classList.add('hidden');

        setTimeout(function () {
          preloader.remove();
        }, 600);
      }, 1000);
    });