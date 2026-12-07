document.querySelector(".contact").addEventListener("click", event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const popup = window.open("about:blank", "_blank", "popup,width=580,height=635");
  if (!popup) return;

  event.preventDefault();
  popup.opener = null;
  popup.location.replace(event.currentTarget.href);
});

async function loadRecentTrack() {
  try {
    const response = await fetch("https://lrhqcc9qy3.execute-api.us-east-1.amazonaws.com/lastfm");
    if (!response.ok) return;

    const payload = (await response.text()).trim();
    const track = response.headers.get("content-type")?.includes("application/json")
      ? JSON.parse(payload)
      : payload;

    if (typeof track === "string" && track.trim()) {
      document.getElementById("music").textContent = track.trim();
    }
  } catch {
    // The Last.fm profile link stays available if the feed is unreachable.
  }
}

loadRecentTrack();

const artMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");
const cables = document.querySelectorAll(".cable-routes path");

function sendPacket(cable, reverse) {
  if (!artMotion.matches) return;

  const speed = 0.65 + Math.random() * 0.55;
  const packet = cable.animate([
    { opacity: 0, strokeDashoffset: "7px" },
    { opacity: 1, offset: 0.08 },
    { opacity: 1, offset: 0.92 },
    { opacity: 0, strokeDashoffset: "-100px" }
  ], {
    duration: 180 + cable.getTotalLength() / speed,
    delay: 50 + Math.random() * 400,
    direction: reverse ? "reverse" : "normal"
  });
  packet.onfinish = () => sendPacket(cable, !reverse);
}

function updateCableMotion() {
  for (const cable of cables) {
    for (const packet of cable.getAnimations()) packet.cancel();
    sendPacket(cable, Math.random() < 0.5);
  }
}

artMotion.addEventListener("change", updateCableMotion);
updateCableMotion();
