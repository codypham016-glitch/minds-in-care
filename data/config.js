/* Site settings. Edit the values between the quotes, save, and re-upload. */
const CONFIG = {
  // Full address of the published site, e.g. "https://www.mindsincare.org/".
  // Used for the QR code on printable guides. Left blank, the site uses the address it is opened from.
  siteUrl: "",

  // Public contact address. Left blank, no email address is shown anywhere.
  contactEmail: "",

  // Where all four forms are sent, e.g. "https://formspree.io/f/abcdwxyz".
  // Each message says which form it came from. Never put a password or secret key here.
  // Left blank, forms say plainly that nothing was sent and offer the message to copy.
  formEndpoint: "https://formspree.io/f/mljnonzj",

  // Partners that have formally agreed to collaborate. Each entry looks like:
  // { name: "", url: "", does: "", contributes: "", supports: "", helps: "" }
  partners: [],

  // Leadership profiles, added with each person's consent: { name: "", role: "", bio: "" }
  leaders: []
};
