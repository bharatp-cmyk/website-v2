/* EVERYTHING THAT CHANGES LIVES HERE: words, sectors, prices and the form. Layout is in story.css, behaviour in story.js. */
window.STORY = {
  open: { title: 'Meena Has Turmeric to Sell. Help Her Find the Right Buyer.', text: 'Follow her from a bowl of turmeric to the right buyer, with her coach and her programme beside her.', button: 'Start Her Story' },
  roles: [
    { id: 'her', name: 'Meena', job: 'Entrepreneur' },
    { id: 'coach', name: 'Rekha', job: 'Coach' },
    { id: 'head', name: 'You', job: 'Programme Head' }
  ],
  /* Statements told in big text. Meena's part has two before her phone appears.
     "doubts" float around her. "alert" is what shows on the phone before the app opens. */
  tell: {
    made: { title: 'Meena Has Made 40 kg of Turmeric', text: 'She washed it, sliced it, dried it and ground it herself.', then: 'Now she needs to sell it.', go: 'Continue' },
    problem: { title: 'But Where Does She Sell It?', text: 'The village store is close, but the city buyer is 110 km away. And there are 20 different people and offices to deal with.', then: 'She does not know where to begin.', go: 'What Does She Do?', doubts: ['Who will buy it?', 'What is a fair price?', 'How do I send it?', 'Who can I ask?'] },
    her: { title: 'Then She Hears About One App', text: 'Buyers, finance, lessons and a coach, all in one place.', then: 'She decides to try it.' },
    coach: { title: 'Rekha Is Meena’s Coach', text: 'She supports 20 women, spread across the hills.', then: 'Meena has just sent her something.', alert: ['Meena', 'Is my label right?', 'her'] },
    head: { title: 'You Run the Programme', text: '400 women have joined. You have one question: is it working?', then: 'Today’s results are in.', alert: ['Programme', 'Today’s results are ready', 'head'] }
  },
  /* The closing screen, after the story ends. */
  finale: { title: 'That Was Meena’s Story. What Is Yours?', text: 'Every programme has its own Meena. Tell us who you serve, and we will show you what their story could look like.', button: 'Tell Us Your Story', again: 'Watch Again' },
  /* The story, one row per moment.
     note = the storyteller, who tells the visitor what is happening.  me = what the person on the phone is thinking.  tap = the button.
     "id" links each row to its phone screen and web screen in story.js. */
  moments: [
    { id: 'made', role: 'her' },
    { id: 'problem', role: 'her' },
    { id: 'intro', role: 'her' },
    { id: 'item', role: 'her', me: 'Let me add my turmeric first.', note: 'Meena puts her turmeric in the app, so that others can find it.', tap: 'List My Turmeric' },
    { id: 'home', role: 'her', me: 'Everyone is here!', note: 'Her listing is live. The people she was chasing are now connected to her.', tap: 'Find Me a Buyer' },
    { id: 'offers', role: 'her', me: 'Which one leaves me the most?', note: 'Three buyers answer Meena. Sharing a vehicle could change the best price.', tap: 'Share a Vehicle' },
    { id: 'share', role: 'her', me: 'The city is worth it now.', note: 'Meena keeps ₹1,733 more. Then she notices that some of her powder is damp.', tap: 'Ask With a Photo' },
    { id: 'ask', role: 'her', me: 'Let me show them.', note: 'The answer comes from an approved lesson, and is read aloud to her.', tap: 'Book Me an Adviser' },
    { id: 'adviser', role: 'her', me: 'Thursday works for me.', note: 'Meena has help, without leaving her village. Someone else is looking out for her too.', tap: 'Meet Her Coach' },
    { id: 'intro', role: 'coach' },
    { id: 'list', role: 'coach', me: 'Who needs me first?', note: 'Rekha’s women live far apart. On one screen, she sees who needs her today.', tap: 'Open Meena’s Label' },
    { id: 'label', role: 'coach', me: 'The batch number is missing.', note: 'Rekha spots the gap before Meena prints her labels.', tap: 'Send My Reply' },
    { id: 'helped', role: 'coach', me: 'Sunita is next.', note: 'Meena has her answer in time, and Rekha never had to travel.', tap: 'Meet the Programme Head' },
    { id: 'intro', role: 'head' },
    { id: 'results', role: 'head', me: 'So, is it working?', note: 'Every dot is a woman in the programme. What Meena and Rekha just did is already counted.', tap: 'Show Me Who Is Stuck' },
    { id: 'gap', role: 'head', me: 'Now I know where to act.', note: '120 women have a plan, but no buyer, lender or supplier yet. Now you know where to help first.' },
    { id: 'finale', role: 'head' }
  ],
  ecosystem: 'Meena Can Now Reach the Whole Ecosystem',
  /* the 20 people and offices she has to deal with, in groups of four */
  around: [
    ['Markets', '#0751ff', ['Village store', 'Town shop', 'Wholesaler', 'Online market']],
    ['Finance', '#9966ff', ['Bank', 'Group fund', 'Insurance', 'Digital payments']],
    ['Approvals', '#0b8fc0', ['Registration', 'Food testing', 'Labelling', 'Schemes']],
    ['Experts', '#4a3fd6', ['Adviser', 'Trainer', 'Technician', 'Coach']],
    ['Supplies', '#0a8a8a', ['Packaging', 'Transport', 'Storage', 'Raw material']]
  ],
  buyers: [
    { name: 'Village store', km: 12, alone: 10100, shared: 10300, x: 34, y: 26 },
    { name: 'Town spice shop', km: 45, alone: 10700, shared: 11300, x: 58, y: 77 },
    { name: 'City wholesaler', km: 110, alone: 10100, shared: 12433, x: 82, y: 30 }
  ],
  next: 'Next',   /* phones: the button under each big picture */
  ask: 'Ask Us',
  end: { title: 'Tell Us About Your Programme', text: 'Who do you serve, and where do they get stuck? Share a few details and we will reply.', question: 'What would you like to know from us?', button: 'Send', back: 'Back', note: 'This form is not connected yet, so nothing was sent.' }
};
