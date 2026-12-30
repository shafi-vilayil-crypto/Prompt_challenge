// Ready-made questions, by category, that the teacher can add to the bank with one button (Questions tab).
// English and Malayalam, suited to different prompting methods.

export type CategoryId = 'classroom' | 'teacher_training';

export const CATEGORIES: { id: CategoryId; name: string; about: string }[] = [
  { id: 'classroom', name: 'Classroom', about: 'For students: science, maths, environment, Kerala and study skills.' },
  { id: 'teacher_training', name: 'Teacher training', about: 'For teachers: lesson plans, assessment, inclusion, parents and safe use of AI.' },
];

const CLASSROOM: string[] = [
  'Ask AI to explain photosynthesis to a 6th class student using a kitchen example.',
  'Ask AI to make a 10-day plan to learn the multiplication tables from 11 to 20.',
  'Ask AI to write a short story about a raindrop that becomes a cloud.',
  'Ask AI for 5 ideas to keep our school campus clean.',
  'Ask AI to solve this step by step: 3 buses with 42 seats each carry 115 students. How many seats are empty?',
  'Ask AI to explain why the monsoon reaches Kerala in June.',
  'Ask AI to create a 5-question quiz about the solar system, with answers.',
  'Ask AI to suggest a healthy breakfast menu for one week.',
  'Ask AI to write a thank-you letter to your school bus driver.',
  'Ask AI to explain fractions using a chapati or a pizza.',
  'Ask AI to compare a frog and a fish in a simple table.',
  'Ask AI for tips to speak confidently in front of the class.',
  'Ask AI to write a 4-line poem about the rain.',
  'Ask AI to explain what a computer virus is and how to stay safe online.',
  'Ask AI to plan a science fair project using things found at home.',
  'Ask AI to translate 5 everyday English sentences into Malayalam, with meanings.',
  'Ask AI to explain how a rainbow forms, step by step.',
  'Ask AI for 5 riddles about animals, with the answers at the end.',
  'Ask AI to make an exam-week timetable with study time and play time.',
  'Ask AI to explain the parts of a plant using a coconut tree as the example.',
  'Ask AI to write a short speech for Environment Day.',
  'Ask AI for ways to save electricity at home, as a checklist.',
  'Ask AI to explain what AI is, so that a 10-year-old can understand.',
  'Ask AI to write a role-play conversation between a farmer and a scientist about rain.',
  'പ്രകാശസംശ്ലേഷണം ആറാം ക്ലാസ് കുട്ടിക്ക് മനസ്സിലാകുന്ന രീതിയിൽ വിശദീകരിക്കാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'മഴയെക്കുറിച്ച് ഒരു ചെറിയ കഥ എഴുതാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'സ്കൂൾ പരിസരം വൃത്തിയായി സൂക്ഷിക്കാനുള്ള 5 വഴികൾ AI-യോട് ചോദിക്കുക.',
  'കേരളത്തിലെ ഉത്സവങ്ങളെക്കുറിച്ച് 5 ചോദ്യങ്ങളുള്ള ഒരു ക്വിസ് ഉണ്ടാക്കാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'ഒരാഴ്ചത്തേക്കുള്ള ആരോഗ്യകരമായ പ്രഭാതഭക്ഷണ മെനു തയ്യാറാക്കാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'ഭിന്നസംഖ്യകൾ ഒരു ഉദാഹരണത്തിലൂടെ ഘട്ടം ഘട്ടമായി വിശദീകരിക്കാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'പരിസ്ഥിതി ദിനത്തിന് ഒരു ചെറിയ പ്രസംഗം എഴുതാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'വീട്ടിൽ വൈദ്യുതി ലാഭിക്കാനുള്ള വഴികൾ ഒരു ചെക്ക്‌ലിസ്റ്റായി നൽകാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'മഴവില്ല് ഉണ്ടാകുന്നത് എങ്ങനെയെന്ന് ലളിതമായി വിശദീകരിക്കാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'ക്ലാസിന് മുന്നിൽ ആത്മവിശ്വാസത്തോടെ സംസാരിക്കാനുള്ള ടിപ്പുകൾ AI-യോട് ചോദിക്കുക.',
  'തെങ്ങിനെ ഉദാഹരണമാക്കി ചെടിയുടെ ഭാഗങ്ങൾ വിശദീകരിക്കാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'നിങ്ങളുടെ സ്കൂൾ ബസ് ഡ്രൈവർക്ക് ഒരു നന്ദി കത്ത് എഴുതാൻ AI-യോട് ആവശ്യപ്പെടുക.',
];

const TEACHER_TRAINING: string[] = [
  // Planning
  'Ask AI to write a 40-minute lesson plan on photosynthesis for class 7, with a starter, an activity and an exit question.',
  'Ask AI to plan one week of English reading lessons for class 5, with a clear goal for each day.',
  'Ask AI for 3 ways to start a lesson on fractions that get every student thinking in the first 5 minutes.',
  'Ask AI for a group activity on the water cycle for 45 students, using only paper, pens and the blackboard.',
  // Explaining and differentiating
  'Ask AI to explain electric current at three levels: for a struggling student, an average student and an advanced student.',
  'Ask AI to list common mistakes students make when adding fractions, and how to correct each one.',
  'Ask AI to rewrite a difficult textbook paragraph in simple English for students who studied in Malayalam medium.',
  'Ask AI for ways to include a student with low vision in a map-reading lesson.',
  // Assessment and feedback
  'Ask AI to make a 20-mark question paper on the Indian freedom struggle for class 8, with easy, medium and hard questions.',
  'Ask AI to create a rubric for marking a class 9 science project out of 20.',
  'Ask AI for 5 quick ways to check understanding before the bell, without a written test.',
  'Ask AI to write kind, specific feedback for a student whose essay has good ideas but many spelling mistakes.',
  // Classroom and parents
  'Ask AI for a plan to calm a noisy class of 45 students after lunch, without punishment.',
  'Ask AI to write a message to parents about a student who is often absent, in a caring and respectful tone.',
  'Ask AI to help you prepare for a parent meeting about falling marks: what to say, what to ask and what to agree.',
  'Ask AI to write a role-play between a teacher and a shy student who never answers in class.',
  // Using AI well
  'Ask AI to write 5 classroom rules for students on using AI honestly in homework.',
  'Ask AI for a checklist teachers can use to check facts in an AI answer before teaching it.',
  // Malayalam
  'ഏഴാം ക്ലാസിലെ പ്രകാശസംശ്ലേഷണം എന്ന പാഠത്തിന് 40 മിനിറ്റിന്റെ ഒരു പാഠാസൂത്രണം തയ്യാറാക്കാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'ഭിന്നസംഖ്യകൾ പഠിക്കാൻ പ്രയാസമുള്ള കുട്ടികൾക്കായി ഒരു ലളിതമായ ക്ലാസ് പ്രവർത്തനം നിർദ്ദേശിക്കാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'എട്ടാം ക്ലാസ് സയൻസ് പരീക്ഷയ്ക്ക് 20 മാർക്കിന്റെ ഒരു ചോദ്യപേപ്പർ തയ്യാറാക്കാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'പതിവായി ക്ലാസിൽ വരാത്ത കുട്ടിയുടെ രക്ഷിതാവിന് സൗമ്യമായ ഒരു സന്ദേശം എഴുതാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'വിദ്യാർത്ഥികളുടെ പ്രോജക്റ്റിന് മാർക്ക് നൽകാനുള്ള ഒരു മൂല്യനിർണ്ണയ പട്ടിക ഉണ്ടാക്കാൻ AI-യോട് ആവശ്യപ്പെടുക.',
  'ക്ലാസിൽ സംസാരിക്കാൻ മടിയുള്ള കുട്ടികളെ പങ്കെടുപ്പിക്കാനുള്ള 5 വഴികൾ AI-യോട് ചോദിക്കുക.',
];

export const SAMPLES: Record<CategoryId, string[]> = { classroom: CLASSROOM, teacher_training: TEACHER_TRAINING };
