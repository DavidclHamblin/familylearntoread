/* Family Learn to Read: stages, sound packs, school-scheme levels and settings shared by every page.
   src/build.py reads this file (with node), so it is the one source of truth. */
var FLR = window.FLR = window.FLR || {};

FLR.config = {
  // Waitlist sign-ups are emailed to hello@ via FormSubmit (formsubmit.co), the same as the other Family Presents sites.
  formEndpoint: "https://formsubmit.co/ajax/hello@familyboardbooks.com",
  email: "hello@familyboardbooks.com",
  foundingDiscount: 15,
  site: "https://www.familylearntoread.com",
  storybooks: "https://www.familystorybooks.co.uk",
  boardBooks: "https://www.familyboardbooks.com",
  umbrella: "https://www.ourfamilypresents.com",
  // Shared photo and cartoon service (the Family Board Books worker). Not used yet: stage 1 is a coming-soon site.
  api: "https://familyboardbooks-api.silent-forest-c98a.workers.dev",
  // Checkout opens later, through the shared Shopify store, with SKUs starting FLR-.
  shopify: { checkoutLive: false, skuPrefix: "FLR-" }
};

/* Shipping regions, the same as the other sites. Ordering is closed in both until checkout opens. */
FLR.regions = {
  uk: { id: "uk", label: "UK · £", name: "United Kingdom", currency: "£", notice: "" },
  eu: { id: "eu", label: "EU · €", name: "Europe", currency: "€", notice: "" }
};

/* Books are sold one at a time, or in packs of 5 or 10 different stories, either printed or online only.
   "sizes" maps the number of books to the price. Prices are in euros; UK prices in pounds come from the fixed
   table FLR.gbp, keyed by the euro price. Provisional until packs ship as one parcel and the printer's pack postage
   is known (one 8.5 in square, 32-page paperback costs about €4.67 to print, plus postage).
   Keep them the same as the prices in Shopify once products exist. */
FLR.prices = {
  printed: { name: "Printed books", sizes: { 1: 15, 5: 45, 10: 85 }, what: "Paperback books, posted to you",
             detail: "Short square paperbacks with your family as the characters, plus the online versions free." },
  online: { name: "Online books", sizes: { 1: 5, 5: 19, 10: 35 }, what: "Books to read on screen",
            detail: "The same books on a private page, for a phone, tablet or computer. Yours to keep reading." },
  own: { name: "Write your own story", price: 12, what: "Added to an order, per book",
         detail: "Tell us an idea and we write it at your child's stage, checked word by word. Coming after launch." }
};
FLR.gbp = { 5: 4, 12: 10, 15: 13, 19: 16, 35: 30, 45: 39, 85: 74 };

/* Our eight reading stages, each tied to a Book Band colour, a phonics phase and a school year.
   "sample" is a short passage for the free reading check: our own words, written to that stage. */
FLR.stages = [
  { n: 1, band: "Pink", color: "#F2A0C0", ink: "#1E1A33", phase: "Phase 2", year: "Reception", age: "4–5",
    text: "A few words a page", what: "First words made of simple sounds, like cat, sit and mum.",
    sample: "Sam and Mum sit on a mat." },
  { n: 2, band: "Red", color: "#EE4B2B", ink: "#fff", phase: "Phase 2", year: "Reception", age: "4–5",
    text: "One short line a page", what: "Short sentences with a few common words such as the and to.",
    sample: "Dad got the big red bag. Is the dog in it?" },
  { n: 3, band: "Yellow", color: "#FFC21A", ink: "#1E1A33", phase: "Phase 3", year: "Reception", age: "4–5",
    text: "One or two lines a page", what: "Two letters, one sound: ch, sh, th, ee, ai, ar and more.",
    sample: "Look at the fish in the pool. It has a long tail and it can see me!" },
  { n: 4, band: "Blue", color: "#16A6E3", ink: "#fff", phase: "Phases 3–4", year: "Reception to Year 1", age: "4–6",
    text: "Two or three lines a page", what: "Longer words with letters side by side, like stop, frog and jump.",
    sample: "Gran and Jess went to the farm. They had lunch on a big flat rock next to the stream." },
  { n: 5, band: "Green", color: "#1FB45A", ink: "#fff", phase: "Phases 4–5", year: "Year 1", age: "5–6",
    text: "Three or four lines a page", what: "New spellings of sounds, such as ay, ou and a-e, and simple speech.",
    sample: "Jake found a shiny shell on the beach. “Can I keep it?” he asked. Mum smiled and said yes." },
  { n: 6, band: "Orange", color: "#FF8A1F", ink: "#1E1A33", phase: "Phase 5", year: "Year 1", age: "5–6",
    text: "Up to five lines a page", what: "Longer stories with more description and a bit of suspense.",
    sample: "The wind blew so hard that Amy's kite flew up over the trees. She held the string tight and laughed as it danced in the sky." },
  { n: 7, band: "Turquoise", color: "#1BB8B0", ink: "#1E1A33", phase: "Phase 5", year: "Years 1–2", age: "5–7",
    text: "Short paragraphs", what: "Richer words, longer sentences and stories in several parts.",
    sample: "When the rain finally stopped, Leo and his sister pulled on their boots and splashed through every puddle in the garden, while their dog chased the ripples." },
  { n: 8, band: "Purple", color: "#8A3FD9", ink: "#fff", phase: "Phases 5–6", year: "Years 2–3", age: "6–7",
    text: "Short paragraphs", what: "Confident reading: longer stories, feelings and a little humour.",
    sample: "Nobody in the village believed a dragon lived on the hill, until Grandma noticed enormous footprints in her vegetable patch and a very polite note apologising for the missing carrots." }
];

/* Book Band colour -> our stage. Lilac books have no words, so they start at Stage 1;
   Gold and beyond are above our range, so they get Stage 8. */
FLR.bandStage = { Lilac: 1, Pink: 1, Red: 2, Yellow: 3, Blue: 4, "Light Blue": 4, Green: 5, Orange: 6, Turquoise: 7, Purple: 8,
  Gold: 8, White: 8, Lime: 8, Brown: 8, Grey: 8 };

/* School reading schemes and shop-bought reading series, with each level converted to a Book Band.
   This is the one mapping table: the finder, the schemes page and any future product filter all read it.
   Each level is [name shown, the band we match it to, the publisher's band range when it spans several].
   When a level spans several bands we match the LOWER-MIDDLE band, so the child starts confident and can move up.
   kind: "school" = phonics and reading schemes schools send home; "home" = series parents buy in shops.
   Names are shown as plain text only, to help parents find a stage. We are not connected with any publisher, and
   scheme names never go on our products, book text, ads or keywords.
   Sources (checked 16 Dec 2026): each publisher's level guides (Oxford Owl Oxford Levels and Read with Oxford stages,
   Ladybird Education Read It Yourself levelling sheets, Usborne First/Young Reading book bands, Songbirds packs),
   Reading Chest (Little Wandle sets), Jolly Learning reader guide, and school correlation charts. */
FLR.schemes = [
  { id: "bands", kind: "school", name: "Book Band colours (most schools)", levels: [
    ["Lilac", "Lilac"], ["Pink", "Pink"], ["Red", "Red"], ["Yellow", "Yellow"], ["Blue", "Blue"], ["Green", "Green"],
    ["Orange", "Orange"], ["Turquoise", "Turquoise"], ["Purple", "Purple"], ["Gold or higher", "Gold"]] },
  { id: "ort", kind: "school", name: "Oxford Reading Tree (Oxford Levels)", also: "Also used by Project X, Floppy's Phonics, Story Sparks and Traditional Tales", levels: [
    ["Level 1", "Lilac"], ["Level 1+", "Pink"], ["Level 2", "Red"], ["Level 3", "Yellow"], ["Level 4", "Light Blue"],
    ["Level 5", "Green"], ["Level 6", "Orange"], ["Level 7", "Turquoise"], ["Level 8", "Purple"], ["Level 9 or higher", "Gold"]] },
  { id: "songbirds", kind: "school", name: "Songbirds Phonics (Julia Donaldson)", levels: [
    ["Stage 1", "Lilac"], ["Stage 1+", "Pink"], ["Stage 2", "Red"], ["Stage 3", "Yellow"], ["Stage 4", "Blue"],
    ["Stage 5", "Green"], ["Stage 6", "Orange"]] },
  { id: "rwi", kind: "school", name: "Read Write Inc. Phonics", note: "RWI colours are not Book Band colours", levels: [
    ["Sound blending books", "Pink"], ["Red Ditty books", "Red", "Pink to Red"], ["Green storybooks", "Yellow", "Red to Yellow"],
    ["Purple storybooks", "Blue", "Yellow to Blue"], ["Pink storybooks", "Green", "Blue to Green"], ["Orange storybooks", "Orange", "Green to Orange"],
    ["Yellow storybooks", "Turquoise", "Orange to Turquoise"], ["Blue storybooks", "Purple", "Turquoise to Purple"], ["Grey storybooks", "Gold", "Purple to Gold"]] },
  { id: "wandle", kind: "school", name: "Little Wandle Letters and Sounds Revised", levels: [
    ["Phase 2, sets 1 to 4", "Pink"], ["Phase 2, set 5", "Pink", "Pink to Red"], ["Phase 3", "Red"],
    ["Phase 4, set 1", "Yellow"], ["Phase 4, set 2", "Blue"], ["Phase 5, set 1", "Blue"], ["Phase 5, set 2", "Blue", "Blue to Green"],
    ["Phase 5, sets 3 and 4", "Green"], ["Phase 5, set 5", "Green", "Green to Turquoise"]] },
  { id: "jolly", kind: "school", name: "Jolly Phonics Readers", note: "Jolly colours are not Book Band colours", levels: [
    ["Level 1 (Red)", "Red", "Pink to Red"], ["Level 2 (Yellow)", "Yellow"], ["Level 3 (Green)", "Blue", "Blue to Green"],
    ["Level 4 (Blue)", "Orange", "Orange to Turquoise"], ["Level 5 (Purple)", "Purple"]] },
  { id: "phases", kind: "school", name: "Phonics phase only (Letters and Sounds, Essential Letters and Sounds and others)", levels: [
    ["Phase 2", "Pink", "Pink to Red"], ["Phase 3", "Yellow", "Red to Blue"], ["Phase 4", "Blue", "Blue to Green"],
    ["Phase 5", "Orange", "Green to Purple"], ["Phase 6", "Gold"]] },
  { id: "bigcat", kind: "school", name: "Collins Big Cat", same: true },
  { id: "bugclub", kind: "school", name: "Bug Club", same: true },
  { id: "rigby", kind: "school", name: "Rigby Star", same: true },
  { id: "planet", kind: "school", name: "Reading Planet", same: true },
  { id: "pm", kind: "school", name: "PM Readers (PM Magenta is Pink)", same: true },
  { id: "riy", kind: "home", name: "Ladybird Read It Yourself", levels: [
    ["Level 0 (Beginner Reader)", "Red", "Pink to Yellow"], ["Level 1 (Early Reader)", "Blue", "Blue to Green"],
    ["Level 2 (Developing Reader)", "Green", "Green to Turquoise"], ["Level 3 (Confident Reader)", "Turquoise", "Orange to Gold"],
    ["Level 4 (Fluent Reader)", "Gold", "Purple to White"]] },
  { id: "rwo", kind: "home", name: "Read with Oxford", levels: [
    ["Stage 1: First steps", "Pink", "Lilac to Pink"], ["Stage 2: Early reader", "Red", "Red to Yellow"],
    ["Stage 3: Growing reader", "Blue", "Blue to Green"], ["Stage 4: Gaining confidence", "Orange", "Orange to Turquoise"],
    ["Stage 5: Becoming independent", "Purple", "Purple to Gold"], ["Stage 6: Independent reader", "Gold", "White to Brown"]] },
  { id: "usborne", kind: "home", name: "Usborne First Reading and Young Reading", levels: [
    ["First Reading Level 1", "Blue", "Blue to Orange"], ["First Reading Level 2", "Orange", "Orange to Turquoise"],
    ["First Reading Level 3", "Turquoise"], ["First Reading Level 4", "Turquoise", "Turquoise to Purple"],
    ["Young Reading or higher", "Gold", "Purple and above"]] }
];

/* Sound packs: 5 books, one sound each (or a small group for the very first sounds).
   Phases follow the usual order schools teach phonics in England. */
FLR.soundPacks = [
  { id: "p2", phase: "Phase 2", name: "First sounds", color: "#F2A0C0", sounds: ["s a t p", "i n m d", "g o c k ck", "e u r h b", "f ff l ll ss"] },
  { id: "p3a", phase: "Phase 3", name: "Two letters, one sound", color: "#FFC21A", sounds: ["ch", "sh", "th", "ng", "qu"] },
  { id: "p3b", phase: "Phase 3", name: "Long vowel sounds", color: "#FFC21A", sounds: ["ai", "ee", "igh", "oa", "oo"] },
  { id: "p3c", phase: "Phase 3", name: "More vowel sounds", color: "#FFC21A", sounds: ["ar", "or", "ur", "ow", "oi"] },
  { id: "p3d", phase: "Phase 3", name: "Sounds with r and more", color: "#FFC21A", sounds: ["ear", "air", "ure", "er", "oo (book)"] },
  { id: "p5a", phase: "Phase 5", name: "New spellings 1", color: "#1FB45A", sounds: ["ay", "ou", "ie", "ea", "oy"] },
  { id: "p5b", phase: "Phase 5", name: "New spellings 2", color: "#1FB45A", sounds: ["ir", "ue", "aw", "wh", "ph"] },
  { id: "p5c", phase: "Phase 5", name: "New spellings 3", color: "#1FB45A", sounds: ["ew", "oe", "au", "ey", "a-e"] },
  { id: "p5d", phase: "Phase 5", name: "Magic e", color: "#1FB45A", sounds: ["e-e", "i-e", "o-e", "u-e", "ow (snow)"] }
];

FLR.esc = function (s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
};
