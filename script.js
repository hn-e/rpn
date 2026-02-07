
const text = document.getElementById("maskText");

document.addEventListener("mousemove", (e) => {
  const moveX = (e.clientX / window.innerWidth - 0.5) * 50;
  const moveY = (e.clientY / window.innerHeight - 0.5) * 10;

  text.style.backgroundPosition = `${50 + moveX}% ${50 + moveY}%`;
});


const btn = document.getElementById("menuBtn");
const overlay = document.getElementById("menuOverlay");
const circle = document.getElementById("menuCircle");
const links = document.getElementById("menuLinks");

let open = false;

btn.onclick = () => {
  open = !open;

  if(open){
    overlay.classList.remove("pointer-events-none");
    circle.style.width = "250vmax";
    circle.style.height = "250vmax";
    setTimeout(()=> links.classList.remove("opacity-0"),300);
  }else{
    circle.style.width = "0";
    circle.style.height = "0";
    links.classList.add("opacity-0");
    setTimeout(()=> overlay.classList.add("pointer-events-none"),400);
  }
};




const counters = document.querySelectorAll(".counter");

const runCounters = () => {
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    let count = 0;
    const step = target / 60;

    const update = () => {
      count += step;
      if(count < target){
        counter.innerText = Math.floor(count).toLocaleString();
        requestAnimationFrame(update);
      }else{
        counter.innerText = target.toLocaleString();
      }
    };
    update();
  });
};

const observer = new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){
    runCounters();
    observer.disconnect();
  }
});

observer.observe(document.getElementById("counters"));




const preview = document.getElementById("cursorPreview");
const img = document.getElementById("cursorImg");

document.querySelectorAll(".counter-card").forEach(card=>{
  card.addEventListener("mouseenter",()=>{
    img.src = card.dataset.img;
    preview.style.opacity = "1";
  });

  card.addEventListener("mousemove",(e)=>{
    preview.style.left = e.clientX - preview.offsetWidth/2 + "px";
    preview.style.top = e.clientY - preview.offsetHeight/2 + "px";
  });

  card.addEventListener("mouseleave",()=>{
    preview.style.opacity = "0";
  });
});







  const qm = document.getElementById('qmark');
  const second = document.getElementById('secondLine');
  const videooverlay = document.getElementById('videooverlay');

  qm.addEventListener('mouseenter', () => {
    second.classList.remove('opacity-0');
    videooverlay.classList.add('bg-black/80');
  });









const sections = document.querySelectorAll('.text-section');
const images = document.querySelectorAll('.fadeimg');

const observer2 = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const idx = entry.target.dataset.img;

      images.forEach(img=>img.classList.add('opacity-0'));
      images[idx].classList.remove('opacity-0');
    }
  });
},{ threshold:0.6 });

sections.forEach(sec=>observer2.observe(sec));





