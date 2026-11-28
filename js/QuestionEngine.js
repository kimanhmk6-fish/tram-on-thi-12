// ==========================================================
// CLASS: QuestionEngine - Xử lý hiển thị & kiểm tra câu hỏi
// LƯU Ý: instance của App được truy cập qua window.AppInstance
// (bản gốc dùng `App.playTone` — App là tên class, không phải
// instance, nên gọi sẽ lỗi TypeError ngay ở câu đúng đầu tiên).
// ==========================================================

class QuestionEngine {
  constructor(state, onCorrect, onWrong, onClose) {
    this.state = state;
    this.onCorrect = onCorrect;
    this.onWrong = onWrong;
    this.onClose = onClose;
    this.modal = document.getElementById("q-modal");
    this.badge = document.getElementById("q-subject");
    this.qText = document.getElementById("q-text");
    this.optBox = document.getElementById("q-options");
    this.fb = document.getElementById("q-feedback");
    this.nextBtn = document.getElementById("q-next-btn");
    this.answered = false; // câu hiện tại đã trả lời đúng chưa

    // Gắn sự kiện nút "Tiếp tục"
    this.nextBtn.onclick = () => this.close();
  }

  tone(freq, type, duration) {
    const app = window.AppInstance;
    if (app && this.state.soundEnabled) app.playTone(freq, type, duration);
  }

  open(qId) {
    const q = QUESTIONS[qId];
    if (!q) return;
    // Câu đã hoàn thành rồi thì không mở lại (tránh farm điểm / hiện lại mảnh giấy)
    if (this.state.isCompleted(qId)) return;

    this.state.currentQ = q;
    this.state.wrongTries = 0;
    this.answered = false;

    this.badge.textContent = q.subject;
    this.badge.style.background = q.badge;
    this.qText.textContent = q.text;
    this.optBox.innerHTML = "";

    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.onclick = () => this.check(i, btn);
      this.optBox.appendChild(btn);
    });

    this.fb.className = "feedback-box";
    this.fb.innerHTML = "";
    this.nextBtn.style.display = "none";
    this.modal.classList.add("open");
  }

  check(index, btnEl) {
    const q = this.state.currentQ;
    if (!q || this.answered) return;

    if (index === q.correct) {
      // ĐÚNG
      this.answered = true;
      this.tone(659.25, "triangle", 0.25);
      if (navigator.vibrate) navigator.vibrate(50);

      btnEl.classList.add("correct-pick");
      this.fb.className = "feedback-box correct";
      this.fb.innerHTML = `<b>${q.correctMsg}</b>`;

      // Ghi nhận + lấy mảnh giấy bí ẩn (nếu có)
      const secret = this.state.recordCorrect(q.id);
      if (secret) {
        setTimeout(() => {
          // Chỉ chèn nếu modal vẫn đang mở đúng câu này
          if (this.modal.classList.contains("open") && this.state.currentQ === q) {
            this.fb.innerHTML += `<div class="secret-note">${secret}</div>`;
          }
        }, 600);
      }

      // Disable tất cả nút
      this.optBox.querySelectorAll(".option-btn").forEach(b => b.classList.add("disabled"));
      this.nextBtn.style.display = "block";
      if (this.onCorrect) this.onCorrect(q);
    } else {
      // SAI
      this.state.wrongTries++;
      this.tone(220, "sawtooth", 0.18);
      if (navigator.vibrate) navigator.vibrate([40, 30, 40]);

      btnEl.classList.add("disabled", "wrong-pick");
      this.fb.className = "feedback-box wrong";
      this.fb.innerHTML = `<b>Chưa đúng rồi!</b><br>${q.wrongHint}`;

      // Trợ giúp 50:50 sau 2 lần sai: khóa hết đáp án sai, chỉ chừa đáp án đúng
      if (this.state.wrongTries >= 2) {
        this.optBox.querySelectorAll(".option-btn").forEach((b, idx) => {
          if (idx !== q.correct) b.classList.add("disabled");
        });
      }
      if (this.onWrong) this.onWrong(q);
    }
  }

  close() {
    this.modal.classList.remove("open");
    if (this.onClose) this.onClose(this.state.currentQ);
  }
}
