export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  location: string;
  piece: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'They didn’t just deliver furniture. They gave us the room we had been trying to describe for two years. The table has already survived three birthdays and a hundred Sunday lunches.',
    author: 'Adaeze & Tunde O.',
    role: 'Private clients',
    location: 'Ikoyi, Lagos',
    piece: 'Emi Dining Table · Bask Sideboard',
  },
  {
    quote:
      'The fluted walnut wall is now the first thing every guest touches. It made our penthouse feel like a home rather than a glass box with a view.',
    author: 'Kelechi & Ifeoma N.',
    role: 'Penthouse owners',
    location: 'Lekki Phase 1',
    piece: 'Skyline Media Wall',
  },
  {
    quote:
      'Guests photograph the reception desk before they photograph the view. Iroko worked alongside our contractors, hit every milestone and became the signature of the hotel.',
    author: 'General Manager',
    role: 'Boutique hotel',
    location: 'Victoria Island',
    piece: 'Eko House Lobby',
  },
  {
    quote:
      'What impressed me most was the honesty. They talked us out of a more expensive timber because another species suited our room better. The desk is flawless.',
    author: 'Segun F.',
    role: 'Founder',
    location: 'Ikeja GRA',
    piece: 'Sege Desk · Oja Shelving',
  },
  {
    quote:
      'From the first sketch to the final coat of oil, every question was answered the same day. The wardrobe looks like it grew with the house. We would hire them again tomorrow.',
    author: 'Dr. Zainab & Musa B.',
    role: 'Private clients',
    location: 'Maitama, Abuja',
    piece: 'Iwe Wardrobe · Ala Bed',
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: 'How much does a bespoke piece cost?',
    answer:
      'Every piece is made to order, so every quote is specific. Our collection pieces start from ₦385,000 for a side table and ₦1,850,000 for a live-edge dining table. As a rule of thumb, a fully fitted dining room or study typically lands between ₦4m and ₦12m, and larger architectural joinery is quoted per project. After your brief we send a written range before any deposit is requested.',
  },
  {
    question: 'How long will my piece take?',
    answer:
      'Lead times depend on scope: small pieces take 2–4 weeks, dining tables and storage 4–7 weeks, and full rooms or fitted joinery 8–12 weeks. Once your deposit is paid and timber is allocated, we send a build calendar with milestones and photos from the workshop.',
  },
  {
    question: 'Do you work outside Lagos?',
    answer:
      'Yes. We deliver across Nigeria — we have completed projects in Abuja, Port Harcourt and Ibadan — and we have shipped smaller pieces internationally. Delivery and installation costs outside Lagos are quoted separately. For international orders we crate pieces professionally and can advise on customs.',
  },
  {
    question: 'What timber do you use, and is it sustainable?',
    answer:
      'Our house timber is iroko, bought mostly from family-run mills in Ondo and Osun that we visit regularly. We also work with African walnut, sapele mahogany, teak, European oak, olive ash and ebonised oak. Where certification (FSC/PEFC) exists we buy it; where it does not, we still require proof of legal origin and replanting commitments. Every piece comes with a timber card naming species, origin and moisture content.',
  },
  {
    question: 'How do I pay, and is my deposit protected?',
    answer:
      'We take a 50% deposit to book your slot and allocate timber, with the balance due before delivery. Payment is by bank transfer to our registered business account, and you receive a written specification, a fixed quote and a receipt for every payment. We never ask for payment through social media.',
  },
  {
    question: 'Can I see and touch the timber before you build?',
    answer:
      'Absolutely. You can book a free Studio & Material Consultation at our Ogudu workshop, where you can handle all seven species and our finish boards, or we can mail a sample box to you anywhere in Nigeria. Video consultations work well too — we walk the camera through the grades and finishes.',
  },
  {
    question: 'What does the 36-month guarantee cover?',
    answer:
      'It covers structural integrity and workmanship: joints, frames, legs, hardware installation and finish failure under normal indoor use. It does not cover accidental damage, misuse, extreme exposure (flooding, open flame) or normal wear, which we are happy to repair for a fee. If something goes wrong because of our work, we fix it.',
  },
  {
    question: 'Do you offer a trade or interior designer programme?',
    answer:
      'Yes. Interior designers, architects, developers and hospitality buyers get trade pricing, priority scheduling, a dedicated project contact and specification support. Mention “trade” in your brief or choose Trade as your project type on the commission form.',
  },
];

export type ProcessStep = { number: string; title: string; body: string; duration: string };

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Brief & conversation',
    body: 'Share a few words about the room, the piece and how you want to live with it. Use our Design Studio or the commission form, or simply write to us. A designer reviews every brief within two working days.',
    duration: 'Days 1–3',
  },
  {
    number: '02',
    title: 'Timber, samples & proposal',
    body: 'We meet in the workshop, at your home or on a video call to look at timber samples and finishes. You receive a written specification, a fixed quote and a visual direction before any deposit.',
    duration: 'Week 1',
  },
  {
    number: '03',
    title: 'Drawings & sign-off',
    body: 'Once the direction is settled, we produce measured drawings and agree every detail — dimensions, joinery, hardware and finish. Your 50% deposit books the slot and releases your timber.',
    duration: 'Week 2',
  },
  {
    number: '04',
    title: 'At the bench',
    body: 'Your piece is cut, joined, shaped and finished by hand in Ogudu. You receive workshop photos at key milestones and can visit by appointment to see it take shape.',
    duration: 'Weeks 2–10',
  },
  {
    number: '05',
    title: 'Delivery, install & aftercare',
    body: 'We deliver, install and style the piece in your room, walk you through its care and leave you a care card and timber card. The 36-month structural guarantee begins on install day.',
    duration: 'Install day',
  },
];

export type Value = { title: string; body: string };

export const values: Value[] = [
  {
    title: 'Timber with a passport',
    body: 'Every piece can tell you where its tree stood, how it was dried and who cut it. Traceability is not paperwork here — it is a matter of pride.',
  },
  {
    title: 'Joinery you never see',
    body: 'Hand-cut mortise-and-tenon joints, dovetailed drawers and draw-bored pegs. We build for the day, decades from now, when the piece needs to be tightened rather than replaced.',
  },
  {
    title: 'Made for this climate',
    body: 'We dry, finish and test every piece for Lagos humidity and harmattan dryness. What survives here will survive anywhere.',
  },
  {
    title: 'One workshop, one team',
    body: 'No outsourcing, no mystery subcontractors. Designers, joiners, finishers and installers all work under one roof in Ogudu and know your piece by name.',
  },
];

export type TeamRole = { title: string; count: string; body: string };

export const teamRoles: TeamRole[] = [
  {
    title: 'Design studio',
    count: '3 designers',
    body: 'Draws every commission, sources finishes, and translates a client’s words into a buildable, beautiful piece.',
  },
  {
    title: 'Joinery bench',
    count: '7 makers',
    body: 'Cuts, shapes and assembles by hand. Apprentices train for three years alongside a master joiner before working solo on client pieces.',
  },
  {
    title: 'Finishing room',
    count: '2 finishers',
    body: 'Oiling, waxing, ebonising and lacquering. The finishing room is where the timber earns its final colour and feel.',
  },
  {
    title: 'Install & care',
    count: '2-person crew',
    body: 'Delivers, installs and styles every piece — then returns for aftercare visits and the occasional wax refresh.',
  },
];

export type Milestone = { year: string; title: string; body: string };

export const milestones: Milestone[] = [
  {
    year: '2014',
    title: 'A bench in Ogudu',
    body: 'Adeyemi Ogunlana starts taking commissions from a single bench in his father’s old carpentry shed, building one dining table at a time.',
  },
  {
    year: '2017',
    title: 'The first full home',
    body: 'A family in Ikoyi commissions a whole apartment, and the studio grows to four makers. The Ogudu workshop takes its current shape.',
  },
  {
    year: '2020',
    title: 'Training the next bench',
    body: 'The Iroko Apprentice Programme launches — a paid three-year path for young Lagos makers, with a guaranteed position for every graduate.',
  },
  {
    year: '2023',
    title: 'Hotel work begins',
    body: 'Hospitality projects arrive, demanding contract-grade joinery and project management. The studio adds a dedicated finishing room.',
  },
  {
    year: '2026',
    title: 'Twelve years at the bench',
    body: 'A team of fourteen, nearly five hundred pieces delivered, and a collection of twelve designs that can be resized, re-timbered and reimagined for any room.',
  },
];

export const trustLogos = ['Eko House Hotels', 'Ikoyi Residences', 'Maitama Living', 'Lagos Design Week', 'The Founders’ Club', 'Ondo Hardwood Co.'];
