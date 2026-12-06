// Supply the desktop action on pages with a supplemental header.
const desktop = matchMedia("(min-width: 981px)");
let mounted;
function updateDesktopAction() {
  if (mounted) { mounted.remove(); mounted = null; }
  if (!desktop.matches) return;
  const actions = document.createElement("template");
  actions.innerHTML = "<div class=\"desktop-customer-actions\"><a href=\"https://www.instagram.com/thepatio_ct/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram\"><svg aria-hidden=\"true\" fill=\"currentColor\" viewBox=\"0 0 448 512\" xmlns=\"http://www.w3.org/2000/svg\"><!--! Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2024 Fonticons, Inc. --><path d=\"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z\"></path></svg></a><a class=\"desktop-primary-action\" href=\"https://www.appispot.com/spots/6a08ed10f08b17390d4f09ad\">Book This Space</a></div>";
  const group = actions.content.firstElementChild;
  const primary = group.querySelector(".desktop-primary-action");
  const host = document.querySelector(".desktop-action-slot");
  if (host) {
    host.append(group);
    mounted = group;
  } else {
    const header = document.createElement("header");
    header.className = "desktop-action-bar";
    const home = document.createElement("a");
    home.href = "index.html";
    home.textContent = "The Patio";
    header.append(home, group);
    document.body.prepend(header);
    mounted = header;
  }
}
updateDesktopAction();
desktop.addEventListener("change", updateDesktopAction);
