// Generate 300 sample questions with multiple choice answers
const questions = [
    {
        id: 1,
        text: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"]
    },
    {
        id: 2,
        text: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"]
    },
    {
        id: 3,
        text: "What is 2 + 2?",
        options: ["3", "4", "5", "6"]
    },
    {
        id: 4,
        text: "Who wrote 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"]
    },
    {
        id: 5,
        text: "What is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"]
    }
];

// Generate additional questions to reach 300 total
const questionTemplates = [
    {
        text: "What is the square root of {num}?",
        generator: (i) => {
            const nums = [16, 25, 36, 49, 64, 81, 100, 121, 144, 169];
            const num = nums[i % nums.length];
            const correct = Math.sqrt(num);
            const options = [correct - 1, correct, correct + 1, correct + 2].sort(() => Math.random() - 0.5);
            return {
                text: `What is the square root of ${num}?`,
                options: options.map(n => n.toString())
            };
        }
    },
    {
        text: "Which year did World War {num} end?",
        generator: (i) => {
            const wars = [
                { war: "I", year: "1918", options: ["1917", "1918", "1919", "1920"] },
                { war: "II", year: "1945", options: ["1944", "1945", "1946", "1947"] }
            ];
            const war = wars[i % wars.length];
            return {
                text: `Which year did World War ${war.war} end?`,
                options: war.options
            };
        }
    },
    {
        text: "What is the chemical symbol for {element}?",
        generator: (i) => {
            const elements = [
                { name: "Gold", symbol: "Au", options: ["Go", "Au", "Gd", "Ag"] },
                { name: "Silver", symbol: "Ag", options: ["Si", "Ag", "Sv", "Al"] },
                { name: "Iron", symbol: "Fe", options: ["Ir", "Fe", "In", "Fr"] },
                { name: "Copper", symbol: "Cu", options: ["Co", "Cu", "Cp", "Ce"] }
            ];
            const element = elements[i % elements.length];
            return {
                text: `What is the chemical symbol for ${element.name}?`,
                options: element.options
            };
        }
    }
];

// Generate remaining questions
for (let i = questions.length; i < 300; i++) {
    const template = questionTemplates[(i - questions.length) % questionTemplates.length];
    const generatedQuestion = template.generator(i);
    
    questions.push({
        id: i + 1,
        text: generatedQuestion.text,
        options: generatedQuestion.options
    });
}

// Fill remaining slots with varied general knowledge questions
const generalQuestions = [
    "Which programming language is known for its use in web development?",
    "What is the fastest land animal?",
    "Which continent is the largest by area?",
    "What is the smallest prime number?",
    "Which gas makes up most of Earth's atmosphere?",
    "What is the currency of Japan?",
    "Which mountain range contains Mount Everest?",
    "What is the boiling point of water in Celsius?",
    "Which artist painted the Mona Lisa?",
    "What is the largest mammal in the world?"
];

const generalAnswers = [
    ["Python", "JavaScript", "C++", "Java"],
    ["Lion", "Cheetah", "Leopard", "Tiger"],
    ["Africa", "Asia", "North America", "Europe"],
    ["1", "2", "3", "5"],
    ["Oxygen", "Nitrogen", "Carbon Dioxide", "Argon"],
    ["Yuan", "Yen", "Won", "Rupee"],
    ["Andes", "Himalayas", "Rockies", "Alps"],
    ["90°C", "100°C", "110°C", "120°C"],
    ["Van Gogh", "Picasso", "Da Vinci", "Monet"],
    ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"]
];

// Fill any remaining questions
while (questions.length < 300) {
    const index = (questions.length - 5) % generalQuestions.length;
    questions.push({
        id: questions.length + 1,
        text: generalQuestions[index],
        options: generalAnswers[index]
    });
}