// Source content for generators/generate-notes.js.
// Reel slide: [subtitle, ["Heading | line | line", ...], tip]
const R = (date, folder, topic, subject, grade, hook, hashtags, slides) =>
  ({ date, folder, topic, subject, grade, hook, hashtags, slides });
const O = (date, title, sub, subject, grade, hook, boxes, tip) =>
  ({ date, title, sub, subject, grade, hook, boxes, tip });

const reels = [
R("2026-12-27", "batch-027-exponents", "Laws of Exponents", "Mathematics", "Class 7-9",
  "⚡ Big powers look scary. These laws make them a 5-second job.",
  "#exponents #mathnotes #IMO #mathsolympiad #class8maths #studynotes #olympiadready", [
  ["The basics", ["What is a power? | aⁿ = a multiplied n times | 2⁵ = 2×2×2×2×2 = 32", "Base and exponent | In 7³, base is 7 | exponent is 3", "Power of 1 and 0 | a¹ = a | a⁰ = 1  (a ≠ 0)"], "3² is 9, not 6. Power is not multiplication by the exponent."],
  ["Same base", ["Multiply → add | aᵐ × aⁿ = aᵐ⁺ⁿ | 2³ × 2⁴ = 2⁷ = 128", "Divide → subtract | aᵐ ÷ aⁿ = aᵐ⁻ⁿ | 5⁶ ÷ 5⁴ = 5² = 25", "Power of a power → multiply | (aᵐ)ⁿ = aᵐⁿ | (3²)³ = 3⁶ = 729"], "These rules need the SAME base (a ≠ 0)."],
  ["Different bases and negatives", ["Same exponent | aⁿ × bⁿ = (ab)ⁿ | 2³ × 5³ = 10³ = 1000", "Negative exponent | a⁻ⁿ = 1/aⁿ | 2⁻³ = 1/8", "Negative base | (−2)⁴ = 16 (even power) | (−2)³ = −8 (odd power)"], "−2⁴ = −16 but (−2)⁴ = 16. Watch the bracket!"],
  ["Olympiad practice", ["Find x | 2ˣ = 64 | x = 6", "Simplify | (4³ × 2²) ÷ 2⁵ | = 2⁶ × 2² ÷ 2⁵ = 2³ = 8", "Which is bigger? | 2⁶ = 64 and 6² = 36 | so 2⁶ is bigger"], "First rewrite everything in the same base."]]),

R("2026-12-28", "batch-028-mean-median-mode", "Mean, Median & Mode", "Mathematics", "Class 6-9",
  "📊 Three averages, three different answers. Do you know which is which?",
  "#meanmedianmode #datahandling #mathnotes #IMO #class7maths #studynotes #olympiadready", [
  ["Mean", ["Formula | Mean = sum of values ÷ number of values", "Example | 4, 8, 6, 10, 12 | Sum = 40 | Mean = 40 ÷ 5 = 8", "Find the total | Total = mean × count | Mean 15 of 6 numbers → total 90"], "Total = mean × count solves most exam questions."],
  ["Median", ["Step 1 | Arrange in order first!", "Odd count | Middle value | 3, 5, 9, 11, 20 → 9", "Even count | Average of two middle values | 2, 4, 8, 10 → (4+8)/2 = 6"], "Never pick the middle before sorting."],
  ["Mode and Range", ["Mode | The value that appears most | 2, 3, 3, 5, 7, 3 → 3", "More than one mode | 1, 1, 4, 4, 9 → modes 1 and 4", "Range | Highest − lowest | 12, 30, 7, 25 → 30 − 7 = 23"], "Mode = MOst often."],
  ["Olympiad practice", ["Missing number | Mean of 5, 9, x is 10 | 14 + x = 30 → x = 16", "Add a new value | Mean of 4 numbers is 20. Add 30. | New mean = 110 ÷ 5 = 22", "Every value +3 | Mean, median, mode all rise by 3 | Range stays the same"], "Work with totals, not averages."]]),

R("2026-12-31", "batch-029-circles", "Circles Made Easy", "Mathematics", "Class 6-9",
  "⭕ Radius, chord, sector, segment. Sort out every circle term in one go.",
  "#circles #geometry #mathnotes #IMO #class9maths #studynotes #olympiadready", [
  ["Parts of a circle", ["Radius and diameter | Radius: centre to the circle | Diameter d = 2r", "Chord | Joins two points on the circle | Diameter = longest chord", "Arc, sector, segment | Arc: part of the boundary | Sector: between 2 radii | Segment: between chord and arc"], "A sector looks like a pizza slice."],
  ["Formulas", ["Circumference | C = 2πr = πd | r = 7 → C = 44", "Area | A = πr² | r = 7 → A = 154", "Semicircle | Perimeter = πr + 2r | Area = πr²/2"], "Use π = 22/7 when r is a multiple of 7."],
  ["Angle facts", ["Angle in a semicircle | Always 90°", "Centre angle | Angle at centre = 2 × angle at circle on the same arc", "Tangent | Meets the circle at 1 point | Tangent ⟂ radius at that point"], "See a diameter? Look for a right angle."],
  ["Olympiad practice", ["Wheel rounds | Rounds = distance ÷ circumference | 440 m, r = 7 m → 10 rounds", "Radius doubled | Circumference × 2 | Area × 4", "Clock arc | Minute hand 14 cm, 15 min | Arc = 1/4 × 88 = 22 cm"], "Length scales by k, area by k²."]]),

R("2027-01-03", "batch-030-interest", "Simple & Compound Interest", "Mathematics", "Class 7-10",
  "💰 Why does compound interest grow faster? See it in numbers.",
  "#simpleinterest #compoundinterest #mathnotes #IMO #class8maths #studynotes #olympiadready", [
  ["The words", ["Principal P | Money borrowed or invested", "Rate R and Time T | R = % per year | T = time in years", "Amount A | A = P + Interest"], "6 months = 1/2 year. Convert first."],
  ["Simple interest", ["Formula | SI = P × R × T ÷ 100", "Example | P = 5000, R = 8, T = 3 | SI = 1200 | A = 6200", "Find the rate | R = SI × 100 ÷ (P × T)"], "SI is the same every year."],
  ["Compound interest", ["Formula | A = P(1 + R/100)ᵀ | CI = A − P", "Example | P = 5000, R = 10, T = 2 | A = 5000 × 1.1 × 1.1 = 6050 | CI = 1050", "Compare | SI for the same = 1000 | CI is 50 more"], "Interest earns interest in CI."],
  ["Olympiad practice", ["2-year difference | CI − SI = P(R/100)² | 10000 at 5% → 25", "Money doubles (SI) | R × T = 100 | 8 years → R = 12.5%", "First year | SI and CI are equal | (yearly compounding)"], "Use the 2-year shortcut to save a full minute."]]),

R("2027-01-04", "batch-031-direction-sense", "Direction Sense Tricks", "Logical Reasoning", "Class 4-10",
  "🧭 Never get lost in a direction question again.",
  "#directionsense #logicalreasoning #reasoningtricks #IMO #NSO #studynotes #olympiadready", [
  ["The compass", ["Four main | North up, South down | East right, West left", "Four in-between | North-East, South-East | South-West, North-West", "Remember | Never Eat Soggy Waffles | N → E → S → W, clockwise"], "Draw the compass before you read the question."],
  ["Turns", ["Right turn | Clockwise | N → E → S → W → N", "Left turn | Anticlockwise | N → W → S → E → N", "About turn | 180° | North becomes South"], "Turn your paper if left and right confuse you."],
  ["Distance", ["Cancel opposites | 10 m North, 4 m South | = 6 m North", "Shortest distance | Use Pythagoras | 3 m East, 4 m North → 5 m", "Triplets to know | 3-4-5, 5-12-13, 8-15-17"], "The answer is the straight line, not the path walked."],
  ["Shadows and practice", ["Morning shadow | Sun in East → shadow falls West", "Evening shadow | Sun in West → shadow falls East", "Try it | Walk 8 m East, turn right, 6 m | You are 10 m South-East"], "At noon the shadow gives no east-west clue."]]),

R("2027-01-07", "batch-032-calendar", "Calendar Problems", "Logical Reasoning", "Class 5-10",
  "📅 What day was it? Solve it with odd days, no calendar needed.",
  "#calendarproblems #logicalreasoning #reasoningtricks #IMO #studynotes #olympiadready", [
  ["Odd days", ["What are they? | Days left over after full weeks", "Ordinary year | 365 days = 52 weeks + 1 odd day", "Leap year | 366 days = 52 weeks + 2 odd days"], "Odd days = remainder when divided by 7."],
  ["Leap years", ["Rule | Divisible by 4 → leap year", "Century rule | Must divide by 400 | 2000 yes, 1900 no", "February | 28 days, or 29 in a leap year"], "2100 will NOT be a leap year."],
  ["Months", ["31 days (3 odd) | Jan, Mar, May, Jul, Aug, Oct, Dec", "30 days (2 odd) | Apr, Jun, Sep, Nov", "February | 0 odd days, or 1 in a leap year"], "Use your knuckles: peak = 31 days."],
  ["Olympiad practice", ["After 100 days | Today Monday | 100 ÷ 7 leaves 2 → Wednesday", "Next year, same date | 26 Jan 2026 is Monday | 26 Jan 2027 is Tuesday", "Crossing 29 Feb | Day shifts by 2 instead of 1"], "Count the odd days, then move forward."]]),

R("2027-01-10", "batch-033-circulatory-system", "Human Circulatory System", "Science", "Class 5-10",
  "❤️ Your heart beats about 1 lakh times a day. Here's how it works.",
  "#circulatorysystem #humanbody #sciencenotes #NSO #class7science #studynotes #olympiadready", [
  ["The heart", ["Four chambers | Right atrium, right ventricle | Left atrium, left ventricle", "Valves | Stop blood from flowing backwards", "Thickest wall | Left ventricle: pumps to the whole body"], "Atria receive, ventricles pump."],
  ["Blood vessels", ["Arteries | Carry blood away from the heart | Thick walls", "Veins | Carry blood to the heart | Have valves", "Capillaries | One cell thick | Exchange of gases and food"], "Exception: pulmonary artery carries oxygen-poor blood."],
  ["Blood", ["Red blood cells | Haemoglobin carries oxygen", "White blood cells | Fight germs", "Platelets and plasma | Platelets help clotting | Plasma is the liquid part"], "Mature human RBCs have no nucleus."],
  ["Path and practice", ["Double circulation | Heart → lungs → heart | Heart → body → heart", "Blood groups | Universal donor: O negative | Universal receiver: AB positive", "Pulse | Adults at rest: about 60-100 per minute"], "William Harvey described blood circulation."]]),

R("2027-01-11", "batch-034-sound", "Sound", "Science", "Class 6-9",
  "🔊 Why can't astronauts hear each other in space?",
  "#sound #physicsnotes #sciencenotes #NSO #class8science #studynotes #olympiadready", [
  ["How sound travels", ["Made by | Vibrating objects", "Needs a medium | Solid, liquid or gas | No sound in vacuum", "Speed | Solids > liquids > gases | In air about 340 m/s"], "Space is nearly a vacuum, so astronauts use radio."],
  ["Pitch and loudness", ["Frequency | Vibrations per second | Unit: hertz (Hz) | Decides pitch", "Amplitude | Size of vibration | Decides loudness", "Loudness unit | decibel (dB)"], "High frequency = shrill. Big amplitude = loud."],
  ["Hearing range", ["Humans | 20 Hz to 20,000 Hz", "Infrasonic | Below 20 Hz | Elephants use it", "Ultrasonic | Above 20,000 Hz | Bats; medical scans"], "Dogs hear ultrasonic whistles."],
  ["Echo and practice", ["Echo | Reflected sound | Need at least about 17 m to a wall", "Distance | d = speed × time ÷ 2 | Echo after 2 s → 340 m", "Lightning | Seen before thunder: light is far faster"], "Divide by 2: sound goes and comes back."]]),

R("2027-01-14", "batch-035-acids-bases-salts", "Acids, Bases & Salts", "Science", "Class 7-10",
  "🧪 Lemon, soap, common salt. Which is which?",
  "#acidsbasesandsalts #chemistrynotes #sciencenotes #NSO #class7science #studynotes #olympiadready", [
  ["Acids and bases", ["Acids | Sour | Turn blue litmus red", "Bases | Bitter, soapy | Turn red litmus blue", "Alkali | A base that dissolves in water"], "Never taste or touch lab chemicals."],
  ["Natural acids", ["Citric | Lemon, orange", "Lactic and acetic | Curd | Vinegar", "Formic and tartaric | Ant sting | Tamarind"], "Stomach juice has hydrochloric acid."],
  ["pH and indicators", ["pH scale (at 25 °C) | Below 7 acid | 7 neutral | Above 7 base", "Turmeric | Turns red-brown in a base", "China rose | Dark pink in acid | Green in base"], "Lower pH = stronger acidity."],
  ["Salts and practice", ["Neutralisation | Acid + base → salt + water", "Example | HCl + NaOH → NaCl + H₂O", "Daily use | Antacid for acidity | Baking soda on a bee sting"], "Common salt is sodium chloride."]]),

R("2027-01-17", "batch-036-indian-constitution", "Indian Constitution Basics", "General Knowledge", "Class 6-10",
  "🇮🇳 Republic Day is coming. How well do you know the Constitution?",
  "#indianconstitution #republicday #gknotes #IGKO #socialscience #studynotes #olympiadready", [
  ["Key dates", ["Adopted | 26 November 1949 | Constitution Day", "Came into force | 26 January 1950 | Republic Day", "Drafting Committee | Chairman: Dr B. R. Ambedkar"], "Constituent Assembly President: Dr Rajendra Prasad."],
  ["The Preamble", ["India is a | Sovereign, Socialist, Secular | Democratic Republic", "It secures | Justice, Liberty | Equality, Fraternity", "42nd Amendment (1976) | Added Socialist, Secular and Integrity"], "It begins with: We, the people of India."],
  ["Fundamental Rights", ["Six rights | Equality, Freedom | Against exploitation, Religion", "And | Cultural and educational | Constitutional remedies", "Education | Article 21A: free education for ages 6-14"], "Right to Property is no longer a Fundamental Right."],
  ["Government and practice", ["Three organs | Legislature makes laws | Executive runs | Judiciary judges", "Parliament | President, Lok Sabha, Rajya Sabha", "Voting age | 18 years"], "Lok Sabha = House of the People."]]),

R("2027-01-18", "batch-037-articles", "Articles: A, An, The", "English", "Class 3-8",
  "✏️ 'A hour' or 'an hour'? Get articles right every time.",
  "#articles #englishgrammar #grammarnotes #IEO #englisholympiad #studynotes #olympiadready", [
  ["A and An", ["A | Before a consonant SOUND | a dog, a university", "An | Before a vowel SOUND | an egg, an hour", "Tricky ones | a European, a one-rupee coin | an honest man, an MLA"], "Listen to the sound, not the spelling."],
  ["The", ["Only one | the Sun, the Earth", "Already mentioned | I saw a cat. The cat was black.", "Superlatives | the tallest, the best"], "'The' points to a specific thing."],
  ["The with names", ["Use it | the Ganga, the Himalayas | the Indian Ocean", "Books and papers | the Ramayana, the Hindu", "Instruments | play the violin"], "One mountain: no 'the'. A range: 'the'."],
  ["No article", ["Most names | India, Ravi, Mount Everest", "Games and meals | play cricket | have lunch", "Languages | speak Hindi"], "Fill in: __ apple a day. Answer: An."]]),

R("2027-01-21", "batch-038-idioms", "Idioms You Must Know", "English", "Class 4-10",
  "🗣️ 'A piece of cake' has nothing to do with cake.",
  "#idioms #englishvocabulary #englishnotes #IEO #englisholympiad #studynotes #olympiadready", [
  ["Easy and hard", ["A piece of cake | Very easy", "A hard nut to crack | A difficult problem or person", "Burn the midnight oil | Study or work late"], "Guess the meaning from the sentence."],
  ["Feelings", ["Over the moon | Very happy", "Down in the dumps | Sad", "Cold feet | Sudden nervousness"], "Do not translate idioms word by word."],
  ["Actions", ["Break the ice | Start a friendly talk", "Spill the beans | Reveal a secret", "Hit the nail on the head | Say exactly the right thing"], "Use one in your next essay."],
  ["Time and chance", ["Once in a blue moon | Very rarely", "In the nick of time | Just in time", "Rain or shine | Whatever happens"], "Olympiads often ask idiom meanings."]]),
];

const onepagers = [
O("2027-03-15", "Algebraic Identities", "Learn these, skip the long multiplication", "Mathematics", "8-10",
  "Calculate 103 × 97 in 5 seconds. Identities make it possible 👇",
  ["Square of a sum | (a+b)² = a² + 2ab + b² | 102² = 10000 + 400 + 4 = 10404",
   "Square of a difference | (a−b)² = a² − 2ab + b² | 99² = 10000 − 200 + 1 = 9801",
   "Difference of squares | a² − b² = (a+b)(a−b) | 103 × 97 = 10000 − 9 = 9991",
   "Product form | (x+a)(x+b) = x² + (a+b)x + ab",
   "Cubes | (a+b)³ = a³ + 3a²b + 3ab² + b³ | a³ + b³ = (a+b)(a² − ab + b²)"],
  "Given a+b = 7 and ab = 10: a² + b² = 49 − 20 = 29."),
O("2027-03-22", "BODMAS Rule", "Order of operations without mistakes", "Mathematics", "4-8",
  "8 ÷ 2 × (2 + 2) = ? Get the order right 👇",
  ["The order | Brackets, Orders (powers) | Division & Multiplication | Addition & Subtraction",
   "Same level | D and M: left to right | A and S: left to right",
   "Bracket order | Bar, then ( ), then { }, then [ ]",
   "Example 1 | 6 + 4 × 3 = 6 + 12 = 18",
   "Example 2 | 8 ÷ 2 × (2 + 2) = 4 × 4 = 16",
   "Example 3 | 20 − [10 − {6 − (5 − 2)}] | = 20 − [10 − 3] = 13"],
  "A minus sign before a bracket flips every sign inside."),
O("2027-03-29", "Unit Conversions", "Length, mass, capacity, time, area", "Mathematics", "3-8",
  "One wrong unit and the whole answer is gone. Save this 👇",
  ["Length | 1 km = 1000 m | 1 m = 100 cm | 1 cm = 10 mm",
   "Mass | 1 kg = 1000 g | 1 g = 1000 mg | 1 quintal = 100 kg | 1 tonne = 1000 kg",
   "Capacity | 1 L = 1000 mL | 1 L = 1000 cm³ | 1 m³ = 1000 L",
   "Time | 1 h = 60 min = 3600 s | 1 day = 86,400 s",
   "Area | 1 m² = 10,000 cm² | 1 hectare = 10,000 m²",
   "Speed | km/h × 5/18 = m/s | 72 km/h = 20 m/s"],
  "Convert everything to one unit before you calculate."),
O("2027-04-05", "Roman Numerals", "Symbols and rules", "Mathematics", "3-7",
  "What year is MMXXVI? Crack Roman numerals in one minute 👇",
  ["Symbols | I = 1, V = 5, X = 10 | L = 50, C = 100 | D = 500, M = 1000",
   "Add | Smaller after bigger | VII = 7, LXV = 65",
   "Subtract | Smaller before bigger | IV = 4, IX = 9, XL = 40 | XC = 90, CD = 400, CM = 900",
   "Repeat | I, X, C, M: up to 3 times | V, L, D: never",
   "Subtract only | I from V, X | X from L, C | C from D, M",
   "Examples | 49 = XLIX | 1950 = MCML | 2026 = MMXXVI"],
  "Memory line: I Value Xylophones Like Cows Do Milk."),
O("2027-04-12", "Vitamins & Deficiencies", "Source, job and disease", "Science", "4-9",
  "Night blindness, scurvy, rickets. Which vitamin is missing? 👇",
  ["Vitamin A | Carrot, papaya, milk | Healthy eyes | Lack: night blindness",
   "Vitamin B1 | Whole grains, pulses | Lack: beriberi",
   "Vitamin C | Amla, orange, guava | Lack: scurvy (bleeding gums)",
   "Vitamin D | Sunlight, egg, fish | Lack: rickets (weak bones)",
   "Vitamin K | Green leafy vegetables | Helps blood clot",
   "Minerals | Iron lack: anaemia | Iodine lack: goitre"],
  "A, D, E, K dissolve in fat. B and C dissolve in water."),
O("2027-04-19", "SI Units & Instruments", "What we measure and with what", "Science", "6-10",
  "Unit of force? Instrument for earthquakes? Quick revision 👇",
  ["Base units | Length: metre (m) | Mass: kilogram (kg) | Time: second (s)",
   "More base units | Current: ampere (A) | Temperature: kelvin (K) | Amount: mole | Light: candela",
   "Derived units | Force: newton | Energy: joule | Power: watt",
   "And | Pressure: pascal | Frequency: hertz | Resistance: ohm",
   "Instruments | Thermometer: temperature | Barometer: air pressure | Ammeter: current",
   "More | Seismograph: earthquakes | Odometer: distance | Lactometer: milk purity"],
  "Weight is a force, so its unit is newton, not kg."),
O("2027-04-26", "Ranking & Order Tricks", "Position questions in seconds", "Logical Reasoning", "3-10",
  "Riya is 7th from the left and 12th from the right. How many in the row? 👇",
  ["Total | Total = left + right − 1 | 7 + 12 − 1 = 18",
   "Find a position | From right = total − left + 1 | 40 − 15 + 1 = 26",
   "Between two people | A 10th, B 18th from same end | Between = 18 − 10 − 1 = 7",
   "Interchange | New position of one = old position of the other",
   "Height order | Write symbols: A > B > C | then read off the answer"],
  "Subtract 1 because the person gets counted twice."),
O("2027-05-03", "Alphabet Position Trick", "The key to coding-decoding", "Logical Reasoning", "4-10",
  "Know every letter's number instantly. Coding questions become easy 👇",
  ["EJOTY | E=5, J=10, O=15 | T=20, Y=25",
   "CFILORUX | C=3, F=6, I=9, L=12 | O=15, R=18, U=21, X=24",
   "Opposite letters | Positions add to 27 | A-Z, B-Y, C-X, D-W",
   "Reverse position | 27 − position | M is 13 → from end 14",
   "Shift code | +1: CAT → DBU",
   "Sum code | BAD = 2 + 1 + 4 = 7"],
  "Write A to Z with numbers once in rough work."),
];

module.exports = { reels, onepagers };
