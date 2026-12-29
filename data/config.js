/* Site settings. Edit the values between the quotes and save. */
const CONFIG = {
  // Full address of the published site, e.g. "https://www.mindsincare.org/".
  // Used for the QR code on printable guides. Left blank, the site uses the address it is opened from.
  siteUrl: "https://mindsincare.org/",

  // Public contact address. Left blank, no email address is shown anywhere.
  contactEmail: "",

  // Where all four forms are sent, e.g. "https://formspree.io/f/abcdwxyz".
  // Each message says which form it came from. Never put a password or secret key here.
  // Left blank, forms say plainly that nothing was sent and offer the message to copy.
  formEndpoint: "https://formspree.io/f/mljnonzj",

  // Database for business applications, offers and products. See "Benefits and the admin dashboard" in README.md.
  // Left blank, the site uses data/benefits.js and the admin page explains how to connect.
  // Use only the "publishable" (or "anon") key here. Never paste a "secret" or "service_role" key.
  supabaseUrl: "https://ftbixeqqufnkbktapull.supabase.co",
  supabaseKey: "sb_publishable_NvFknMiXq08QtUViQ3yU6g_xR7CKPUg",

  // Caregiver stories form (the #stories page). Leave false until an adult advisor has reviewed the form and the
  // privacy plan, and supabase/stories.sql has been run. While false, the page shows published stories and says the form is closed.
  storiesOpen: false,

  // Partners that have formally agreed to collaborate. Each entry looks like:
  // { name: "", url: "", does: "", contributes: "", supports: "", helps: "" }
  partners: [],

  // What visitors say about Minds in Care, shown on the home page. Left empty, that section stays hidden.
  // Add only words a real person sent you (for example through the "Rate Minds in Care" box), and only with their
  // permission to show them. Never write or reword one yourself. Each entry looks like:
  // { quote: "Their exact words", who: "How they agreed to be named, e.g. Caregiver, Sugar Land", date: "January 2027" }
  // Leave who as "" to show the quote with no name.
  testimonials: [],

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
      leads: ["Setting our direction and long-term growth", "Building and guiding the leadership team", "Overseeing partnerships"],
      link: "https://www.linkedin.com/in/codytpham"
    }
  ],

  // Leadership roles. A role with no people shows as "Open position".
  // When someone agrees to be listed, add them: people: [{ name: "", note: "" }]
  team: [
    { role: "Executive Vice President", icon: "award", people: [],
      about: "Second-in-command, who keeps daily work moving.",
      does: ["Oversee internal operations", "Coordinate the directors", "Track deadlines and project progress", "Help put plans into action"] },
    { role: "Director of Partnerships & Outreach", icon: "link", people: [],
      does: ["Contact nonprofits and healthcare organizations", "Look after partner relationships", "Find business sponsors", "Coordinate agreements and follow-ups"] },
    { role: "Director of Programs & Community Support", icon: "box", people: [],
      does: ["Oversee both package programs", "Coordinate supply drives and assembly", "Work with distribution partners", "Coordinate the Caregiver Voices Project"] },
    { role: "Director of Research & Resources", icon: "lens", people: [],
      does: ["Maintain the Resource Hub", "Research established organizations", "Review listings for accuracy", "Coordinate resource submissions", "Help develop condition guides"] },
    { role: "Director of Technology & Data", icon: "bolt", people: [],
      does: ["Maintain the website and guided finder", "Improve accessibility and ease of use", "Build reports that show our progress"] },
    { role: "Director of Communications", icon: "chat", people: [],
      does: ["Manage social media", "Create educational content and graphics", "Publish program updates", "Help share our impact"] },
    { role: "Director of Finance & Sponsorships", icon: "coin", people: [],
      does: ["Develop package budgets", "Track donations and donated supplies", "Help prepare sponsorship proposals", "Keep financial records for each project"] }
  ]
};
