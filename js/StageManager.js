// ==========================================================
// CLASS: StageManager - Quản lý chuyển chặng & logic từng chặng
// Mã khóa 4 số lấy từ field digit/digitSlot của từng câu hỏi
// trong questions.js (Toán→ô 1, Lý→ô 2, Hóa→ô 3, Anh→ô 4),
// không hard-code rải rác như bản gốc.
// ==========================================================

class StageManager {
  constructor(state, questionEngine) {
    this.state = state;
    this.qEngine = questionEngine;
    this.currentStage = 0;
    this.clawBusy = false;
  }

  tone(freq, type, duration) {
    const app = window.AppInstance;
    if (app && this.state.soundEnabled) app.playTone(freq, type, duration);
  }

  showScreen(id, label) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    document.getElementById("stage-label").textContent = label;
    const num = parseInt(id.replace("screen-", ""), 10);
    this.currentStage = Number.isNaN(num) ? (id === "screen-end" ? 4 : 0) : num;
    this.state.currentStage = this.currentStage;
  }

  // ---------- CHẶNG 1 ----------
  initStage1() {
    const container = document.getElementById("daisy-container");
    // Xóa cánh hoa cũ nếu có
    container.querySelectorAll(".petal").forEach(p => p.remove());

    const petalsData = [
      { qId: "math_01", posClass: "petal-left", icon: "📐" },
      { qId: "lit_01", posClass: "petal-right", icon: "📖" }
    ];

    petalsData.forEach((p) => {
      const el = document.createElement("div");
      el.className = "petal " + p.posClass;
      el.id = "petal-" + p.qId;
      el.textContent = p.icon;
      el.onclick = () => {
        if (this.state.isCompleted(p.qId)) return; // cánh đã bứt rồi
        this.tone(440);
        this.qEngine.open(p.qId);
      };
      container.appendChild(el);
    });
  }

  // ---------- CHẶNG 2 ----------
  moveClaw(dir) {
    if (this.clawBusy) return;
    this.tone(330, "sine", 0.08);
    this.state.clawPos = Math.max(28, Math.min(72, this.state.clawPos + dir * 22));
    document.getElementById("claw").style.left = this.state.clawPos + "%";
  }

  dropClaw() {
    if (this.clawBusy) return;
    this.clawBusy = true;
    const rope = document.getElementById("claw-rope");
    rope.style.height = "125px";
    this.tone(293.66, "triangle", 0.25);

    setTimeout(() => {
      rope.style.height = "24px";
      this.clawBusy = false;
      if (this.state.clawPos <= 40 && !this.state.caughtCapsules.includes("phy_01")) {
        this.qEngine.open("phy_01");
      } else if (this.state.clawPos >= 60 && !this.state.caughtCapsules.includes("chem_01")) {
        this.qEngine.open("chem_01");
      } else if (this.state.clawPos <= 40 || this.state.clawPos >= 60) {
        alert("Quả cầu ở vị trí này cậu gắp rồi! Gắp nốt quả còn lại nha~");
      } else {
        if (navigator.vibrate) navigator.vibrate([30, 30]);
        alert("Càng gắp hụt rồi! Bấm ⬅️ hoặc ➡️ để căn thẳng vào quả cầu Lý/Hóa nha~");
      }
    }, 480);
  }

  // Ghi chữ số của 1 câu vào đúng ô khóa của nó
  applyDigit(q) {
    if (q.digitSlot === null || q.digitSlot === undefined || !q.digit) return;
    this.state.digits[q.digitSlot] = q.digit;
    const box = document.getElementById("d-" + q.digitSlot);
    if (box) {
      box.textContent = q.digit;
      box.classList.remove("locked");
    }
  }

  // ---------- XỬ LÝ SAU KHI ĐÓNG MODAL ----------
  handleAfterQuestion(q) {
    if (!q) return;
    const id = q.id;
    // Chỉ xử lý khi câu này vừa được trả lời đúng
    if (!this.state.isCompleted(id)) return;

    // Chặng 1
    if (id === "math_01" || id === "lit_01") {
      const petal = document.getElementById("petal-" + id);
      if (petal) petal.classList.add("picked");
      if (!this.state.pickedPetals.includes(id)) this.state.pickedPetals.push(id);
      this.applyDigit(q);

      const rem = 2 - this.state.pickedPetals.length;
      document.getElementById("daisy-status").textContent = rem > 0
        ? `Còn ${rem} cánh hoa đang chờ cậu bứt...`
        : "Cánh cuối cùng rơi vào ô: Thích cậu hơn điểm 10! 💖";

      if (this.state.pickedPetals.length === 2) {
        setTimeout(() => this.showScreen("screen-2", "🧸 Chặng 2/3: Gắp Thú"), 700);
      }
    }
    // Chặng 2
    else if (id === "phy_01" || id === "chem_01") {
      if (!this.state.caughtCapsules.includes(id)) this.state.caughtCapsules.push(id);
      document.getElementById(id === "phy_01" ? "cap-0" : "cap-1").classList.add("caught");
      this.applyDigit(q);

      if (this.state.caughtCapsules.length === 2) {
        setTimeout(() => this.showScreen("screen-3", "🔐 Chặng 3/3: Khóa Tim"), 500);
      }
    }
    // Chặng 3
    else if (id === "eng_01") {
      this.applyDigit(q);
      this.tone(783.99, "triangle", 0.35);
      setTimeout(() => {
        document.getElementById("cert-name").textContent = this.state.playerName;
        this.showScreen("screen-end", "🎓 Hoàn Thành");
        // Kích hoạt màn kết thúc
        const app = window.AppInstance;
        if (app && app.rewardManager) app.rewardManager.initEndScreen();
      }, 650);
    }
  }
}
