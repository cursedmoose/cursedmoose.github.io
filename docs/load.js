async function includeHTML() {
  const includes = document.querySelectorAll("[data-include]");
  for (const el of includes) {
    const file = el.getAttribute("data-include");
    const resp = await fetch(file);
    if (resp.ok) {
      el.innerHTML = await resp.text();
    } else {
      el.innerHTML = `<!-- Failed to load ${file} -->`;
    }
  }
}
window.addEventListener("DOMContentLoaded", includeHTML);


async function loadStreamTitle() {
    try {
      const res = await fetch("https://hellbot-v2-4b11bbe7-d440-4296-818b-c94d067391f9.s3.us-east-1.amazonaws.com/title.json");
      const data = await res.json();

      document.getElementById("stream-title").textContent = data.title;
    } catch (err) {
      document.getElementById("stream-title").textContent = "CursedMoose";
    }
  }
window.addEventListener("DOMContentLoaded", loadStreamTitle);
