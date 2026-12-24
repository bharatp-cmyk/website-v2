/* BFSI PAGE: everything that changes lives here. The small live pictures are in scenes.js. */
window.PAGE = {
  ask: 'Ask Us',
  first: ['capture', 'reconcile', 'anomaly'],      /* tapped by themselves when the page opens */
  steps: [
    { tab: 'Choose', title: 'Fix What Slows Your Payments', text: 'Experienced specialists in banking, insurance and financial services. Tap what you need.', button: 'Run a Payment' },
    { tab: 'Watch', title: 'Now Watch One Payment Go Through', text: 'Tap any step to see it again.', button: 'Get a POC Demo' }
  ],
  /* [id, icon, name, one line, picture, words used in the picture] */
  solutions: [
    ['capture', 'inbox', 'Intelligent Capture', 'Any format, from any channel, read into one clean record.', 'gather', { from: ['Email', 'PDF', 'Spreadsheet', 'Paper Scan'], to: 'One Clean Record' }],
    ['validate', 'checks', 'Automated Validation', 'Missing details are found before the payment moves.', 'fields', { rows: ['Payer', 'Invoice', 'Bank Details', 'Amount'], odd: 2, was: 'Missing', done: 'Ready to Pay' }],
    ['enrich', 'link', 'Smart Enrichment', 'Your systems fill in what the payment does not say.', 'hub', { from: ['CRM', 'ERP', 'Registry'], to: 'Complete Payment' }],
    ['route', 'route', 'Gateway Routing', 'If one gateway is busy, the payment takes a better one.', 'routes', { from: 'Payment', paths: ['Busy', 'Best Route', 'Available'], to: 'Bank' }],
    ['authorize', 'shield', 'Authorization', 'The card network and the bank say yes, in the right order.', 'flow', { nodes: ['Payment', 'Card Network', 'Bank', 'Approved'] }],
    ['price', 'tag', 'Pricing', 'Your rules choose the right price for every transaction.', 'hub', { from: ['Volume', 'Card Type', 'Region'], to: 'Right Price' }],
    ['post', 'swap', 'Transaction Posting', 'Every transaction reaches the ledger, once and correctly.', 'flow', { nodes: ['Payment', 'Checked', 'Ledger', 'Recorded'] }],
    ['exception', 'retry', 'Exception Handling', 'A failed payment is retried, and your team knows why.', 'flow', { nodes: ['Payment', 'Failed', 'Retry', 'Cleared'], bad: 1 }],
    ['settle', 'coins', 'Settlement', 'Payments from every method are cleared and settled together.', 'gather', { from: ['Card', 'Bank Transfer', 'Wallet', 'Check'], to: 'Settled Together' }],
    ['reconcile', 'scale', 'Reconciliation', 'Records from both sides pair up, and the odd one stands out.', 'match', { left: 'Your Records', right: 'Bank File', odd: 'Needs a Look' }],
    ['report', 'chart', 'Reporting and Insights', 'One dashboard, with a trail behind every figure.', 'chart', { done: 'Always Up to Date' }],
    ['bill', 'bill', 'Billing', 'Clear invoices with the right charges on them.', 'fields', { rows: ['Service', 'Usage', 'Charges', 'Tax'], odd: 2, was: 'Wrong Rate', done: 'Invoice Ready' }],
    ['govern', 'policy', 'Governance and Compliance', 'Every rule is checked, and every approval is on record.', 'fields', { rows: ['Policy', 'Approval', 'Limits', 'Audit Trail'], odd: 1, was: 'Waiting', done: 'Compliant' }],
    ['secure', 'lock', 'Security and Encryption', 'Sensitive details stay hidden, wherever they travel.', 'lock', { rows: ['Card Holder', 'Bank Account', 'Address'], done: 'Protected' }],
    ['anomaly', 'alert', 'Anomaly Detection', 'The payment that does not belong is spotted and held.', 'watch', { found: 'Held for Review' }],
    ['ops', 'pulse', 'Ops Intelligence', 'Your team sees trouble forming before customers do.', 'board', { found: 'Issue Spotted Early' }]
  ],
  next: 'Next',
  prev: 'Back',
  start: 'Payment Request',
  end: 'Settled and Reconciled',
  /* the globe, shown when the page opens and again at the end: name, latitude, longitude */
  globe: { title: 'Payments, Wherever You Work', text: 'Teams in India, the United States and Australia.', places: [['India', 12.97, 77.59], ['United States', 41.76, -88.32], ['Australia', -37.65, 145.03]] },
  clientsTitle: 'We Have Worked With',
  clients: [['boost-payment-solutions', 'Boost Payment Solutions'], ['passport', 'Passport'], ['muthoot-fincorp', 'Muthoot Fincorp'], ['bharat-financial-inclusion', 'Bharat Financial Inclusion']],
  form: { title: 'Get a POC Demo', text: 'Leave your work email, and we will show you how this could work for you.', email: 'Work Email', question: 'What would you like to see?', button: 'Request My Demo', back: 'Back', need: 'I would like to see: ', missing: 'Please add your work email so we can reply.', note: 'This form is not connected yet, so nothing was sent.' }
};
