/* Site settings. Edit the values between the quotes and save. */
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

  // Leadership profiles, added with each person's consent.
  // bio: one or more paragraphs. leads: short list. link: a full LinkedIn address, or "" to hide the button.
  leaders: [
    {
      name: "Cody Pham",
      role: "Founder & President",
      bio: [
        "Cody founded Minds in Care to make it easier for families and caregivers to find help after a neurological diagnosis.",
        "Many good organizations already exist. Cody’s goal is to make the right one easier to find, understand and contact, all in one place."
      ],
      leads: ["Building the Resource Hub", "Planning the caregiver and family packages", "Reaching out to our first partner organizations"],
      link: "https://www.linkedin.com/in/codytpham"
    }
  ]
};
