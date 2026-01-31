const STYLE_ID = "pixel-inverter-style";

browser.runtime.onMessage.addListener((message) => {
  if (message.action !== "toggle-invert") return;

  let style = document.getElementById(STYLE_ID);

  if (style) {
    style.remove();
    return;
  }

  style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    html {
      filter: invert(1) hue-rotate(180deg) !important;
      background: black !important;
    }

    img, video, canvas {
      filter: invert(1) hue-rotate(180deg) !important;
    }
  `;

  document.documentElement.appendChild(style);
});

