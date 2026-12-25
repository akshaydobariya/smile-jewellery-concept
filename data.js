// Everything you can change on the site. Save, then refresh the page.
window.SHOP = {
  whatsapp: '',   // the shop's WhatsApp number once they agree, e.g. '919876543210'. Empty: WhatsApp asks who to send to.

  // Rupees per gram, from the shop's old website on this date. Replace with the shop's own rate.
  rate: { date: '7 May 2026', gold24: 15550, gold22: 13536, silver: 258 },

  budgets: ['Under ₹15K', '₹15K to ₹30K', '₹30K to ₹75K', 'Above ₹75K'],
  types: [
    { name: 'Rings', image: 'solitaire', arch: '#a8104f' },
    { name: 'Earrings', image: 'jhumka-a', arch: '#00574f' },
    { name: 'Necklaces', image: 'choker-emerald', arch: '#5b1a6e' },
    { name: 'Bangles', image: 'bangles', arch: '#a8104f' },
    { name: 'Mangalsutra', image: 'mangalsutra', arch: '#f0a300', dark: true },
    { name: 'Coins', image: 'coin', arch: '#5b1a6e' },
  ],

  // Sample designs. budget: 0 to 3, matching the list above. image: a file in images/. words: extra words the search finds.
  // model, colour and stone choose the 3D piece in the product window.
  designs: [
    { name: 'Emerald choker', type: 'Necklaces', budget: 3, metal: '22K gold', image: 'choker-emerald', model: 'choker', colour: 'yellow', stone: 'emerald', words: 'wedding bridal set green haar' },
    { name: 'Pearl jhumka', type: 'Earrings', budget: 0, metal: 'Silver, gold-plated', image: 'jhumka-a', model: 'jhumka', colour: 'yellow', stone: 'ruby', words: 'jhumki red traditional' },
    { name: 'Set of five bangles', type: 'Bangles', budget: 3, metal: '22K gold', image: 'bangles', model: 'bangles', colour: 'yellow', stone: 'diamond', words: 'bangdi kangan wedding' },
    { name: 'Six-prong solitaire', type: 'Rings', budget: 2, metal: '18K gold', image: 'solitaire', model: 'solitaire', colour: 'yellow', stone: 'diamond', words: 'engagement diamond' },
    { name: 'Diamond mangalsutra', type: 'Mangalsutra', budget: 3, metal: '22K gold', image: 'mangalsutra', model: 'mangalsutra', colour: 'yellow', stone: 'diamond', words: 'black beads wedding' },
    { name: 'Emerald pendant', type: 'Necklaces', budget: 1, metal: '18K gold', image: 'pendant-emerald', model: 'pendant', colour: 'yellow', stone: 'emerald', words: 'green chain daily' },
    { name: 'Sapphire halo ring', type: 'Rings', budget: 1, metal: '18K white gold', image: 'halo', model: 'halo', colour: 'white', stone: 'sapphire', words: 'blue engagement' },
    { name: 'Halo studs', type: 'Earrings', budget: 1, metal: '18K rose gold', image: 'studs-rose', model: 'studs', colour: 'rose', stone: 'diamond', words: 'tops daily diamond' },
    { name: 'Diamond necklace', type: 'Necklaces', budget: 3, metal: '18K white gold', image: 'line', model: 'line', colour: 'white', stone: 'diamond', words: 'wedding set haar' },
    { name: 'Emerald-cut solitaire', type: 'Rings', budget: 2, metal: '18K white gold', image: 'step', model: 'step', colour: 'white', stone: 'diamond', words: 'engagement diamond' },
    { name: 'Smile coin', type: 'Coins', budget: 0, metal: 'Silver, gold-plated', image: 'coin', model: 'coin', colour: 'yellow', stone: 'diamond', words: 'gift dhanteras' },
    { name: 'Ruby pendant', type: 'Necklaces', budget: 1, metal: '18K gold', image: 'pendant-ruby', model: 'pendant', colour: 'yellow', stone: 'ruby', words: 'red chain daily' },
    { name: 'Eternity band', type: 'Rings', budget: 2, metal: '18K rose gold', image: 'eternity', model: 'eternity', colour: 'rose', stone: 'diamond', words: 'anniversary diamond' },
    { name: 'Ruby-red studs', type: 'Earrings', budget: 0, metal: 'Silver', image: 'studs-ruby', model: 'studs', colour: 'white', stone: 'ruby', words: 'tops daily gift' },
    { name: 'Seven-stone band', type: 'Rings', budget: 2, metal: '18K gold', image: 'gents', model: 'gents', colour: 'yellow', stone: 'diamond', words: 'men gents diamond' },
    { name: 'Signet ring', type: 'Rings', budget: 0, metal: 'Silver', image: 'signet', model: 'signet', colour: 'white', stone: 'diamond', words: 'men gents' },
  ],

  showrooms: [
    { name: 'Ghod Dod Road', address: '2, Dream Business House, opposite Kotak Bank', phone: '+91 80006 62202' },
    { name: 'Varachha', address: '54, Harirambapa Nagar, opposite New Sakti Vijay Society', phone: '+91 95375 52202' },
    { name: 'Katargam', address: '57-58, Navjeewan Society, Dabholi Char Rasta', phone: '+91 90816 22202' },
  ],
};
