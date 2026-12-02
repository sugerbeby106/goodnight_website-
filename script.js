
// ===== 1. TẠO NHỮNG NGÔI SAO =====

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.animationDuration = (1 + Math.random() * 3) + "s";

    starsContainer.appendChild(star);
}


// ===== 2. TẠO TUYẾT RƠI =====

const snowContainer = document.getElementById("snow-container");

for (let i = 0; i < 45; i++) {

    const snow = document.createElement("div");

    snow.classList.add("snowflake");
    snow.innerHTML = "❄";

    snow.style.left = Math.random() * 100 + "%";
    snow.style.fontSize = (8 + Math.random() * 12) + "px";

    snow.style.animationDuration = (5 + Math.random() * 10) + "s";
    snow.style.animationDelay = Math.random() * 10 + "s";

    snowContainer.appendChild(snow);
}


// ===== 3. NỘI DUNG LỜI CHÚC =====

// Em hãy thay nội dung bên dưới bằng lời nhắn của mình.

const message = `Hey, I hope you had a wonderful day today.

No matter how your day went,
I hope you know that you deserve
a peaceful night and beautiful dreams.

Remember to rest well.
Tomorrow is another lovely day.

Good night! ♡`;


// ===== 4. HIỆU ỨNG ĐÁNH MÁY =====

const button = document.getElementById("open-button");
const messageCard = document.getElementById("message-card");
const typedMessage = document.getElementById("typed-message");

let hasOpened = false;

button.addEventListener("click", function() {

    if (hasOpened) return;

    hasOpened = true;

    // Hiện thẻ lời nhắn
    messageCard.classList.add("show");

    // Ẩn nút sau khi mở
    button.style.display = "none";

    // Bắt đầu đánh máy
    let index = 0;

    function typeWriter() {

        if (index < message.length) {

            typedMessage.textContent += message.charAt(index);

            index++;

            setTimeout(typeWriter, 45);

        }
    }

    typeWriter();

});
