// ==========================================================
// APP - Khởi tạo các class và gắn sự kiện
// Instance được lưu ở window.AppInstance để QuestionEngine /
// StageManager / RewardManager gọi playTone đúng cách.
// ==========================================================

class App {
  constructor() {
    // Khởi tạo state
    this.state = new GameState();

    // Khởi tạo question engine
    this.questionEngine = new QuestionEngine(
      this.state,
      (q) => this.onCorrect(q),
      (q) => this.onWrong(q),
      (q) => this.onQuestionClose(q)
    );

    // Khởi tạo stage manager
    this.stageManager = new StageManager(this.state, this.questionEngine);

    // Khởi tạo reward manager
    this.rewardManager = new RewardManager(this.state);

    // AudioContext dùng chung (bản gốc tạo mới mỗi tiếng -> rò rỉ + dễ bị trình duyệt chặn)
    this.audioCtx = null;

    // Gắn sự kiện
    this.bindEvents();

    // Cho phép các class khác gọi AppInstance.playTone(...)
    window.AppInstance = this;
  }

  bindEvents() {
    // Nút bắt đầu
    document.getElementById("btn-start").onclick = () => this.start();

    // Enter trong ô tên cũng bắt đầu được
    document.getElementById("player-name").addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.start();
    });

    // Toggle âm thanh
    document.getElementById("sound-toggle").onclick = () => {
      const enabled = this.state.toggleSound();
      document.getElementById("sound-toggle").textContent = enabled ? "🔊" : "🔇";
    };

    // Nút chặng 2
    document.getElementById("btn-left").onclick = () => this.stageManager.moveClaw(-1);
    document.getElementById("btn-right").onclick = () => this.stageManager.moveClaw(1);
    document.getElementById("btn-grab").onclick = () => this.stageManager.dropClaw();

    // Nút chặng 3
    document.getElementById("btn-eng").onclick = () => this.questionEngine.open("eng_01");
  }

  start() {
    const input = document.getElementById("player-name").value;
    this.state.setPlayerName(input);
    if (this.state.soundEnabled) this.playTone(523.25, "triangle", 0.2);
    this.stageManager.initStage1();
    this.stageManager.showScreen("screen-1", "🌼 Chặng 1/3: Bói Hoa");
  }

  onCorrect(q) {
    // Âm thanh + feedback đã xử lý trong QuestionEngine
  }

  onWrong(q) {
    // Không làm gì thêm
  }

  onQuestionClose(q) {
    this.stageManager.handleAfterQuestion(q);
  }

  // Hàm phát âm thanh dùng chung (tái dùng 1 AudioContext)
  playTone(freq, type = "sine", duration = 0.15) {
    if (!this.state.soundEnabled) return;
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = this.audioCtx;
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) { /* thiết bị không hỗ trợ audio thì bỏ qua */ }
  }
}

// Khởi động khi DOM ready
document.addEventListener("DOMContentLoaded", () => {
  window.AppInstance = new App();
});
