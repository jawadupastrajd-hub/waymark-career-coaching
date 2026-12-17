/* All editable text and data. Change the brand, prices, stories and articles here.
   Numbers, ratings, people and quotes are SAMPLE content: replace them with real ones before publishing. */
window.SITE = {
  brand: 'Waymark',
  tagline: 'Career Coaching & Mentoring',
  email: 'hello@waymark.example',
  // Photos are free-licence Unsplash images, loaded from their servers. Replace any URL with your own file path.
  heroImage: 'https://images.unsplash.com/photo-1758599543462-ca188a234c58?auto=format&w=2200&q=80',
  // Set to a form service URL (POST, JSON) to receive enquiries. Empty = demo mode, nothing is sent.
  formEndpoint: '',

  services: [
    { name: ['Direction', 'Session'], length: '75 Minutes', price: '$220', img: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&crop=faces&w=1000&h=1250&q=75',
      short: 'One focused conversation to work through a single decision and leave with a next step.',
      long: ['When one choice keeps circling in your head, this session gives it room. We lay out the options, name what you are really weighing and test each path against your priorities.', 'You leave with a short written summary and one concrete action for the week ahead.'],
      points: ['Compare offers or paths side by side', 'Separate real limits from assumed ones', 'Rank what matters in this season', 'Agree a first step and a date'] },
    { name: ['Pivot', 'Program'], length: '5 Weeks', price: '$1,100', img: 'https://images.unsplash.com/photo-1713947506827-c646da3ad1db?auto=format&fit=crop&crop=faces&w=1000&h=1250&q=75',
      short: 'A guided program for people moving into a new role, field or way of working.',
      long: ['For the point where your current path no longer fits and you need structure to choose the next one.', 'Week by week we define the target, translate your experience into its language and build a transition plan you can run alongside a job.'],
      points: ['Define the role and environment you want', 'Map skills that travel with you', 'Rewrite your positioning and profile', 'Plan outreach and interview practice'] },
    { name: ['Growth', 'Partnership'], length: '3 Months', price: '$2,300', img: 'https://images.unsplash.com/photo-1758519288955-1b3b45209c7a?auto=format&fit=crop&crop=faces&w=1000&h=1250&q=75',
      short: 'Ongoing mentoring for people stepping into bigger scope and harder calls.',
      long: ['Regular support while the stakes rise: new teams, visibility, negotiation and the decisions that do not come with a manual.', 'We work on live situations and turn longer goals into habits you can keep.'],
      points: ['Prepare for leadership conversations', 'Set quarterly priorities', 'Practise clear, confident communication', 'Review progress and adjust together'] }
  ],

  process: [
    ['Listen', 'to the whole story', 'We start with where you are, what is working and what keeps getting in the way.'],
    ['Connect', 'the threads', 'Strengths, values and past wins are grouped until a pattern shows up.'],
    ['Design', 'your route', 'The pattern becomes a plan with choices, milestones and small experiments.'],
    ['Move', 'and adjust', 'You act with support, check what happened and tune the plan as you learn.']
  ],

  stats: [['240', '+', 'People coached'], ['81', '%', 'Made a move in six months'], ['9', '', 'Years of practice'], ['31', '', 'Industries']],

  stories: {
    maya: { name: 'Maya', role: 'Program Lead, Climate Tech', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&crop=faces&w=1200&h=1300&q=75', tags: ['Career change', 'Positioning'],
      quote: 'I thought I had to start over. It turned out I only had to explain my experience differently.',
      summary: 'Maya spent eight years in retail operations and wanted into climate work. We found the overlap, rebuilt the story and focused the search.',
      start: ['Maya had sent dozens of applications and heard almost nothing back. Every version of her profile read like a list of store targets.', 'We began by listing the problems Maya enjoyed solving, then looked for organisations that had those problems today.'],
      change: ['Supplier coordination became programme delivery. Waste reduction projects moved from a footnote to the headline.', 'Instead of applying widely, Maya spoke with twelve people in the field and shaped the search around what they learned.'],
      outcome: 'Four months later Maya joined a climate software company as a programme lead, and kept the same salary through the change.' },
    jonas: { name: 'Jonas', role: 'Engineering Manager', img: 'https://images.unsplash.com/photo-1705645930353-0e335311ef20?auto=format&fit=crop&crop=faces&w=1200&h=1300&q=75', tags: ['Leadership', 'Visibility'],
      quote: 'Nothing about my work had to change for people to notice it. I just had to stop keeping it quiet.',
      summary: 'Jonas kept being passed over for promotion. We made the impact visible and prepared a clear case for the next level.',
      start: ['Jonas was the person everyone relied on, and also the person who never appeared in planning conversations.', 'Together we collected evidence from the past year and compared it with what the next level actually required.'],
      change: ['Jonas began sharing short monthly updates and asked to own one cross-team problem from start to finish.', 'Before the review cycle we rehearsed the promotion conversation until the case felt plain and calm.'],
      outcome: 'Jonas was promoted to engineering manager in the following cycle and now mentors two senior developers.' }
  },

  articles: {
    'choose-a-direction': { date: '18 November 2026', img: 'https://images.unsplash.com/photo-1604933762021-54a5858c9832?auto=format&fit=crop&crop=faces&w=1600&h=1000&q=75', title: 'Before you quit, work out what you are actually leaving.', intro: 'A bad month and a wrong career can feel identical. A few honest questions tell them apart.',
      sections: [['Name the friction', 'Write down the three moments from last week that drained you most. Look for what they share: the work itself, the people, the pace or the lack of say.'], ['Change one variable', 'If the problem is scope or management, a move inside your field may solve it. A full reinvention is expensive and is not always the fix.'], ['Run a small test', 'Spend two weeks trying the thing you think you want. Shadow someone, take on a side task or ask for a trial project before you decide.']] },
    'use-your-evidence': { date: '4 November 2026', img: 'https://images.unsplash.com/photo-1586936893354-362ad6ae47ba?auto=format&fit=crop&crop=faces&w=1600&h=1000&q=75', title: 'Your best career story is made of things you already did.', intro: 'You do not need a more impressive self. You need to show the one you have with better evidence.',
      sections: [['Collect before you polish', 'List problems you solved, not duties you held. Include the small ones that other people thanked you for.'], ['Find the repeat', 'When the same strength appears in different jobs, it is probably yours and not a feature of one workplace.'], ['Translate it', 'Say it in the words of the role you want. Keep one example per claim and keep each example short.']] },
    'growth-without-promotion': { date: '21 October 2026', img: 'https://images.unsplash.com/photo-1544006659-f0b21884ce1d?auto=format&fit=crop&crop=faces&w=1600&h=1000&q=75', title: 'Growing does not always mean climbing.', intro: 'Depth, range and freedom are forms of progress too. Pick the one that matters to you now.',
      sections: [['Define up', 'For some people up means a bigger team. For others it means harder problems, more control of time or becoming the known expert.'], ['Price the trade', 'Every step has a cost. Management swaps making for meetings, and independence swaps security for choice.'], ['Ask for the shape', 'Once you know the kind of growth you want, ask for it specifically. Vague ambition is easy to postpone.']] }
  },

  faq: [
    ['Is coaching useful if I am not changing jobs?', 'Yes. Many people come to get more out of the role they have, prepare for a promotion or handle a difficult stretch.'],
    ['How long until I see a result?', 'A single session gives you a next step. Larger changes usually take one to four months of steady work.'],
    ['Will you help with my CV and interviews?', 'Yes, inside the Pivot Program and Growth Partnership, once the direction is clear.'],
    ['Which option should I pick?', 'Start with the size of the question. If you are unsure, send an enquiry and we will suggest one.'],
    ['Do I need a goal before we begin?', 'No. Working out the goal is often the first piece of work.'],
    ['Can you help me move into a new industry?', 'Yes. We map which skills transfer, which gaps matter and how to close them.'],
    ['Do you work remotely?', 'All sessions run online, so you can join from anywhere with a compatible time zone.'],
    ['What happens after I send an enquiry?', 'You get a reply within two working days with a few questions and possible times.']
  ]
};
