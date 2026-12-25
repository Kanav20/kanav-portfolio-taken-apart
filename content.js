import phone from './figures/phone.js'; import cafe from './figures/cafe.js'; import stall from './figures/stall.js'; import desk from './figures/desk.js';
import brush from './figures/brush.js'; import building from './figures/building.js'; import booth from './figures/booth.js'; import paddle from './figures/paddle.js';
// WORK: the four big ones. CASES: shorter projects. Every part is a chapter: p lists the pieces of the drawing it covers,
// why = the problem, did = what was done, got = what changed. img: [file, alt, caption, shape]
export const WORK = [
  {
    id: 'parveen', fig: building, name: 'Parveen & Company', thing: 'the building', when: 'Sales, marketing and operations, October 2022 to July 2026',
    result: 'For decades, you could only buy from us if somebody introduced you. I changed that.',
    open: ['My family has supplied fabric to garment makers and export houses in Delhi since 1978. The product was good and the reputation was better. But a buyer who had never heard of us had no way to find us, and a buyer who had could still wait too long for an answer.', 'I spent nearly four years on both problems.'],
    facts: ['2.5x more qualified leads a month', 'Samples out in a third less time', '50+ new fabric lines', 'Internal escalations down by about half'],
    parts: [
      { n: 'Getting found', p: [0], s: 'A front door for buyers who didn’t know us.', why: 'Every new customer came through an old one. There was no website, no search listing and no record of who had asked for what.', did: ['I built the first website, the search listing and a CRM, then added outreach on top.', 'I also tested ads with ₹57,000. About one person in ten clicked, which looked like a win. Then I worked out what each actual customer would cost us, stopped the ads and moved the money to search and exhibitions.'], got: 'Qualified leads a month went up 2.5x, and the business stopped depending on who happened to mention us.', img: ['parveen-hero', 'The contact page of the Parveen and Company website', 'The page where bulk enquiries come in', 'wide'] },
      { n: 'Answering faster', p: [2, 3], s: 'Samples in a third less time.', why: 'Garment makers buy with their hands. Until the sample arrives there is no order, and the first good sample on the table has a head start.', did: ['I followed enquiries from the first call to the order and wrote down where they sat waiting. Each stage got a process and a next step, and field visits and follow-ups were reviewed every week.'], got: 'Samples went out in a third less time, and about 15% more of them turned into orders.' },
      { n: 'One name per job', p: [1], s: 'The hardest change to get accepted.', why: 'When a job belongs to everyone, the customer hears three answers or none. In a family business it is also the most awkward thing to bring up.', did: ['I redrew who was responsible for what, and tied incentives to it, so each problem had one owner. Of everything I changed here, this took the most persuading.'], got: 'Internal escalations fell by about half.' },
      { n: 'Stocking what they asked for', p: [4], s: '50+ fabrics buyers had asked for.', why: 'Buyers kept asking for things we did not carry. We said no, the conversation ended, and nobody wrote it down.', did: ['I started writing it down. The list of things we had said no to became the plan for what to stock next.', 'Export buyers were asking for certified organic textiles too, so I led our GOTS certification, from sourcing through to paperwork.'], got: 'More than 50 new lines, with demand proven before we bought them, and a way in to export buyers who need the certificate.', img: ['parveen-1', 'The Parveen and Company showroom with shelves on both sides', 'The showroom', 'wide'] },
      { n: 'Going to the buyer', p: [5], s: 'Bharat Tex, our first trade show.', why: 'In all those years, the company had never stood in a hall full of people who had not heard of it.', did: ['For Bharat Tex 2025 I took charge of the stall, the brochure, the invitations beforehand and the calls afterwards.'], got: 'Three days, 40 leads. About a quarter moved forward into real sales conversations.', booth: true, img: ['bharat-tex-hero', 'Three people at the Parveen and Company stall under its lit sign', 'Bharat Tex 2025. I’m on the left', 'wide'] },
    ],
    end: ['The company still runs on trust. It is just no longer limited to the people who already trust it.'],
    took: 'Customers tell you what to fix. Most businesses hear it and never write it down.',
  },
  {
    id: 'adult-money', pal: 'adult', fig: stall, name: 'Adult Money', thing: 'a market stall', when: 'Co-founder, started July 2026', video: 'adult-money', alt: 'Salary credited. A camera, a popcorn maker and a duck roll past, land on a market stall, and the Adult Money logo builds itself.',
    result: 'A shop for things nobody needs and everybody picks up.',
    open: ['Your first few salaries are the first money you can waste without asking anyone. We built a shop for that moment: small, odd, affordable things for people of 22 to 30.', 'I looked after the products, the store and the ads. We sold ₹2.1 lakh worth, online and at stalls.'],
    facts: ['₹2.1 lakh in sales', '10+ products tested', 'Best seller: a duck'],
    parts: [
      { n: 'Picking the products', p: [2], s: 'Would you show it to a friend?', why: 'Nobody goes looking for a duck keychain. The product has to do its own selling, in the few seconds before a thumb moves on.', did: ['I sourced and priced more than ten products and looked for one thing first: does it make sense without an explanation? Then I ranked what was left by the profit after paying to win the customer, because a popular product can still lose money.'], list: [['Duck keychain', 'It clicks. The best seller.'], ['Mini popcorn maker', 'For film nights in small flats.'], ['Micro bricks', 'Build a character for your desk.'], ['Keychain camera', 'Tiny, and it really takes photos.'], ['Bubble light', 'For the corner of the room that needed something.']], got: 'The most useful things did not win. The duck did.' },
      { n: 'Building the store', p: [3], s: 'From “ha” to paid, without a doubt.', why: 'An impulse lasts about a minute. A strange-looking checkout kills it.', did: ['I built the store on Shopify and wrote the product pages. Payment went through Razorpay, a checkout our buyers had used many times, so the last step felt familiar even though the shop was new.'], got: 'A working shop within days. The online store is paused for now.', img: ['adult-store', 'The Adult Money online store front page', 'The front page at launch', 'wide'] },
      { n: 'Earning the click', p: [1, 0], s: 'Five seconds to make someone want it.', why: 'Our buyers met the product in a video, between two other videos.', did: ['I ran the Instagram and Meta ads. Each one had to show the product doing its trick at the start. If a product needed a second sentence, it was the wrong product for this buyer.'], got: 'The ads doubled as a test of the products. We could see what people wanted before we backed it.' },
      { n: 'Meeting the customer', p: [4, 5], s: 'What the stall taught us.', why: 'Online, you see who left. You never find out why.', did: ['So we took a table and sold in person. People stopped because they had not seen the thing before. An offer gave them a reason to buy it now.'], got: 'It turned out novelty gets you the crowd, and the offer gets you the sale.', img: ['night', 'A group behind a table of products at a stall at night', 'At the Adult Money stall', 'wide'] },
    ],
    end: ['Two of us took it from an idea to ₹2.1 lakh in sales, with real stock and real strangers.'],
    took: 'People buy a feeling and then look for a reason. Have both ready.',
  },
  {
    id: 'trippin', fig: phone, name: 'TripPin', thing: 'a phone', when: 'Founder, 2026 to now', video: 'trippin', alt: 'Saved reels become places on a map. One place is marked closed and the route goes around it.',
    result: 'You’ve saved a hundred travel reels. TripPin turns them into a trip.',
    open: ['Everyone has the folder. Cafes, viewpoints, one very good sandwich, all saved for later. Then the trip arrives and nobody is going to watch it all again with a notebook.', 'TripPin does that part. You share a reel, and it gives you the places on a map.'],
    parts: [
      { n: 'The saved folder', p: [1], s: 'Saving a place is not planning a trip.', why: 'The name of the cafe is spoken once, or flashes on screen, or sits in the caption. A reel is made to be watched, and that makes it a poor place to keep an address.', did: ['I kept the whole thing down to one action people already do. You share the reel, and there is no form to fill in.'], got: 'The effort moves from the traveller to the app.', img: ['trippin-home', 'TripPin home screen with a box to paste a reel link', 'Share a reel or paste a link', 'phone'] },
      { n: 'Finding the places', p: [2], s: 'It listens, reads and checks the caption.', why: 'Creators do not tag every place they show, and one reel can hold five.', did: ['TripPin goes through the voiceover, the text on screen and the caption, then pulls out each place and keeps the creator’s tip with it.', 'This was the part most likely to fail, so I built it before I designed a single screen.'], got: 'You see each place and exactly where in the reel it came from.', img: ['trippin-reel', 'TripPin listing what it read in a reel and the places it found', 'What it heard, read and found', 'phone'] },
      { n: 'Catching the closed ones', p: [3], s: 'So you don’t cross a city for a shutter.', why: 'A reel stays up for years. The cafe in it might not.', did: ['Every place is checked against Google before it reaches your plan: is it real, is it still open, do people still rate it?'], got: 'A closed place is marked as closed while you are still on the sofa.' },
      { n: 'Choosing the day', p: [4], s: 'Which pins are worth your time.', why: 'A map with every pin on it is only a prettier folder. The real question is where to go on Tuesday.', did: ['TripPin looks at how many of your own saved reels recommend the same place. When several creators you follow keep sending you to one spot, it moves up.'], got: 'The plan comes from your taste, and not from a list made for everybody.', img: ['trippin-places', 'Places from a reel with the creator’s tip and where each was found', 'Places, with the creator’s tip attached', 'phone'] },
      { n: 'Making it', p: [5, 0], s: 'From idea to a live app, without an engineering team.', why: 'I am not a developer by trade, and I did not want to wait for one.', did: ['I built it with AI coding tools. That left me the part I am good at: deciding what it should do, what it should refuse to do, and what had to work first.'], got: 'It is live, and you can use it now.' },
    ],
    end: ['TripPin is live. The line on it is “From scroll to stroll”.'],
    took: 'Start with the part that could sink the idea. Everything else can wait for it.', link: ['Try TripPin', 'https://app.trippin.social'],
  },
  {
    id: 'troop', fig: paddle, name: 'Troop', thing: 'a pickleball paddle', when: 'Co-founder with my brother, June to October 2025',
    result: 'Their launch was a week away and they had no paddles. We made them a brand.',
    open: ['A new pickleball court lost its paddle supplier one week before opening. The date was fixed and there was nothing to play with.', 'My brother and I said we would fix it. We had no brand, no logo and no stock.'],
    openImg: ['troop-launch', 'Bhuvneshwar Kumar on a green court holding a blue Troop paddle, with a crowd behind him', 'Cricketer Bhuvneshwar Kumar with a Troop paddle at the launch', 'tall'],
    facts: ['Seven days from nothing to delivered', 'Delivered before the launch'],
    parts: [
      { n: 'Saying yes', p: [2], s: 'A customer, a date and no product.', why: 'The court did not need a supplier with a nice catalogue. It needed certainty that paddles would be there on the day.', did: ['We worked backwards from the launch. I handled the terms with the manufacturer.'], got: 'A fixed date did what months of planning usually don’t. It made every decision small.' },
      { n: 'A brand in a week', p: [0, 1], s: 'Name, logo, colours, packaging.', why: 'An unbranded paddle would have looked like what it was, a last-minute replacement.', did: ['We named it, drew the logo, chose the colours and designed the box, all while the paddles were being arranged. Choices I would normally argue about for weeks took an hour, because someone was waiting.'], got: 'The guests saw a brand. Nobody had to know it was a week old.', img: ['troop-logo-white', 'The Troop logo with its orange full stop', 'The logo, full stop included', 'logo'] },
      { n: 'Opening day', p: [3], s: 'Paddles in hands, on time.', why: 'There was no second date. Late would have been the same as never.', did: ['We delivered the finished batch, fewer than 50 paddles, to the court in time.'], got: 'People played the launch with them.', img: ['troop-paddle-court', 'A finished black Troop paddle held up over a green pickleball court', 'A finished paddle, on the court it was made for', 'tall'] },
      { n: 'The next order', p: [4, 5], s: 'What one real order can tell you.', why: 'After a good launch, everybody wants to order more.', did: ['We now had true costs instead of guesses, so I ran the numbers on a larger batch. It would have locked up our money for too little in return.'], got: 'We kept the capital, and we knew why.' },
    ],
    end: ['A customer had a problem, and a week later they had paddles.'],
    endImg: ['troop-ishant', 'Kanav Sahni and Ishant Sharma standing together', 'With cricketer Ishant Sharma at the launch', 'tall'],
    took: 'Find someone who is stuck, and give them a date.',
  },
];
export const CASES = [
  {
    id: 'perfora', fig: brush, name: 'Perfora', thing: 'a toothbrush', when: 'One-day statistics challenge, Masters’ Union, 2026', we: true,
    result: 'Shoppers were leaving at the payment page. We found nine coupons in their way.',
    open: ['Perfora sells oral care online. In a one-day challenge, our team looked for where its customers were getting lost. I worked on the mobile checkout and on the data analysis.', 'We finished 1st Runner Up.'],
    parts: [
      { n: 'Being the customer', p: [2], s: 'We tried to buy a toothbrush.', why: 'Most online shopping in India happens on a phone, and many people who reached Perfora’s checkout did not finish.', did: ['We went through the mobile checkout ourselves, one screen at a time. It was crowded: two kinds of reward points, nine coupons to compare, heavy images and chat widgets.'], got: 'The customer had already decided to buy. The page was giving them reasons to think again.' },
      { n: 'Fewer decisions', p: [0], s: 'One offer, one balance, one button.', why: 'Every extra choice at checkout is a chance to leave.', did: ['We proposed a cart with only the product, one best offer and the pay button. The two reward balances become one, the best coupon applies itself, and one line of reassurance stays on every screen. Heavy images and chat load later.'], got: 'A checkout that asks for a payment and nothing else.' },
      { n: 'Proving it first', p: [1], s: 'A two-week test before a full launch.', why: 'A cleaner page is an opinion until the numbers agree.', did: ['We set a target of a quarter more orders from the same visitors, and a two-week A/B test to check it. The team also proposed a campaign built on a smile shade check, and a small advance on cash orders to cut returns.'], got: 'These were recommendations, with a cheap way to find out if we were wrong.' },
      { n: 'The result', p: [4, 3], s: '1st Runner Up.', why: 'One day, one brief, several teams.', did: ['The team’s strategy was presented to Perfora’s co-founder, Jatan Bawa. Dr. Nandini Seth was our mentor.'], got: 'We finished 1st Runner Up.', img: ['perfora-post', 'Poornima Medasani’s post about the team’s result in the Perfora challenge', 'My teammate Poornima Medasani’s post', 'tall'] },
    ],
    end: ['It was a statistics challenge, and the best data came from trying to buy a toothbrush.'], took: 'Before you spend on bringing people in, check what they meet when they arrive.',
  },
  {
    id: 'cafe', fig: cafe, name: 'Blue Tokai cafe study', thing: 'a cafe counter', when: 'Operations course, team of four, Masters’ Union, 2026', we: true,
    result: 'Everyone blames the coffee machine. The queue was at the till.',
    open: ['Four of us stood in a real cafe, Blue Tokai at Cyber Park in Gurugram, and timed 20 customers from the door to the exit. We wanted to know what they were really waiting for.'],
    openImg: ['cafe-night', 'The front of the Blue Tokai cafe at night with its lit doorway', 'The cafe, after dark', 'tall'],
    parts: [
      { n: 'The wait', p: [0], s: 'People arrive faster than anyone can order.', why: 'From the queue it looks as if the coffee is slow.', did: ['We counted arrivals in a busy hour and a quiet one, and timed every step. At the peak, people were arriving at a rate of 36 an hour.'], got: 'It gave us a number that every step had to keep up with.' },
      { n: 'The real culprit', p: [1, 2], s: 'The till falls behind. The coffee bar doesn’t.', why: 'The obvious fix is a faster coffee machine.', did: ['We compared the steps. The bar could make 45 drinks an hour, and the till could take only 30 orders.'], got: 'A new machine would have bought the cafe the same queue.' },
      { n: 'The cheap fix', p: [3, 4, 5], s: 'Take the order while they wait.', why: 'A second counter needs space and another salary.', did: ['We suggested that one of the existing staff takes orders in the queue with a handheld, which doubles ordering from 30 to 60 an hour. Put it in on the drawing and watch the line.', 'We also said what to leave alone, such as checking every espresso shot.'], got: 'It was advice in a course project, and it needed no new machine.' },
    ],
    end: ['We checked our count against queueing theory. It predicted 8.7 people inside at the busy hour, and we had counted 9.25.'],
    took: 'The part customers complain about is rarely the part that is slow.',
  },
  {
    id: 'kadam', fig: desk, name: 'Kadam', thing: 'a school desk', when: 'Product management group project, Masters’ Union, 2026', we: true,
    result: 'For the student who says “understood” and hasn’t.',
    open: ['Every class has students who are lost and would rather not say so. Kadam gives them a private way to ask. It is a concept prototype, with sample data.'],
    openImg: ['class', 'Kanav presenting Kadam beside a projector screen', 'Presenting Kadam', 'wide'],
    parts: [
      { n: 'The quiet ones', p: [3], s: 'More than one in four hesitate to ask.', why: 'A mark shows who got it wrong. It does not show who was too embarrassed to say they were confused.', did: ['We started from an NCERT survey of about 3.8 lakh students, in which 28% said they hesitate to ask questions.'], got: 'That gave us our user: the student who will not raise a hand.', src: ['Reported by The Quint', 'https://www.thequint.com/news/education/51-school-students-face-problems-in-learning-content-online-says-ncert-survey'] },
      { n: 'Asking in private', p: [4, 1], s: 'Under 30 seconds, and nobody sees.', why: 'Asking in class has an audience.', did: ['Homework becomes a small real-life task with a quiet help button. The student picks how: explain it again, show an example or draw it.'], got: 'Asking for help stops being a public event.', img: ['kadam-help', 'Kadam prototype asking what the student needs help with', 'Asking for help, in the prototype', 'phone'] },
      { n: 'The teacher decides', p: [0, 2], s: 'Nothing goes out without a yes.', why: 'Schools will not hand a classroom to software, and they are right.', did: ['The teacher sees which idea did not land and approves any help before a student gets it. Three days later, a short recheck shows whether it stuck.'], got: 'The teacher gets better information and keeps the final say.', img: ['kadam-class', 'Kadam prototype showing how well a class understood each topic', 'The teacher’s view, with sample data', 'phone'] },
      { n: 'Who pays', p: [5], s: 'The school does.', why: 'The people who need it most have the least say in buying it.', did: ['We made it free for students and teachers, with the school paying, and planned to start with independent schools in one city.'], got: 'It ended as a working prototype with a pricing plan.' },
    ],
    end: ['A prototype, a price and a first list of who to talk to.'],
    took: 'If people will not say something out loud, build them a quieter way to say it.',
  },
];
export const TILL = [
  { n: 'The sign', s: 'Being found by people who don’t know you.', to: 'parveen' },
  { n: 'The keys', s: 'Building the thing. TripPin, a live app.', to: 'trippin' },
  { n: 'The drawer', s: 'Giving people a reason to buy.', to: 'adult-money' },
  { n: 'The crank', s: 'Moving fast. A brand in seven days.', to: 'troop' },
  { n: 'The case', s: 'Finding what is really slow.', to: 'cafe' },
];
export const SPARES = [
  { n: 'Stage light', s: 'Theatre', t: ['Director of the Montage Theatre Society at NMIMS, in charge of casting, staging and crew.', 'At school I was Secretary of the Expressions Theatre Club, with 40+ members. Nine inter-school dramatics distinctions, a Red Blazer and a Red Tie.'] },
  { n: 'Camera', s: 'Photography', t: ['Six inter-school photography podiums at DPS R.K. Puram.'] },
  { n: 'Old photograph', s: 'Kab aur Kahan, 2026', t: ['“When and where” in Hindi. You see an archival photograph and guess the year and the place, over five rounds. One edition covers Indian history and the other the world, with images from public domain archives.', 'Built solo in Google AI Studio for an AI course.'], link: ['Play Kab aur Kahan', 'https://kab-kahan.ai.studio'], img: ['kab-aur-kahan-1', 'A round of Kab aur Kahan with an archival photograph and a year slider'] },
  { n: 'Loupe', s: 'B2B Lead Intelligence Agent', t: ['Checks whether a brand is worth an outreach email. I built it in React on the Anthropic API, because qualifying leads for the family business by hand did not scale.'], img: ['lead-agent-hero', 'The Lead Intelligence Agent panel'] },
  { n: 'Gauge', s: 'Blockwiz, January to August 2022', t: ['I ran client accounts for crypto campaigns, including KuCoin and Bybit. Between the client and the finished campaign stood 40+ independent creators, so I made the briefs shorter and the approvals simpler. No client ever had to escalate.', 'I also ran a 20-member moderation team. Finding the gaps between what was promised and what was delivered added roughly 10 to 15% in revenue per campaign.'] },
  { n: 'Pen', s: 'Writing jobs, 2018 and 2021', t: ['Brandmonkey, November to December 2021: 30+ researched articles.', 'Sociowash, June to July 2018: 50+ pieces for Airbnb, Bagrry’s and Hella.'] },
  { n: 'Hanger', s: 'Fashion Club, Masters’ Union', t: ['Founding core member. I helped deliver Frat-Gala for 60+ people in 72 hours.'] },
  { n: 'Books', s: 'Education', t: ['Masters’ Union, Gurugram, PGP in Technology and Business Management, 2026 to now.', 'NMIMS Mumbai, BCom Honours, 2017 to 2021.', 'IIDE digital marketing programme, ranked 2nd of 150, January 2020.', 'DPS R.K. Puram, New Delhi, 2013 to 2017, with a Blue Blazer for academics.'] },
];
