// Everything you can change on the site. Save, then refresh the page.
window.SHOP = {
  isConcept: true,        // shows the "design concept" label. Remove only with the shop's approval.
  whatsapp: '',           // the shop's WhatsApp number once they agree, e.g. '919876543210'. Empty: WhatsApp asks who to send to.

  // Rupees per gram. These are from the shop's old website on the date below. Update them with the shop's own rate.
  rate: { date: '7 May 2026', isSample: true, gold24: 15550, gold22: 13536, silver: 258 },

  budgets: ['Under ₹15K', '₹15K to ₹30K', '₹30K to ₹75K', 'Above ₹75K'],
  // budget: 0 to 3, matching the list above. model, colour and stone choose the 3D piece.
  designs: [
    { name: 'Ruby-red studs', budget: 0, metal: 'Silver', model: 'studs', colour: 'white', stone: 'ruby' },
    { name: 'Blue halo pendant', budget: 0, metal: 'Silver', model: 'pendant', colour: 'white', stone: 'sapphire' },
    { name: 'Pearl jhumka', budget: 0, metal: 'Gold-plated silver', model: 'jhumka', colour: 'yellow', stone: 'ruby' },
    { name: 'Signet ring', budget: 0, metal: 'Silver', model: 'signet', colour: 'white', stone: 'diamond' },
    { name: 'Emerald pendant', budget: 1, metal: '18K gold', model: 'pendant', colour: 'yellow', stone: 'emerald' },
    { name: 'Halo studs', budget: 1, metal: '18K rose gold', model: 'studs', colour: 'rose', stone: 'diamond' },
    { name: 'Sapphire halo ring', budget: 1, metal: '18K white gold', model: 'halo', colour: 'white', stone: 'sapphire' },
    { name: 'Ruby pendant', budget: 1, metal: '18K rose gold', model: 'pendant', colour: 'rose', stone: 'ruby' },
    { name: 'Six-prong solitaire', budget: 2, metal: '18K gold', model: 'solitaire', colour: 'yellow', stone: 'diamond' },
    { name: 'Seven-stone band', budget: 2, metal: '18K gold', model: 'gents', colour: 'yellow', stone: 'diamond' },
    { name: 'Eternity band', budget: 2, metal: '18K rose gold', model: 'eternity', colour: 'rose', stone: 'diamond' },
    { name: 'Emerald-cut solitaire', budget: 2, metal: '18K white gold', model: 'step', colour: 'white', stone: 'diamond' },
    { name: 'Diamond mangalsutra', budget: 3, metal: '22K gold', model: 'mangalsutra', colour: 'yellow', stone: 'diamond' },
    { name: 'Set of five bangles', budget: 3, metal: '22K gold', model: 'bangles', colour: 'yellow', stone: 'diamond' },
    { name: 'Emerald choker', budget: 3, metal: '22K gold', model: 'choker', colour: 'yellow', stone: 'emerald' },
    { name: 'Diamond necklace', budget: 3, metal: '18K white gold', model: 'line', colour: 'white', stone: 'diamond' },
  ],

  showrooms: [
    { name: 'Ghod Dod Road', since: 'On this road since 2012', address: '2, Dream Business House, opposite Kotak Bank, Ghod Dod Road, Surat', phones: ['+91 261 2662202', '+91 80006 62202'] },
    { name: 'Varachha', since: 'Since 2017', address: '54, Harirambapa Nagar, opposite New Sakti Vijay Society, Varachha, Surat', phones: ['+91 261 2562202', '+91 95375 52202'] },
    { name: 'Katargam', since: 'Since 2018', address: '57-58, Navjeewan Society, Dabholi Char Rasta, opposite Varachha Bank, Katargam, Surat', phones: ['+91 261 2522202', '+91 90816 22202'] },
  ],
};
