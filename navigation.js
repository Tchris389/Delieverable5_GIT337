const button = document.querySelector(".menu-button");
const list = document.querySelector("#primary-nav");

// TODO 1: progressively enhance the document and initialize the narrow state.
    // Show the menu button only when JavaScript is available.
button.hidden = false;
    // Start with the enhanced menu collapsed.
list.hidden = true;
// TODO 2: write one named function that keeps aria-expanded and visible state synchronized.
    // Keep the visual state of the menu and the aria-expanded
    // value synchronized for accessibility.
function setMenuState(isOpen) {
    button.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
        list.hidden = false;
    } else {
        list.hidden = true;
    }
}
    // Initialize the menu as closed.
setMenuState(false);

// TODO 3: use the native button's click event to toggle the state.
    // Toggle the menu whenever the user activates the button.
button.addEventListener("click", () => {
    const isOpen =
        button.getAttribute("aria-expanded") === "true";

    setMenuState(!isOpen);
});
// TODO 4: close on Escape when open, then return focus to the button.
// Allow keyboard users to close the menu with Escape
// and return focus to the menu button.
document.addEventListener("keydown", (event) => {
    const isOpen =
        button.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && isOpen) {
        setMenuState(false);
        button.focus();
    }
});
// Add a comment above every logical step explaining what it does and why it is needed.
