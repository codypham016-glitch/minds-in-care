/* Benefits & Everyday Support: discounts, products and supply guidance.

   RULES
   - Add only offers and products you have confirmed on the business's own page or in writing.
   - Never add a sample or "coming soon" offer. Put a real entry in, or leave it out.
   - A "partner" offer needs a matching entry in BUSINESS_PARTNERS with the date the business agreed.
   - Describe products by what they are. Never say one treats, cures or prevents a condition.

   OFFERS
     kind    partner | public | affiliate | sponsored   (each one is labeled differently on the site)
     status  pending | approved | active | expired | rejected   (only "active" is shown)
     ends    last day it can be used, "YYYY-MM-DD", or "" when the business gives no end date. It is hidden after that day.
     ck      the day you last confirmed it. After 120 days the site shows "Due for a recheck".
     relax   true also shows it on the Relaxation and respite page
     code    redemption code, if there is one
     src     the page where the details were confirmed

   PRODUCTS
     price   lowest price shown by the seller, in dollars. It is hidden 45 days after `ck`, because prices change.
     link    regular | affiliate      sponsor: true marks a paid placement. Neither changes the order.
     img     a picture you have permission to use, or leave it out to show an icon
*/
const BUSINESS_PARTNERS = [
  // { id: "", name: "", does: "", url: "https://", cat: "", where: "", agreed: "2027-01-31", status: "active" }
];

const OFFER_CATS = { parks: ["Parks and nature", "tree"], museums: ["Museums and outings", "ticket"], transport: ["Getting around", "bus"], phone: ["Phone and internet", "phone"], learning: ["Caregiver support", "chat"],
  wellness: ["Massage and wellness", "leaf"], spa: ["Spas and relaxation", "leaf"], coffee: ["Coffee shops and bakeries", "cup"], meals: ["Restaurants and meals", "bowl"], fun: ["Entertainment and recreation", "ticket"], gifts: ["Flowers and gifts", "flower"], shopping: ["Supplies and shopping", "bag"], other: ["Other experiences", "care"] };

const OFFERS = [
  { id: "arboretum", biz: "Houston Arboretum & Nature Center", kind: "public", status: "active", cat: "parks", type: "free", relax: true,
    title: "Free nature trails", amount: "Free admission",
    d: "About two miles of accessible trails, with benches along the way. An all-terrain manual wheelchair and a mobility scooter can be borrowed free from the Nature Center.",
    loc: "houston", where: "Houston", online: false, person: true,
    how: "Just visit. Parking is $6.50, and free on Thursdays and the second Sunday of each month. The wheelchair and scooter are first come, first served, 9 am to 4 pm.", el: "Everyone", ends: "", ck: "2026-12-28",
    url: "https://houstonarboretum.org/plan-your-visit/", src: "https://houstonarboretum.org/plan-your-visit/accessibility/" },
  { id: "health-museum", biz: "The Health Museum", kind: "public", status: "active", cat: "museums", type: "reduced", relax: true,
    title: "$3 museum tickets with an EBT card", amount: "$3 per ticket",
    d: "Discounted general admission to Houston’s museum of health and the human body.",
    loc: "houston", where: "Houston Museum District", online: false, person: true,
    how: "Show your EBT card when you buy general admission tickets.", el: "EBT card holders, for a family of up to four", ends: "", ck: "2026-12-28",
    url: "https://thehealthmuseum.org/visit/", src: "https://thehealthmuseum.org/visit/" },
  { id: "metro-fares", biz: "METRO", kind: "public", status: "active", cat: "transport", type: "percent", relax: false,
    title: "Free or half-price bus and rail rides", amount: "Free or 50% off",
    d: "Discounted fares on METRO local buses, Park & Ride buses and METRORail.",
    loc: "houston", where: "METRO service area, Greater Houston", online: true, person: true,
    how: "Apply for a discount fare card and show proof of age or disability. METRO confirms it before the discount starts.", el: "Free at 70 and older. Half price from 65 to 69. Half price may be available to people with disabilities.", ends: "", ck: "2026-12-28",
    url: "https://www.ridemetro.org/fares/all-about-fares", src: "https://www.ridemetro.org/fares/all-about-fares" },
  { id: "tx-parks", biz: "Texas Parks & Wildlife", kind: "public", status: "active", cat: "parks", type: "percent", relax: true,
    title: "Half-price entry to Texas state parks", amount: "50% off entry",
    d: "The Texas Parklands Passport covers the pass holder and one companion, so a caregiver can come along. Brazos Bend is one state park near Houston.",
    loc: "texas", where: "Texas state parks that charge entry fees", online: false, person: true,
    how: "Ask for the free passport at any state park. Bring photo ID and proof of age or disability. The Disability passport is renewed each year.", el: "Texas residents 65 and older, or people who are medically disabled", ends: "", ck: "2026-12-28",
    url: "https://tpwd.texas.gov/state-parks/park-information/passes/texas-parklands-passports", src: "https://tpwd.texas.gov/state-parks/park-information/passes/texas-parklands-passports" },
  { id: "access-pass", biz: "National Park Service", kind: "public", status: "active", cat: "parks", type: "free", relax: true,
    title: "Free lifetime pass to national parks", amount: "Free pass",
    d: "The Access Pass gives entry to more than 2,000 federal recreation sites, including national parks.",
    loc: "national", where: "Nationwide", online: true, person: true,
    how: "Free at federal sites that issue passes. Bring photo ID and proof of disability. Ordering by mail from the USGS store adds a processing fee.", el: "U.S. citizens and residents of any age with a permanent disability", ends: "", ck: "2026-12-28",
    url: "https://www.nps.gov/subjects/accessibility/interagency-access-pass.htm", src: "https://store.usgs.gov/access-pass" },
  { id: "lifeline", biz: "Lifeline, a federal program", kind: "public", status: "active", cat: "phone", type: "reduced", relax: false,
    title: "Lower phone or internet bill", amount: "Up to $9.25 off each month",
    d: "A monthly discount on phone, internet or bundled service. One discount per household.",
    loc: "national", where: "Nationwide", online: true, person: false,
    how: "Start at the Lifeline website. It sends Texas residents to the state’s own application.", el: "Based on income, or on taking part in Medicaid, SNAP, SSI and some other programs", ends: "", ck: "2026-12-28",
    url: "https://www.lifelinesupport.org/how-to-apply/", src: "https://www.lifelinesupport.org/about-lifeline/" },
  { id: "teleconnection", biz: "WellMed Charitable Foundation", kind: "public", status: "active", cat: "learning", type: "free", relax: true,
    title: "Free one-hour calls for caregivers", amount: "Free",
    d: "Caregiver Teleconnection sessions let you hear from an expert, ask questions and talk with other caregivers from home.",
    loc: "national", where: "By phone or Zoom", online: true, person: false,
    how: "Register for a session on its website, or call 1-866-390-6491 for help.", el: "Family caregivers", ends: "", ck: "2026-12-28",
    url: "https://www.wellmedcharitablefoundation.org/caregiver-support/caregiver-teleconnection/", src: "https://www.wellmedcharitablefoundation.org/caregiver-support/caregiver-teleconnection/" }
];

/* everyday situations, used to browse supplies and products */
const NEEDS = { meals: ["Meals and drinks", "bowl"], dressing: ["Getting dressed", "shirt"], bathing: ["Bathing and bathroom", "drop"], bed: ["Bed and rest", "bed"], cleaning: ["Cleaning and protection", "spray"], reaching: ["Reaching and gripping", "hand"], organizing: ["Staying organized", "list"] };

/* sub: products with the same sub are alternatives to each other */
const PRODUCTS = [
  { id: "vive-utensils", n: "Adaptive Utensil Set", m: "Vive Health", need: "meals", sub: "utensils", price: 18.99, unit: "set of 3", d: "Fork, knife and spoon with wide, ribbed handles that bend to change the angle.", u: "https://www.vivehealth.com/products/adaptive-utensils", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "weighted-utensils", n: "Weighted Utensils", m: "AliMed", need: "meals", sub: "utensils", price: 15.5, from: true, unit: "each", d: "Stainless steel, 7.3 ounces each, shaped to look like everyday cutlery. Sold one piece at a time.", u: "https://www.alimed.com/products/weighted-utensils", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "good-grips", n: "Good Grips Standard Utensils", m: "AliMed", need: "meals", sub: "utensils", price: 21, from: true, unit: "each", d: "Soft, ribbed handles about 1⅜ inches wide. Seven styles, sold singly or as a set of five.", u: "https://www.alimed.com/products/good-grips-standard-utensils", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "vive-plate-guard", n: "Plate Guard", m: "Vive Health", need: "meals", sub: "plate", price: 16.99, unit: "each", d: "A plastic rim that clips to most standard plates to help keep food from sliding off.", u: "https://www.vivehealth.com/products/plate-guard", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "steel-plate-guard", n: "Stainless Plate Guard", m: "AliMed", need: "meals", sub: "plate", price: 20.25, unit: "each", d: "A stainless steel rim for plates 8½ to 11 inches wide. Dishwasher safe.", u: "https://www.alimed.com/products/stainless-plate-guard", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "clothing-protectors", n: "Adult Bibs", m: "Vive Health", need: "meals", sub: "bib", price: 33.99, unit: "pack of 5", d: "Terry cloth clothing protectors, 18 by 30 inches, with a waterproof lining. Machine washable.", u: "https://www.vivehealth.com/products/adult-bibs", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "button-hook", n: "Button Hook", m: "Vive Health", need: "dressing", sub: "button", price: 6.99, unit: "each", d: "A wire loop that pulls buttons through, plus a zipper hook and a wide handle.", u: "https://www.vivehealth.com/products/button-hook-zipper-puller", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "button-zip", n: "Button Hook and Zipper Pull", m: "AliMed", need: "dressing", sub: "button", price: 12.25, from: true, unit: "each", d: "A two-in-one tool with a plastic or wood handle, about 5 inches long.", u: "https://www.alimed.com/products/button-hookzipper-pull-combo", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "sock-assist", n: "Sock Assist", m: "Vive Health", need: "dressing", sub: "sock", price: 18.99, unit: "each", d: "A shell that holds the sock open, with foam handles on adjustable cords, for putting on socks without bending.", u: "https://www.vivehealth.com/products/sock-helper-assist", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "sock-double", n: "Double-Cord Sock Aid", m: "AliMed", need: "dressing", sub: "sock", price: 22.25, unit: "each", d: "Two cords with foam handles, and a foam pad that grips the top of the sock.", u: "https://www.alimed.com/products/alimed-double-cord-sock-aid-with-foam-handles", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "dressing-kit", n: "Reach Right Dressing Aid Kit", m: "The Wright Stuff", need: "dressing", sub: "kit", price: 36.95, unit: "kit", d: "One long handle with attachments: sock aid, sock remover, dressing hook and shoe horn.", u: "https://www.thewrightstuff.com/reach-right-dressing-aid-kit.html", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "washcloths", n: "Adult Washcloths", m: "Vive Health", need: "bathing", sub: "wipes", price: 12.99, unit: "pack of 50", d: "Pre-moistened disposable cloths, 8 by 12 inches, scented or unscented. The seller lists them as free of alcohol and latex.", u: "https://www.vivehealth.com/products/adult-washcloths", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "bathing-wipes", n: "No Rinse Bathing Wipes", m: "AliMed", need: "bathing", sub: "wipes", price: 39, unit: "6 packs of 8", d: "Moist cloths for washing without a tub or shower. The seller lists them as free of alcohol and natural rubber latex.", u: "https://www.alimed.com/products/no-rinse-bathing-wipes", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "grip-sponge", n: "Deluxe Grip Sponge", m: "AliMed", need: "bathing", sub: "sponge", price: 18.25, from: true, unit: "each", d: "A bath sponge on a 26-inch handle that bends to the angle you need.", u: "https://www.alimed.com/products/alimed-deluxe-grip-sponge", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "washable-pad", n: "Washable Bed Pad", m: "Vive Health", need: "bed", sub: "pad", price: 16.99, unit: "each", d: "A layered pad with a waterproof bottom, 34 by 36 inches. Machine washable. A larger size is listed too.", u: "https://www.vivehealth.com/products/incontinence-pads", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "disposable-pads", n: "Disposable Underpads", m: "Vive Health", need: "bed", sub: "pad", price: 29.99, from: true, unit: "bag", d: "Absorbent single-use pads with a leakproof backing. Bags hold 10 to 100, depending on size and type.", u: "https://www.vivehealth.com/products/disposable-underpads", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "mattress-cover", n: "Waterproof Mattress Protector", m: "Vive Health", need: "bed", sub: "mattress", price: 22.99, from: true, unit: "each", d: "A fitted-sheet style cover in twin through California king sizes, with a vinyl-free waterproof layer.", u: "https://www.vivehealth.com/products/waterproof-mattress-cover", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "overbed-table", n: "Overbed Table", m: "Vive Health", need: "bed", sub: "table", price: 99.99, unit: "each", d: "A height-adjustable rolling table for a bed, sofa or recliner. The seller lists a 50-pound limit.", u: "https://www.vivehealth.com/products/overbed-table", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "gloves", n: "Nitrile Exam Gloves", m: "Vive Health", need: "cleaning", sub: "gloves", price: 13.99, unit: "box of 100", d: "Powder-free disposable gloves with textured fingertips, in several sizes.", u: "https://www.vivehealth.com/products/nitrile-exam-gloves", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "chair-pad", n: "Chair Pads", m: "Vive Health", need: "cleaning", sub: "chair", price: 19.99, from: true, unit: "each", d: "Washable, waterproof-backed pads for chairs, sofas, wheelchairs and car seats.", u: "https://www.vivehealth.com/products/chair-incontinence-pads", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "economy-reacher", n: "Economy Reacher", m: "AliMed", need: "reaching", sub: "reacher", price: 17.25, unit: "each", d: "A lightweight grabber, 26 or 32 inches long, that lifts up to 4 pounds. It has a magnetic tip.", u: "https://www.alimed.com/products/alimed-economy-reacher", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "folding-reacher", n: "Folding Reacher Grabber", m: "Vive Health", need: "reaching", sub: "reacher", price: 19.99, unit: "each", d: "A 32-inch grabber with a rotating claw that folds in half to store or travel.", u: "https://www.vivehealth.com/products/reacher-grabber-tool", ck: "2026-12-28", link: "regular", status: "active" },
  { id: "foam-grip", n: "Foam Grip Tubing", m: "Vive Health", need: "reaching", sub: "grip", price: 16.99, unit: "9 pieces", d: "Foam tubes in three widths. Cut one to fit a pen, toothbrush or fork to make a wider handle.", u: "https://www.vivehealth.com/products/foam-tube-grip", ck: "2026-12-24", link: "regular", status: "pending" },
  { id: "jar-opener", n: "OXO Jar Opener with Base Pad", m: "North Coast Medical", need: "reaching", sub: "jar", price: 15.95, unit: "each", d: "A non-slip pad holds the jar still while steel teeth grip the lid.", u: "https://www.ncmedical.com/products/oxo-good-grips-jar-opener-with-base-pad_4204.html", ck: "2026-12-24", link: "regular", status: "active" }
];

/* supply guide: [name, what it is for, what to compare, needs, product sub (or "")] */
const SUPPLIES = [
  { id: "hygiene", t: "Personal care and hygiene", icon: "drop", d: "For washing, changing and staying comfortable.", items: [
    ["Briefs and pull-ups", "Absorbent underwear for bladder or bowel leaks.", "Waist and hip size, absorbency, and tabs or pull-up style. Ask for samples before buying a case.", ["bathing"], ""],
    ["Bed pads", "Protect sheets and mattresses from leaks and spills.", "Washable or disposable, size, and how much each pad holds.", ["bed", "bathing"], "pad"],
    ["Wipes and washcloths", "Quick clean-ups, or washing when a bath isn’t practical.", "Cloth size, scent, count per pack, and whether they can be flushed. Most should go in the trash.", ["bathing"], "wipes"],
    ["Skin-care products", "Everyday cleansers and moisturizers.", "Fragrance-free choices and the ingredient list. See a health professional about any sore, rash or broken skin.", ["bathing"], ""],
    ["Oral care and grooming", "Toothbrushes, electric razors and nail tools.", "Handle width, weight and how easy each one is to clean.", ["bathing"], ""]] },
  { id: "essentials", t: "Caregiving essentials", icon: "spray", d: "For keeping the home clean and the day running smoothly.", items: [
    ["Disposable gloves", "A barrier for clean-ups and personal care.", "Size, count per box, and latex-free material if anyone has an allergy.", ["cleaning", "bathing"], "gloves"],
    ["Cleaning supplies", "Laundry, surfaces and spills.", "Follow the label, store products out of reach, and never mix cleaners.", ["cleaning"], ""],
    ["Mattress and chair covers", "Keep furniture dry and easier to clean.", "Fit, noise, breathability and washing instructions.", ["bed", "cleaning"], "mattress"],
    ["Labels, bins and calendars", "Help everyone find things and follow the plan.", "Large print, strong contrast, and one clear place for each item.", ["organizing"], ""]] },
  { id: "adaptive", t: "Adaptive daily living", icon: "hand", d: "Tools that can make a task easier to do independently.", items: [
    ["Adaptive utensils", "Easier-to-hold forks, spoons and knives.", "Handle width, weight, and whether the handle bends. Try one before buying a set.", ["meals", "reaching"], "utensils"],
    ["Plate guards and clothing protectors", "Fewer spills at mealtimes.", "Plate size, material and whether it goes in the dishwasher.", ["meals"], "plate"],
    ["Dressing aids", "Button hooks, sock aids and long shoe horns.", "Length, grip, and whether one hand is enough to use it.", ["dressing"], "button"],
    ["Reachers and grabbers", "Pick things up without bending or climbing.", "Length, weight limit and how hard the trigger is to squeeze.", ["reaching"], "reacher"],
    ["Easy-grip tools", "Wider handles for pens, toothbrushes and jars.", "Handle width and whether it slips when wet.", ["reaching", "meals"], "grip"],
    ["Bathroom reach tools", "Long-handled sponges and brushes.", "Handle length, bend and how well it dries.", ["bathing", "reaching"], "sponge"]] },
  { id: "comfort", t: "Home comfort", icon: "bed", d: "Small changes that can make rest and sitting more pleasant.", items: [
    ["Pillows", "Support while resting or sitting.", "Firmness, washable covers and the return policy.", ["bed"], ""],
    ["Bedding and blankets", "Warmth without weight, and quick changes.", "Easy washing, soft seams and a spare set.", ["bed"], ""],
    ["Bedside tables", "Keep water, a phone and glasses within reach.", "Height range, locking wheels and weight limit.", ["bed", "organizing"], "table"],
    ["Lighting", "Night lights for halls and bathrooms.", "Motion sensors, brightness and cord-free designs.", ["bed", "organizing"], ""]] }
];

/* everyday changes that several conditions share. Not advice for one person. [change, ideas, need, condition pages] */
const CHANGES = [
  ["Shaky or unsteady hands", "Wider handles, plate rims, cups with lids and button hooks. An occupational therapist can say whether extra weight in a utensil helps or gets in the way.", "meals", ["parkinsons", "essential-tremor", "multiple-sclerosis"]],
  ["A weak grip or one-sided weakness", "One-handed tools, non-slip mats, jar openers and foam grips.", "reaching", ["stroke", "cerebral-palsy", "peripheral-neuropathy"]],
  ["Trouble bending or reaching", "Reachers, sock aids and long-handled sponges.", "dressing", ["parkinsons", "spinal-cord-injury", "muscular-dystrophy"]],
  ["Memory changes", "Large-print calendars, labels, simple clocks and night lights.", "organizing", ["alzheimers", "dementia", "traumatic-brain-injury"]],
  ["Leaks or accidents", "Bed pads, mattress covers and easy-change clothing. A doctor should check new leaks, because many causes can be treated.", "bed", ["dementia", "multiple-sclerosis", "spina-bifida"]],
  ["Low energy", "Keep supplies in one place, sit for tasks and choose lighter tools.", "organizing", ["multiple-sclerosis", "als", "myasthenia-gravis"]]
];
