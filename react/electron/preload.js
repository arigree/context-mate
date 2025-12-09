// Preload script exposes safe APIs to the renderer (React)
window.electronAPI = {
  sendMessage: (msg) => console.log(msg)
};