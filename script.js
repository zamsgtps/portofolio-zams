// Progress bar
const progressBars = document.querySelectorAll('.progress-fill');
const animateBars = () => {
  progressBars.forEach(bar => {
    const target = parseInt(bar.dataset.percent);
    let width = 0;
    const interval = setInterval(() => {
      if (width >= target) {
        clearInterval(interval);
      } else {
        width++;
        bar.style.width = width + "%";
        bar.textContent = width + "%";
      }
    }, 20);
  });
};
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      animateBars();
      observer.disconnect();
    }
  });
}, { threshold: 0.5 });
observer.observe(document.querySelector('.projects'));

// Popup
function showPopup(type, title, message) {
  const popup = document.getElementById("popup");
  const content = popup.querySelector(".popup-content");
  content.className = "popup-content " + type; // success / error
  content.querySelector("h3").innerText = title;
  content.querySelector("p").innerText = message;
  popup.style.display = "flex";
}
function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// Form -> Telegram
const BOT_TOKEN = "8342237375:AAFHoTcfiqOPeIqEXhgLzuJeJ27ZqfrxwEs";
const CHAT_ID = "6336062767";
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const telegramId = document.getElementById("telegram").value;
  const message = document.getElementById("message").value;

  const text = `📩 Pesan Baru dari Website:\n\n👤 Nama: ${name}\n🆔 Telegram: ${telegramId}\n💬 Pesan: ${message}`;

  fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({chat_id:CHAT_ID,text:text,parse_mode:"Markdown"})
  }).then(res=>{
    if(res.ok){
      showPopup("success", "✅ Pesan Terkirim", "Pesan berhasil dikirim.");
      document.getElementById("contactForm").reset();
    } else {
      showPopup("error", "❌ Gagal", "Pesan gagal dikirim. Coba lagi.");
    }
  }).catch(()=>{
    showPopup("error", "❌ Error", "Terjadi kesalahan jaringan.");
  });
});
