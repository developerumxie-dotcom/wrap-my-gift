/* Wrap My Gift by Sadia — Gift Wrapping & Personalised Hampers in Raipur
 * Page logic: data lists (edit them to add or remove items), state and button actions.
 * The page markup is in index.html inside <script type="text/html" id="page-template">.
 */

/* ===== SITE SETTINGS — edit these ===== */
var SITE = {
  whatsapp: "917067176477",   // WhatsApp number with country code, digits only (e.g. 919876543210)
  instagram: "",   // e.g. "https://instagram.com/wrapmygiftbysadia" — leave empty to hide Instagram links
};

/* ===== DATA & LOGIC ===== */
var OCC = [
  { id: 'birthday', label: 'Birthdays', icon: 'M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1M2 21h20M7 8v3M12 8v3M17 8v3M7 4h.01M12 4h.01M17 4h.01' },
  { id: 'anniv', label: 'Anniversaries', icon: 'M4 15a5 5 0 1 0 10 0a5 5 0 1 0-10 0M10 15a5 5 0 1 0 10 0a5 5 0 1 0-10 0M9 5l1.5-2h3L15 5l-3 3z' },
  { id: 'wedding', label: 'Weddings', icon: 'M3 8h18v4H3zM12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5' },
  { id: 'baby', label: 'Baby Showers', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0' },
  { id: 'grad', label: 'Graduations', icon: 'M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 3 9 3 12 0v-5M22 10v6' },
  { id: 'festive', label: 'Festive Gifting', icon: 'M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2zM5 3v4M3 5h4M19 17v4M17 19h4' },
  { id: 'corp', label: 'Corporate Gifts', icon: 'M3 7h18v13H3zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18' },
  { id: 'just', label: 'Just Because', icon: 'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z' }
];
var HAMPERS = [
  { id: 'relax', name: 'Relax & Rejuvenate', tagline: 'SELF-CARE', desc: 'A calming self-care hamper.', img: 'img/wmg_h1.webp', occ: ['birthday', 'just', 'anniv'], items: ['Scented candle', 'Bath & body minis', 'Dried lavender', 'Soft hand towel', 'Handwritten card'] },
  { id: 'gourmet', name: 'The Gourmet Box', tagline: 'PREMIUM TREATS', desc: 'A deliciously premium treat.', img: 'img/wmg_h2.webp', occ: ['festive', 'corp', 'birthday'], items: ['Premium chocolates', 'Dry fruits', 'Cookies', 'Tea or coffee', 'Gift card'] },
  { id: 'romance', name: 'Romantic Indulgence', tagline: 'FOR TWO', desc: 'For your special someone.', img: 'img/wmg_h3.webp', occ: ['anniv', 'wedding', 'just'], items: ['Red roses', 'Fragrance', 'Chocolates', 'Keepsake box', 'Love note'] },
  { id: 'joy', name: 'Little Bundle of Joy', tagline: 'NEW ARRIVAL', desc: 'A sweet hamper for the new arrival.', img: 'img/wmg_h4.webp', occ: ['baby'], items: ['Soft teddy', 'Baby blanket', 'Baby-care minis', 'Keepsake card'] },
  { id: 'festive', name: 'Festive Treasures', tagline: 'CELEBRATION', desc: 'A golden basket for festivals and big days.', img: 'img/wmg_g4.webp', occ: ['festive', 'wedding', 'corp'], items: ['Festive treats', 'Décor keepsake', 'Candles', 'Dry fruits', 'Greeting card'] },
  { id: 'name', name: 'Name in Gold', tagline: 'PERSONALISED', desc: 'A luxe box finished with their name.', img: 'img/wmg_g6.webp', occ: ['grad', 'birthday', 'corp', 'just'], items: ['Name-printed gift box', 'Gifts of your choice', 'Satin ribbon', 'Message card'] }
];
var BUDGETS = ['Under ₹1,000', '₹1,000 – ₹2,500', '₹2,500 – ₹5,000', '₹5,000+'];
var EXTRAS = ['Chocolates', 'Fresh flowers', 'Scented candle', 'Mug', 'Skincare', 'Dry fruits', 'Soft toy', 'Photo frame', 'Fragrance', 'Greeting card'];
var WRAPS = [{ id: 'blush', label: 'Blush Pink' }, { id: 'burgundy', label: 'Burgundy Satin' }, { id: 'ivory', label: 'Ivory & Gold' }, { id: 'floral', label: 'Floral Print' }];
var GALLERY = [
  { title: 'Classic Satin Wrap', cat: 'wraps', img: 'img/wmg_g1.webp' },
  { title: 'Tulle Pouch Wrap', cat: 'wraps', img: 'img/wmg_g2.webp' },
  { title: 'Floral Print Box', cat: 'wraps', img: 'img/wmg_g3.webp' },
  { title: 'Golden Festive Basket', cat: 'hampers', img: 'img/wmg_g4.webp' },
  { title: 'Blush Bow Wrap', cat: 'wraps', img: 'img/wmg_g5.webp' },
  { title: 'Personalised Name Box', cat: 'personal', img: 'img/wmg_g6.webp' },
  { title: 'A Special Gift Hamper', cat: 'hampers', img: 'img/wmg_hero.webp' },
  { title: 'Stacked Gift Boxes', cat: 'wraps', img: 'img/wmg_idea.webp' }
];
var GTABS = [{ id: 'all', label: 'All' }, { id: 'wraps', label: 'Gift Wraps' }, { id: 'hampers', label: 'Hampers' }, { id: 'personal', label: 'Personalised' }];
var STEPS = [
  { num: '01', title: 'Share your need', sub: 'Tell us the occasion, idea or theme.', icon: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12zM8 12h.01M12 12h.01M16 12h.01' },
  { num: '02', title: 'We curate & design', sub: 'We create a custom gift or hamper for you.', icon: 'M3 8h18v4H3zM12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5' },
  { num: '03', title: 'Review & approve', sub: 'See the final look before we wrap.', icon: 'M3 5h18v14H3zM3 15l5-5 4 4 3-3 6 6M15 9h.01' },
  { num: '04', title: 'Pick up or deliver', sub: 'Collect from Raipur or get it delivered.', icon: 'M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 17V6h11v11M14 10h4l3 3v4h-2M9 17h6' }
];
var REVIEWS = [
  { name: 'Priya S.', text: '“Beautiful wrapping, thoughtful presentation and so much attention to detail! Highly recommended.”' },
  { name: 'Aditya M.', text: '“Got a customised hamper for our anniversary and it was just perfect! Elegant and very well curated.”' },
  { name: 'Neha R.', text: '“The best place in Raipur for unique and personalised gifting. Absolutely loved it!”' }
];
var FAQS = [
  { q: 'How early should I place my order?', a: 'For custom hampers, message us as early as you can so we have time to source and design. Simple gift wrapping can often be done sooner — just ask on WhatsApp.' },
  { q: 'Can I bring my own gift for wrapping?', a: 'Yes — drop your gift with us in Raipur, choose a wrap style, and we will finish it with ribbons, tags and a card.' },
  { q: 'Do you deliver outside Raipur?', a: 'We deliver across Raipur. For other cities, message us with the address and date and we will confirm options.' },
  { q: 'Do you take bulk or corporate orders?', a: 'Yes. Share the quantity, budget per gift and branding needs, and we will send you a curated proposal.' }
];

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { menu: false, occ: null, open: {}, bOcc: null, budget: null, extras: [], wrap: 'blush', name: '', msg: '', date: '', mode: 'Delivery', base: null, gtab: 'all', lb: -1, step: 0, rev: 0, faq: 0 };
    this.blank = { bOcc: null, budget: null, extras: [], wrap: 'blush', name: '', msg: '', date: '', mode: 'Delivery', base: null };
  }
  componentDidMount() {
    this.timer = setInterval(() => { this.setState((s) => ({ rev: (s.rev + 1) % REVIEWS.length })); }, 6000);
  }
  componentWillUnmount() { clearInterval(this.timer); }
  wa(text) {
    var n = String(this.props.whatsapp ?? '91XXXXXXXXXX').replace(/[^0-9]/g, '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
  }
  renderVals() {
    var s = this.state;
    var occLabelOf = (id) => { var o = OCC.find((x) => x.id === id); return o ? o.label : null; };
    var occasions = OCC.map((o) => ({
      ...o,
      on: s.occ === o.id, cls: s.occ === o.id ? 'on' : '',
      pick: () => this.setState({ occ: s.occ === o.id ? null : o.id, bOcc: o.id }),
      bon: s.bOcc === o.id, bcls: s.bOcc === o.id ? 'on' : '',
      bpick: () => this.setState({ bOcc: s.bOcc === o.id ? null : o.id })
    }));
    var shown = s.occ ? HAMPERS.filter((h) => h.occ.indexOf(s.occ) > -1) : HAMPERS;
    var hampers = shown.map((h) => ({
      ...h,
      open: !!s.open[h.id], chevCls: s.open[h.id] ? 'on' : '',
      toggle: () => this.setState((st) => ({ open: { ...st.open, [h.id]: !st.open[h.id] } })),
      customise: () => this.setState({ base: h.name, bOcc: s.bOcc || s.occ || h.occ[0], extras: [] }),
      wa: this.wa('Hi Wrap My Gift! I would like to know more about the "' + h.name + '" hamper.')
    }));
    var budgets = BUDGETS.map((b) => ({ label: b, on: s.budget === b, cls: s.budget === b ? 'on' : '', pick: () => this.setState({ budget: s.budget === b ? null : b }) }));
    var extras = EXTRAS.map((x) => { var on = s.extras.indexOf(x) > -1; return { label: x, on: on, cls: on ? 'on' : '', pick: () => this.setState((st) => ({ extras: on ? st.extras.filter((y) => y !== x) : st.extras.concat([x]) })) }; });
    var wraps = WRAPS.map((w) => ({ ...w, on: s.wrap === w.id, cls: s.wrap === w.id ? 'on' : '', pick: () => this.setState({ wrap: w.id }) }));
    var modes = ['Delivery', 'Pickup'].map((m) => ({ label: m === 'Pickup' ? 'Pick up in Raipur' : 'Deliver it', on: s.mode === m, cls: s.mode === m ? 'on' : '', pick: () => this.setState({ mode: m }) }));
    var wrapLabel = (WRAPS.find((w) => w.id === s.wrap) || {}).label || '—';
    var filled = [s.bOcc, s.budget, s.extras.length, s.wrap, s.name || s.msg, s.date].filter(Boolean).length;
    var fmtDate = s.date ? new Date(s.date + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Date not set';
    var lines = ['Hi Wrap My Gift! I would like a custom gift:'];
    if (s.base) lines.push('• Starting from: ' + s.base);
    lines.push('• Occasion: ' + (occLabelOf(s.bOcc) || 'Not decided'));
    lines.push('• Budget: ' + (s.budget || 'Flexible'));
    if (s.extras.length) lines.push('• Inside: ' + s.extras.join(', '));
    lines.push('• Wrap: ' + wrapLabel);
    if (s.name) lines.push('• Name: ' + s.name);
    if (s.msg) lines.push('• Card message: ' + s.msg);
    lines.push('• ' + (s.mode === 'Pickup' ? 'Pickup' : 'Delivery') + ': ' + fmtDate);
    var gl = s.gtab === 'all' ? GALLERY : GALLERY.filter((g) => g.cat === s.gtab);
    var gallery = gl.map((g, i) => ({ ...g, open: () => this.setState({ lb: i }) }));
    var lbOpen = s.lb > -1 && s.lb < gl.length;
    var go = (d) => () => this.setState((st) => ({ lb: (st.lb + d + gl.length) % gl.length }));
    return {
      menuOpen: s.menu,
      toggleMenu: () => this.setState({ menu: !s.menu }),
      closeMenu: () => this.setState({ menu: false }),
      waGeneral: this.wa('Hi Wrap My Gift! I would like to place a gift order.'),
      igUrl: this.props.instagram || '#', hasIg: !!this.props.instagram,
      occasions: occasions,
      hasOcc: !!s.occ,
      clearOcc: () => this.setState({ occ: null }),
      hamperCaption: s.occ ? 'Showing ' + shown.length + ' hamper' + (shown.length === 1 ? '' : 's') + ' for ' + occLabelOf(s.occ) + '.' : 'Thoughtfully put together for every mood and moment.',
      hampers: hampers,
      budgets: budgets, extras: extras, wraps: wraps, modes: modes,
      wrapLabel: wrapLabel,
      name: s.name, msg: s.msg, date: s.date,
      setName: (e) => this.setState({ name: e.target.value }),
      setMsg: (e) => this.setState({ msg: e.target.value.slice(0, 150) }),
      setDate: (e) => this.setState({ date: e.target.value }),
      msgCount: s.msg.length,
      hasMsg: s.msg.trim().length > 0,
      progressText: filled + ' of 6 details',
      progressPct: Math.round(filled / 6 * 100) + '%',
      baseLabel: s.base || 'Fully custom',
      occLabel: occLabelOf(s.bOcc) || 'Choose one',
      budgetLabel: s.budget || 'Flexible',
      extrasLabel: s.extras.length ? s.extras.join(', ') : 'Our picks',
      nameLabel: s.name || '—',
      modeLabel: s.mode === 'Pickup' ? 'Pickup' : 'Delivery',
      dateLabel: fmtDate,
      waBuilder: this.wa(lines.join('\n')),
      resetBuilder: () => this.setState({ ...this.blank, extras: [] }),
      gtabs: GTABS.map((t) => ({ ...t, on: s.gtab === t.id, cls: s.gtab === t.id ? 'on' : '', pick: () => this.setState({ gtab: t.id, lb: -1 }) })),
      gallery: gallery,
      lbOpen: lbOpen,
      lbItem: lbOpen ? gl[s.lb] : GALLERY[0],
      lbCounter: (s.lb + 1) + ' / ' + gl.length,
      lbPrev: go(-1), lbNext: go(1),
      closeLb: () => this.setState({ lb: -1 }),
      stop: (e) => e.stopPropagation(),
      steps: STEPS.map((st, i) => ({ ...st, cls: s.step === i ? 'on' : '', pick: () => this.setState({ step: i }) })),
      review: REVIEWS[s.rev],
      waReview: this.wa('Hi Wrap My Gift! I wanted to share my experience:'),
      reviewDots: REVIEWS.map((r, i) => ({ n: i + 1, cls: s.rev === i ? 'on' : '', pick: () => this.setState({ rev: i }) })),
      prevReview: () => this.setState({ rev: (s.rev + REVIEWS.length - 1) % REVIEWS.length }),
      nextReview: () => this.setState({ rev: (s.rev + 1) % REVIEWS.length }),
      faqs: FAQS.map((f, i) => ({ ...f, open: s.faq === i, cls: s.faq === i ? 'on' : '', toggle: () => this.setState({ faq: s.faq === i ? -1 : i }) }))
    };
  }
}

/* ===== START THE PAGE ===== */
DC.mount(Component, SITE);
