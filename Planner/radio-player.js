
(() => {
  const STREAM_URL = "https://listen.streamaudio.co/proxy/mackinthedark/stream";

  function createRadioPlayer() {
    const container = document.createElement("div");
    container.id = "radio-meltdown-player";

    container.innerHTML = `
      <style>
        #radio-meltdown-player {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 99999;
          font-family: Arial, sans-serif;
        }

        #radio-meltdown-player button {
          background: #2F5061;
          color: #fff;
          border: 1px solid #e57f84;
          border-radius: 30px;
          padding: 12px 20px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          box-shadow: 0 4px 15px rgba(0,0,0,.25);
        }

        #radio-meltdown-player button:hover {
          background: #e57f84;
        }

        #radio-meltdown-player audio {
          display: none;
        }
      </style>

      <audio id="meltdown-audio" preload="none">
        <source src="${STREAM_URL}" type="audio/mpeg">
      </audio>

      <button id="meltdown-toggle" type="button">
        ▶ Listen Live
      </button>
    `;

    document.body.appendChild(container);

    const audio = container.querySelector("#meltdown-audio");
    const button = container.querySelector("#meltdown-toggle");

    button.addEventListener("click", async () => {
      if (audio.paused) {
        button.textContent = "Connecting...";

        try {
          await audio.play();
          button.textContent = "Ⅱ Pause Radio";
        } catch (error) {
          button.textContent = "▶ Listen Live";
          console.error("Radio playback failed:", error);
        }
      } else {
        audio.pause();
        button.textContent = "▶ Listen Live";
      }
    });

    audio.addEventListener("playing", () => {
      button.textContent = "Ⅱ Pause Radio";
    });

    audio.addEventListener("pause", () => {
      button.textContent = "▶ Listen Live";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createRadioPlayer);
  } else {
    createRadioPlayer();
  }
})();
