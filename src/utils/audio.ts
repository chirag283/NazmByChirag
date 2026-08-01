// Audio disabled as per user instruction
class AudioEngine {
  playPageTurnSound() {}
  toggleAmbientPiano(_on: boolean) {}
  getIsAmbientPlaying() {
    return false;
  }
}

export const audioEngine = new AudioEngine();
