// ==========================================================
// CLASS: RewardManager - Quản lý màn kết & chọn phần thưởng
// ==========================================================

class RewardManager {
  constructor(state) {
    this.state = state;
  }

  tone(freq, type, duration) {
    const app = window.AppInstance;
    if (app && this.state.soundEnabled) app.playTone(freq, type, duration);
  }

  // Hiển thị thư mật + danh sách quà
  initEndScreen() {
    const endScreen = document.getElementById("screen-end");
    if (!endScreen) return;

    // Nếu đã render rồi thì thôi
    if (endScreen.dataset.rendered === "true") return;
    endScreen.dataset.rendered = "true";

    // Tạo container thư mật
    const letterHTML = SECRET_LETTER.lines
      .map((line, i) => {
        const isLast = i === SECRET_LETTER.lines.length - 1;
        return `<p class="letter-line ${isLast ? 'letter-sign' : ''}">${line}</p>`;
      })
      .join("");

    // Tạo container quà
    const rewardHTML = REWARDS.map(r => `
      <button class="reward-card" data-reward-id="${r.id}">
        <div class="reward-icon">${r.icon}</div>
        <div class="reward-title">${r.title}</div>
        <div class="reward-desc">${r.desc}</div>
      </button>
    `).join("");

    // Chèn vào sau phần chứng nhận
    const certCard = endScreen.querySelector(".cert-card");
    certCard.insertAdjacentHTML("beforeend", `
      <div class="letter-box">
        <h3>${SECRET_LETTER.title}</h3>
        ${letterHTML}
      </div>
      <div class="reward-section">
        <h3>Chọn 1 món quà nhé (chỉ được chọn 1 thôi 🥺)</h3>
        <div class="reward-grid">${rewardHTML}</div>
      </div>
    `);

    // Gắn sự kiện cho các nút quà
    endScreen.querySelectorAll(".reward-card").forEach(btn => {
      btn.onclick = () => this.selectReward(btn.dataset.rewardId, btn);
    });

    // Nút claim cũ (nếu có) - ẩn đi
    const oldClaim = document.getElementById("btn-claim");
    if (oldClaim) oldClaim.style.display = "none";
  }

  selectReward(rewardId, btnEl) {
    const reward = REWARDS.find(r => r.id === rewardId);
    if (!reward) return;

    this.state.chosenReward = reward;
    this.tone(880, "triangle", 0.3);
    if (navigator.vibrate) navigator.vibrate([50, 30, 50]);

    // Đánh dấu nút được chọn
    document.querySelectorAll(".reward-card").forEach(b => b.classList.remove("selected"));
    btnEl.classList.add("selected");

    // Hiện nút xác nhận
    const rewardSection = document.querySelector(".reward-section");
    let confirmBox = rewardSection.querySelector(".confirm-box");
    if (!confirmBox) {
      confirmBox = document.createElement("div");
      confirmBox.className = "confirm-box";
      rewardSection.appendChild(confirmBox);
    }
    confirmBox.innerHTML = `
      <p>Cậu chọn: <b>${reward.icon} ${reward.title}</b></p>
      <button class="btn" id="btn-final-claim">${reward.action}</button>
    `;
    document.getElementById("btn-final-claim").onclick = () => this.claim(reward);
  }

  claim(reward) {
    const name = this.state.playerName;
    const msg =
      `Tui (${name}) đã giải xong web "Trạm Ôn Thi" rồi nè! ` +
      `Tui chọn phần thưởng: ${reward.icon} ${reward.title}. ` +
      `Nhắn tin cho tui để nhận thưởng nha 🥺`;

    // CONTACT_LINK chưa được thay (còn placeholder) -> đừng mở link hỏng,
    // copy sẵn nội dung tin nhắn và báo cho người chơi biết.
    if (!CONTACT_LINK || CONTACT_LINK.includes("your.username")) {
      if (navigator.clipboard) navigator.clipboard.writeText(msg).catch(() => {});
      alert("Người tạo web chưa gắn link nhắn tin 🥺\nNội dung tin nhắn đã được copy, cậu dán gửi cho người tạo web nha:\n\n" + msg);
      return;
    }
    // m.me không đảm bảo nhận tham số text trên mọi thiết bị -> copy dự phòng trước khi mở
    if (navigator.clipboard) navigator.clipboard.writeText(msg).catch(() => {});
    window.open(`${CONTACT_LINK}?text=${encodeURIComponent(msg)}`, "_blank");
  }
}
