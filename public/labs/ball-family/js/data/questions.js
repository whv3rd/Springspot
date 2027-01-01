/*
 * Checkpoint questions. Add your own! Each one needs:
 *   category: 'math' | 'reading' | 'family' | anything you like (turn it on in config.js)
 *   level:    1 (easy) .. 3 (harder)
 *   prompt:   the question
 *   choices:  2-4 answers
 *   answer:   which choice is right, counting from 0
 *   say:      (optional) what "Read it to me" says, if different from the prompt
 */
window.BF = window.BF || {};

BF.questions = [
  // ---- Math ----
  { category: 'math', level: 1, prompt: '2 + 1 = ?',  choices: ['3', '4', '2'], answer: 0, say: 'What is two plus one?' },
  { category: 'math', level: 1, prompt: '3 + 2 = ?',  choices: ['4', '5', '6'], answer: 1, say: 'What is three plus two?' },
  { category: 'math', level: 1, prompt: '4 + 4 = ?',  choices: ['7', '9', '8'], answer: 2, say: 'What is four plus four?' },
  { category: 'math', level: 1, prompt: '5 - 1 = ?',  choices: ['4', '6', '3'], answer: 0, say: 'What is five minus one?' },
  { category: 'math', level: 1, prompt: '1 + 1 = ?',  choices: ['1', '2', '3'], answer: 1, say: 'What is one plus one?' },
  { category: 'math', level: 1, prompt: 'Which number is biggest?', choices: ['3', '9', '6'], answer: 1 },
  { category: 'math', level: 2, prompt: '6 + 3 = ?',  choices: ['9', '8', '10'], answer: 0, say: 'What is six plus three?' },
  { category: 'math', level: 2, prompt: '10 - 4 = ?', choices: ['5', '7', '6'], answer: 2, say: 'What is ten minus four?' },
  { category: 'math', level: 2, prompt: '7 + 5 = ?',  choices: ['12', '11', '13'], answer: 0, say: 'What is seven plus five?' },
  { category: 'math', level: 3, prompt: '3 x 4 = ?',  choices: ['7', '12', '10'], answer: 1, say: 'What is three times four?' },
  { category: 'math', level: 3, prompt: '15 - 7 = ?', choices: ['8', '9', '7'], answer: 0, say: 'What is fifteen minus seven?' },

  // ---- Reading ----
  { category: 'reading', level: 1, prompt: 'Which word rhymes with BALL?', choices: ['tall', 'bed', 'sun'], answer: 0 },
  { category: 'reading', level: 1, prompt: 'Which word rhymes with HAT?',  choices: ['dog', 'cat', 'cup'], answer: 1 },
  { category: 'reading', level: 1, prompt: 'What letter does SUN start with?', choices: ['M', 'T', 'S'], answer: 2 },
  { category: 'reading', level: 1, prompt: 'What letter does DOG start with?', choices: ['D', 'B', 'G'], answer: 0 },
  { category: 'reading', level: 1, prompt: 'Which one is a color?', choices: ['jump', 'blue', 'fast'], answer: 1 },
  { category: 'reading', level: 2, prompt: 'Which word means the opposite of UP?', choices: ['down', 'over', 'top'], answer: 0 },
  { category: 'reading', level: 2, prompt: 'Which word rhymes with HILL?', choices: ['hall', 'hole', 'fill'], answer: 2 },
  { category: 'reading', level: 2, prompt: 'Which is spelled right?', choices: ['frend', 'friend', 'freind'], answer: 1, say: 'Which one spells friend the right way?' },
  { category: 'reading', level: 3, prompt: 'Which word means very big?', choices: ['tiny', 'huge', 'quiet'], answer: 1 },

  // ---- Ball family trivia ----
  { category: 'family', level: 1, prompt: 'What color is Bluey?', choices: ['Red', 'Blue', 'Green'], answer: 1 },
  { category: 'family', level: 1, prompt: 'Who is the family dog?', choices: ['Ash', 'Nana', 'Dad'], answer: 0 },
  { category: 'family', level: 1, prompt: 'What letter is on Grandpap\'s hat?', choices: ['A', 'B', 'P'], answer: 2 },
  { category: 'family', level: 1, prompt: 'What color is Redy?', choices: ['Red', 'Orange', 'Purple'], answer: 0 },
  { category: 'family', level: 1, prompt: 'Who wears glasses?', choices: ['Mom', 'Nana', 'Bluey'], answer: 1 },
  { category: 'family', level: 1, prompt: 'What does Bluey have on her head?', choices: ['A hat', 'Two bows', 'Glasses'], answer: 1 },
  { category: 'family', level: 2, prompt: 'What color is Ash\'s collar?', choices: ['Red', 'Blue', 'Yellow'], answer: 0 }
];
