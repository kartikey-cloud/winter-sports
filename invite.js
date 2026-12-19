const select = (selector) => document.querySelector(selector);
const film = select("#film");
const video = select("video");
select("#watch").onclick = (event) => {
  event.preventDefault();
  film.showModal();
  video.currentTime = 0;
  video.play().catch(() => {});
};
film.onclose = () => video.pause();
const share = select("#link");
const field = select("input");
const statusText = select("[role=status]");
field.value = new URL("./", location.href).href;
select("#share").onclick = async () => {
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url: field.value });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  statusText.textContent = "";
  share.showModal();
};
select("#copy").onclick = async () => {
  field.select();
  try {
    await navigator.clipboard.writeText(field.value);
    statusText.textContent = "Link copied";
  } catch {
    statusText.textContent = "Copy the selected link manually.";
  }
};
for (const modal of [film, share])
  modal.onclick = (e) => {
    if (e.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    )
      modal.close();
  };
const art = select(".art");
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
select(".hero").onpointermove = (e) => {
  if (motion.matches && e.pointerType === "mouse")
    art.style.setProperty(
      "--turn",
      (e.clientX / innerWidth - 0.5) * 30 + "deg",
    );
};
// Set both ISO timestamps with the India offset when the schedule is confirmed.
const start = null,
  end = null;
if (start && end) {
  const format = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "long",
    timeStyle: "short",
  });
  const when = select("#when");
  when.textContent =
    format.formatRange(new Date(start), new Date(end)) + " IST";
  const calendar = document.createElement("a");
  calendar.className = "map";
  calendar.textContent = "Add to Outlook";
  calendar.href =
    "https://outlook.office.com/calendar/0/deeplink/compose?" +
    new URLSearchParams({
      path: "/calendar/action/compose",
      rru: "addevent",
      subject: "Control Mgt Volleyball",
      startdt: start,
      enddt: end,
      location: select("#venue + dd").innerText,
    });
  when.append(calendar);
}
