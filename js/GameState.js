// ==========================================================
// CLASS: GameState - Quản lý toàn bộ trạng thái game
// ==========================================================

class GameState {
  constructor() {
    this.playerName = "Cậu";
    this.soundEnabled = true;
    this.currentStage = 0; // 0: welcome, 1-3: chặng, 4: end
    this.pickedPetals = [];
    this.clawPos = 50;
    this.caughtCapsules = [];
    this.digits = ["?", "?", "?", "🔒"];
    this.wrongTries = 0;
    this.currentQ = null;
    this.correctCount = 0;
    this.completed = []; // id các câu đã trả lời đúng (chống tính trùng)
    this.secretNotesFound = []; // Các mảnh giấy bí ẩn đã tìm thấy
    this.chosenReward = null;
  }

  // Reset trạng thái khi bắt đầu lại
  reset() {
    this.pickedPetals = [];
    this.clawPos = 50;
    this.caughtCapsules = [];
    this.digits = ["?", "?", "?", "🔒"];
    this.wrongTries = 0;
    this.currentQ = null;
    this.correctCount = 0;
    this.completed = [];
    this.secretNotesFound = [];
    this.chosenReward = null;
  }

  isCompleted(qId) {
    return this.completed.includes(qId);
  }

  // Ghi nhận trả lời đúng. Trả về mảnh giấy bí ẩn (nếu có & chưa từng hiện).
  // Nếu câu đã hoàn thành từ trước thì không tính điểm lại, trả về null.
  recordCorrect(qId) {
    if (this.isCompleted(qId)) return null;
    this.completed.push(qId);
    this.correctCount++;
    const q = QUESTIONS[qId];
    if (q && q.secretNote && !this.secretNotesFound.includes(qId)) {
      this.secretNotesFound.push(qId);
      return q.secretNote;
    }
    return null;
  }

  // Lưu tên người chơi
  setPlayerName(name) {
    this.playerName = (name || "").trim() || "Người đặc biệt";
  }

  // Toggle âm thanh
  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    return this.soundEnabled;
  }
}
