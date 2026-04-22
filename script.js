// --- Data Structure ---
// All expressions data is now consolidated here to ensure it's always available
const expressionsData = [
    {
        category: "Greetings",
        introSituation: "You just bumped into an acquaintance at the supermarket. What do you say?",
        expressions: [
            {
                en: "Hi there / Hello there",
                pt: "Oi / Olá",
                scenario: "You see a friend from work in the coffee shop. You didn't expect to see them.",
                examples: [
                    "A: Hi there, Sarah! Fancy meeting you here.",
                    "B: Oh, hello there, Mark! What a surprise!"
                ],
                image: "https://via.placeholder.com/400x225?text=Greeting+Acquaintance",
                video: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=f-t9-yX3mY_Y2-zR", // Rick Astley for testing
                keyExpressions: [
                    { expression: "Fancy meeting you here", note: "Uma forma informal e amigável de expressar surpresa ao encontrar alguém inesperadamente. Equivalente a 'Que surpresa te encontrar aqui!'" },
                    { expression: "What a surprise!", note: "Expressão direta de surpresa. Pode ser usada sozinha ou como parte de uma frase." }
                ],
                guidance: "Use 'Hi there' ou 'Hello there' para cumprimentar alguém que você conhece, mas não esperava ver, ou para chamar a atenção de forma amigável. O 'there' adiciona um tom mais casual e de reconhecimento. Pronuncie 'there' como 'DEHR'.",
                extraSituations: [
                    { exp: "Hi there, stranger! = Olá, estranho!" },
                    { exp: "Hello there, good looking! = Olá, bonito(a)!" }
                ],
                customScenarioBoxes: [
                    { title: "Your Turn: Supermarket", content: "Imagine you see your neighbor. What's your greeting?" },
                    { title: "Your Turn: Online Meeting", content: "Starting a casual video call. How do you greet everyone?" }
                ],
                deepStudy: {
                    title: "Beyond 'Hello': The Nuance of 'There'",
                    content: `The addition of 'there' to 'Hi' or 'Hello' often implies a slight surprise or a more informal, friendly tone, especially when addressing someone you know or acknowledging someone's presence. It's less formal than a simple 'Hello' in some contexts and can be used to draw attention to your greeting. It's a very natural, almost instinctive way native speakers greet.

                    This usage is literal but carries a tone of surprise or recognition, especially when you see someone you know or want to get someone's attention. It's common and friendlier than a simple "Hello" in some contexts, and can be used to highlight your greeting. It's a very natural, almost instinctive way native speakers greet.

                    'There' is pronounced as DEHR in natural speech, and it adds a friendly, informal tone to greetings. It's often used when you see someone you know or want to acknowledge someone's presence in a casual way.`
                },
                teacherNote: "Focus on the intonation when saying 'Hi there'. It's usually a rising tone, showing warmth and recognition.",
                quiz: {
                    question: "Which situation best suits 'Hi there'?",
                    options: [
                        "Greeting your boss in a formal meeting.",
                        "Answering the phone at a business.",
                        "Spotting a friend across a crowded room.",
                        "Addressing a large audience."
                    ],
                    correct: 2,
                    explanation: "'Hi there' is informal and friendly, perfect for acknowledging someone you know in a casual setting."
                },
                frequency: 85
            },
            {
                en: "How're you doing? / How's it going?",
                pt: "Como você está? / Como vão as coisas?",
                scenario: "You're meeting a colleague for a quick chat before a meeting. You want to know how they are.",
                examples: [
                    "A: Hey, Sarah! How're you doing?",
                    "B: I'm good, thanks! How's it going with you?",
                    "A: Not bad, just busy."
                ],
                image: "https://via.placeholder.com/400x225?text=Asking+How+Are+You",
                video: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=f-t9-yX3mY_Y2-zR", // Rick Astley for testing
                keyExpressions: [
                    { expression: "How're you doing?", note: "Contração informal de 'How are you doing?'. Muito comum em conversas casuais." },
                    { expression: "How's it going?", note: "Outra forma informal e muito comum de perguntar 'Como vão as coisas?'. A resposta típica é 'It's going well' ou 'Not bad'." },
                    { expression: "Not bad, just busy.", note: "Resposta comum que indica que as coisas estão bem, mas com alguma atividade. 'Not bad' é uma forma subestimada de dizer 'estou bem'." }
                ],
                guidance: "Ambas as expressões são equivalentes a 'Como você está?' ou 'Tudo bem?'. São usadas em contextos informais e são ótimas para iniciar uma conversa ou para um cumprimento rápido. Não espere uma resposta longa; geralmente, as pessoas respondem com 'Good', 'Fine', 'Not bad' e devolvem a pergunta.",
                extraSituations: [
                    { exp: "I'm good, thanks! = Estou bem, obrigado!" },
                    { exp: "Doing alright. = Indo bem." },
                    { exp: "Can't complain! = Não posso reclamar!" }
                ],
                customScenarioBoxes: [
                    { title: "Your Turn: Family Gathering", content: "Your aunt asks how you are. How do you respond?" },
                    { title: "Your Turn: First Date", content: "You meet your date. How do you start the conversation?" }
                ],
                deepStudy: {
                    title: "The Unspoken Rule of 'How Are You?'",
                    content: `In English, "How are you?" is often a greeting, not a literal question about your well-being. A simple "Good, thanks, and you?" is usually sufficient. Over-sharing can be awkward in casual contexts. Brazilians might be tempted to give a detailed answer, but in English, keep it brief unless it's a close friend asking in a more intimate setting.`
                },
                teacherNote: "Pay attention to the intonation. It's usually a friendly, rising tone. Avoid sounding like you're interrogating someone.",
                quiz: {
                    question: "What is a common, brief response to 'How's it going?'",
                    options: [
                        "I'm telling you my life story.",
                        "It's going terribly, thanks for asking.",
                        "Not bad, and you?",
                        "What do you want?"
                    ],
                    correct: 2,
                    explanation: "In casual English, a brief and positive response like 'Not bad' is expected, often followed by returning the question."
                },
                frequency: 90
            },
            {
                en: "Hi / Hello",
                pt: "Oi / Olá",
                scenario: "You walk into a small shop and want to acknowledge the cashier.",
                examples: [
                    "A: Hi!",
                    "B: Hello there! How can I help you?",
                    "A: Hello, just looking, thanks."
                ],
                image: "https://via.placeholder.com/400x225?text=Simple+Greeting",
                video: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=f-t9-yX3mY_Y2-zR", // Rick Astley for testing
                keyExpressions: [
                    { expression: "Hi", note: "A saudação mais comum e informal. Pode ser usada em quase todas as situações casuais." },
                    { expression: "Hello", note: "Um pouco mais formal que 'Hi', mas ainda muito comum. Pode ser usado em situações formais e informais." }
                ],
                guidance: "Use 'Hi' ou 'Hello' para cumprimentos gerais. 'Hi' é mais casual e 'Hello' é um pouco mais formal, mas ambos são amplamente aceitos. São perfeitos para situações rápidas e diretas.",
                extraSituations: [
                    { exp: "Hi everyone! = Oi pessoal!" },
                    { exp: "Hello, is anyone there? = Olá, tem alguém aí?" }
                ],
                customScenarioBoxes: [
                    { title: "Your Turn: Passing by", content: "You pass a colleague in the hallway. What do you say?" },
                    { title: "Your Turn: Phone Call", content: "Answering an unknown number. How do you start?" }
                ],
                deepStudy: {
                    title: "The Power of Simplicity",
                    content: `Sometimes, the simplest greetings are the most versatile. 'Hi' and 'Hello' are universally understood and can be adapted to almost any situation. The key is your tone and body language.`
                },
                teacherNote: "Practice saying 'Hi' and 'Hello' with different intonations: friendly, neutral, and slightly formal. Notice how the meaning changes.",
                quiz: {
                    question: "When is 'Hi' generally preferred over 'Hello'?",
                    options: [
                        "In a very formal business meeting.",
                        "When answering a customer service call.",
                        "When greeting a close friend.",
                        "When addressing a large, unknown audience."
                    ],
                    correct: 2,
                    explanation: "'Hi' is more casual and is often preferred when greeting close friends or in informal settings."
                },
                frequency: 95
            },
            {
                en: "Good morning / Good afternoon / Good evening",
                pt: "Bom dia / Boa tarde / Boa noite",
                scenario: "You arrive at work in the morning and greet your team.",
                examples: [
                    "A: Good morning, everyone!",
                    "B: Morning, John! How are you?",
                    "A: Good afternoon, class. Please take your seats.",
                    "B: Good evening, sir. Your table is ready."
                ],
                image: "https://via.placeholder.com/400x225?text=Time-Specific+Greeting",
                video: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=f-t9-yX3mY_Y2-zR", // Rick Astley for testing
                keyExpressions: [
                    { expression: "Good morning", note: "Usado da manhã até o meio-dia. Pode ser abreviado para 'Morning!' em contextos informais." },
                    { expression: "Good afternoon", note: "Usado do meio-dia até o pôr do sol." },
                    { expression: "Good evening", note: "Usado do pôr do sol em diante. É um cumprimento, não uma despedida (para despedida, use 'Good night')." }
                ],
                guidance: "Estas são saudações formais e educadas, dependendo da hora do dia. São apropriadas para quase todas as situações, desde o ambiente de trabalho até o atendimento ao cliente. Lembre-se que 'Good night' é uma despedida, não um cumprimento.",
                extraSituations: [
                    { exp: "Morning, boss! = Bom dia, chefe!" },
                    { exp: "Good evening, ladies and gentlemen. = Boa noite, senhoras e senhores." }
                ],
                customScenarioBoxes: [
                    { title: "Your Turn: Hotel Check-in", content: "You arrive at a hotel in the evening. How do you greet the receptionist?" },
                    { title: "Your Turn: School Assembly", content: "You are a teacher greeting your students in the morning." }
                ],
                deepStudy: {
                    title: "The 'Good' in Greetings",
                    content: `The word 'Good' in these greetings emphasizes a wish for the other person to have a pleasant part of the day. While 'Morning!' is common informally, 'Good morning' retains a slightly more formal or complete feel.`
                },
                teacherNote: "Many Brazilians confuse 'Good evening' with 'Good night'. Emphasize that 'Good evening' is for arriving/greeting, and 'Good night' is for leaving/going to bed.",
                quiz: {
                    question: "Which greeting would you use when arriving at a restaurant at 8 PM?",
                    options: [
                        "Good morning",
                        "Good afternoon",
                        "Good evening",
                        "Good night"
                    ],
                    correct: 2,
                    explanation: "'Good evening' is used for greetings in the evening. 'Good night' is for saying goodbye or when someone is going to bed."
                },
                frequency: 80
            }
        ]
    },
    {
        category: "Brazilian Informal Greetings (and English Equivalents)",
        introSituation: "You want to greet someone informally, Brazilian style, but in English. What are the best options?",
        expressions: [
            {
                en: "Long time no see! / Stranger!",
                pt: "Oi sumido(a)! / Quanto tempo!",
                scenario: "You unexpectedly run into an old friend you haven't seen in years at a shopping mall.",
                examples: [
                    "A: Hey, John! Long time no see!",
                    "B: Sarah! Wow, stranger! How have you been?",
                    "A: It's been ages! How's life treating you?"
                ],
                image: "https://via.placeholder.com/400x225?text=Long+Time+No+See",
                video: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=f-t9-yX3mY_Y2-zR", // Rick Astley for testing
                keyExpressions: [
                    { expression: "Long time no see!", note: "Tradução literal de 'Há muito tempo que não nos vemos', mas é uma expressão idiomática comum e amigável em inglês para 'Oi sumido(a)!'. É informal." },
                    { expression: "Stranger!", note: "Usado de forma carinhosa e brincalhona para alguém que você não vê há muito tempo. É como dizer 'Você sumiu!'." },
                    { expression: "It's been ages!", note: "Significa 'Faz muito tempo!' ou 'Faz uma eternidade!'. Reforça a ideia de que o reencontro é depois de um longo período." }
                ],
                guidance: "Para expressar o 'Oi sumido(a)!' brasileiro, 'Long time no see!' é a opção mais direta e comum. 'Stranger!' adiciona um toque mais pessoal e brincalhão. Ambas são muito informais e indicam um reencontro após um longo período.",
                extraSituations: [
                    { exp: "Where have you been? = Onde você esteve?" },
                    { exp: "It's good to see you again! = É bom te ver de novo!" }
                ],
                customScenarioBoxes: [
                    { title: "Your Turn: High School Reunion", content: "You see a classmate you haven't seen since graduation. How do you greet them?" },
                    { title: "Your Turn: Online Game", content: "An old gaming buddy logs in after months. What do you say?" }
                ],
                deepStudy: {
                    title: "The Informal 'How Are You?' After Absence",
                    content: `After 'Long time no see!', it's natural to follow up with a question about their well-being, like 'How have you been?' or 'How's life treating you?'. This shows genuine interest after a long absence.`
                },
                teacherNote: "Avoid literal translations like 'Hi disappeared!' for 'Oi sumido!'. Stick to the native expressions like 'Long time no see!' or 'Stranger!'.",
                quiz: {
                    question: "Which phrase is the best equivalent for 'Oi sumido(a)!'?",
                    options: [
                        "Hello, you disappeared!",
                        "Long time no see!",
                        "Good morning, where are you?",
                        "How are you, stranger?"
                    ],
                    correct: 1,
                    explanation: "'Long time no see!' is the most natural and common English idiom for 'Oi sumido(a)!'."
                },
                frequency: 75
            },
            {
                en: "You alright? (UK) / All good? (US)",
                pt: "Tudo certo? / Tudo bem?",
                scenario: "You pass a friend in the hallway at university, and you both are in a hurry.",
                examples: [
                    "A: Hey, you alright?",
                    "B: Yeah, all good, thanks! You?",
                    "A: All good here too, see ya!",
                    "A: All good?",
                    "B: Yeah, just heading to class."
                ],
                image: "https://via.placeholder.com/400x225?text=Quick+Check-in",
                video: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=f-t9-yX3mY_Y2-zR", // Rick Astley for testing
                keyExpressions: [
                    { expression: "You alright? (UK)", note: "Muito comum no Reino Unido como uma saudação casual, equivalente a 'Tudo bem?' ou 'Como vai?'. Não necessariamente espera uma resposta detalhada." },
                    { expression: "All good? (US)", note: "Comum nos EUA, também como uma saudação rápida para perguntar se está tudo bem. A resposta esperada é 'All good!' ou 'Yeah, all good'." }
                ],
                guidance: "Estas são formas super informais e rápidas de cumprimentar e perguntar 'Tudo bem?' ou 'Tudo certo?'. São perfeitas para encontros rápidos onde não há tempo para uma conversa longa. 'You alright?' é mais britânico, 'All good?' é mais americano.",
                extraSituations: [
                    { exp: "How's everything? = Como está tudo?" },
                    { exp: "Everything okay? = Tudo certo?" }
                ],
                customScenarioBoxes: [
                    { title: "Your Turn: Gym", content: "You see your gym buddy. What's a quick greeting?" },
                    { title: "Your Turn: Quick Coffee", content: "You grab a coffee with a friend before work. How do you check in?" }
                ],
                deepStudy: {
                    title: "The Phrasing of Casual Checks",
                    content: `These phrases are less about genuinely inquiring about deep problems and more about a quick, friendly acknowledgment. The intonation is key: a rising tone makes it a question, a falling tone can make it a statement of reassurance.`
                },
                teacherNote: "Brazilians often translate 'Tudo bem?' literally. Emphasize that 'You alright?' or 'All good?' are the natural, informal equivalents, not 'All good?' as a question about a specific problem.",
                quiz: {
                    question: "Which response is most appropriate for 'You alright?' in a casual setting?",
                    options: [
                        "I have a lot of problems, let me tell you.",
                        "Yeah, all good, thanks! You?",
                        "What do you mean?",
                        "I'm not alright."
                    ],
                    correct: 1,
                    explanation: "A brief, positive response is expected for these quick, informal greetings."
                },
                frequency: 88
            },
            {
                en: "What's up? / Sup? (very informal)",
                pt: "E aí? / Fala!",
                scenario: "You see your best friend hanging out at a park.",
                examples: [
                    "A: Yo, what's up?",
                    "B: Not much, just chilling. You?",
                    "A: Sup, man? Haven't seen you in a bit.",
                    "B: Hey! Just got here."
                ],
                image: "https://via.placeholder.com/400x225?text=Whats+Up+Greeting",
                video: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=f-t9-yX3mY_Y2-zR", // Rick Astley for testing
                keyExpressions: [
                    { expression: "What's up?", note: "Uma saudação muito informal e comum, equivalente a 'E aí?' ou 'O que está rolando?'. Não espera uma resposta detalhada sobre problemas, mas sim sobre o que a pessoa está fazendo." },
                    { expression: "Sup?", note: "Versão ainda mais abreviada e informal de 'What's up?'. Usada principalmente entre amigos muito próximos." },
                    { expression: "Not much, just chilling.", note: "Resposta comum para 'What's up?', indicando que não há nada de especial acontecendo, apenas relaxando." }
                ],
                guidance: "Estas são saudações extremamente informais, ideais para amigos próximos e pessoas da sua idade. 'What's up?' é mais comum, 'Sup?' é mais gíria. Evite usar em ambientes formais ou com pessoas que você não conhece bem. A intenção é perguntar 'O que você está fazendo?' ou 'Como vai?' de forma bem casual.",
                extraSituations: [
                    { exp: "Yo! = E aí! (gíria)" },
                    { exp: "How's everything going? = Como está tudo indo?" }
                ],
                customScenarioBoxes: [
                    { title: "Your Turn: Text Message", content: "You text a friend to see what they're doing. How do you start?" },
                    { title: "Your Turn: Gaming Lobby", content: "You join a game with your online friends. How do you greet them?" }
                ],
                deepStudy: {
                    title: "The 'What's Up' Culture",
                    content: `The "What's up?" greeting is deeply ingrained in informal American English. It's a quick way to acknowledge someone and briefly check in without committing to a long conversation. The typical response is equally brief, focusing on current activities rather than deep feelings.`
                },
                teacherNote: "Warn students about using 'What's up?' in formal settings. It can sound disrespectful or too casual. It's strictly for informal contexts.",
                quiz: {
                    question: "When is 'What's up?' most appropriate?",
                    options: [
                        "Greeting your professor.",
                        "Greeting your best friend.",
                        "Greeting a new client.",
                        "Greeting a police officer."
                    ],
                    correct: 1,
                    explanation: "'What's up?' is a very informal greeting best reserved for close friends."
                },
                frequency: 80
            },
            {
                en: "Morning everyone! / Hey everyone!",
                pt: "Bom dia pessoal! / E aí, galera!",
                scenario: "You enter your office in the morning and want to greet all your colleagues at once.",
                examples: [
                    "A: Morning everyone!",
                    "B: Morning, Sarah!",
                    "A: Hey everyone, let's get started with the meeting.",
                    "B: Hi, Mark!"
                ],
                image: "https://via.placeholder.com/400x225?text=Group+Greeting",
                video: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=f-t9-yX3mY_Y2-zR", // Rick Astley for testing
                keyExpressions: [
                    { expression: "Morning everyone!", note: "Uma forma comum e amigável de cumprimentar um grupo de pessoas pela manhã. 'Morning' é a versão abreviada e informal de 'Good morning'." },
                    { expression: "Hey everyone!", note: "Saudação informal e versátil para um grupo, pode ser usada a qualquer hora do dia. Equivalente a 'E aí, galera!' ou 'Olá a todos!'." }
                ],
                guidance: "Use estas expressões para cumprimentar um grupo de pessoas em um ambiente informal ou semi-formal, como o escritório, uma sala de aula ou um encontro de amigos. São diretas e eficientes para saudar várias pessoas ao mesmo tempo.",
                extraSituations: [
                    { exp: "Morning team! = Bom dia, equipe!" },
                    { exp: "Hi guys! = Oi pessoal! (informal, para grupos mistos ou masculinos)" },
                    { exp: "Hello everybody! = Olá a todos! (um pouco mais formal)" }
                ],
                customScenarioBoxes: [
                    { title: "Your Turn: Family Dinner", content: "You arrive at a family dinner. How do you greet everyone?" },
                    { title: "Your Turn: Online Class", content: "You join an online class. How do you greet your classmates?" }
                ],
                deepStudy: {
                    title: "Addressing a Group: Formality and Context",
                    content: `The choice between 'Morning everyone!' and 'Hello everybody!' depends on the formality. 'Everyone' is generally more casual and inclusive, while 'everybody' can feel slightly more formal or used in public speaking. 'Guys' is very common but some prefer 'folks' or 'team' for mixed groups.`
                },
                teacherNote: "For 'Bom dia pessoal!', 'Morning everyone!' or 'Morning team!' are excellent choices. Avoid 'Good morning people!' as it can sound unnatural or even rude.",
                quiz: {
                    question: "Which phrase is best for greeting your colleagues in the morning at the office?",
                    options: [
                        "Good morning, people!",
                        "Morning everyone!",
                        "Hey, you all!",
                        "What's up, office?"
                    ],
                    correct: 1,
                    explanation: "'Morning everyone!' is a natural and common way to greet a group of colleagues in the morning."
                },
                frequency: 85
            },
            {
                en: "Hey boss! / Morning, boss!",
                pt: "Fala chefe! / Bom dia, chefe!",
                scenario: "You see your manager in the hallway first thing in the morning.",
                examples: [
                    "A: Morning, boss! How's it going?",
                    "B: Morning, John! All good, thanks.",
                    "A: Hey boss, got a minute?",
                    "B: Sure, what's up?"
                ],
                image: "https://via.placeholder.com/400x225?text=Greeting+Boss",
                video: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=f-t9-yX3mY_Y2-zR", // Rick Astley for testing
                keyExpressions: [
                    { expression: "Morning, boss!", note: "Uma saudação informal e respeitosa para o seu chefe pela manhã. 'Boss' é um termo comum e aceitável em muitos ambientes de trabalho informais." },
                    { expression: "Hey boss!", note: "Ainda mais informal que 'Morning, boss!', usada para chamar a atenção do chefe de forma rápida e amigável." }
                ],
                guidance: "Estas expressões são adequadas para ambientes de trabalho mais descontraídos onde há uma relação amigável com o chefe. Em ambientes muito formais, use 'Good morning, [Mr./Ms. Last Name]' ou 'Good morning, [First Name]' se apropriado. 'Boss' é uma forma comum de se referir ao gerente em inglês informal.",
                extraSituations: [
                    { exp: "Good morning, [Manager's Name]! = Bom dia, [Nome do Gerente]!" },
                    { exp: "How are you, sir/ma'am? = Como está, senhor/senhora? (mais formal)" }
                ],
                customScenarioBoxes: [
                    { title: "Your Turn: Casual Office", content: "You work in a relaxed office. How do you greet your boss?" },
                    { title: "Your Turn: Formal Meeting", content: "You see your CEO before a big meeting. What's a formal greeting?" }
                ],
                deepStudy: {
                    title: "Navigating Workplace Greetings",
                    content: `The use of 'boss' is a cultural indicator of workplace informality. In more traditional or hierarchical environments, it might be seen as too casual. Always observe the company culture before adopting such greetings.`
                },
                teacherNote: "Explain that 'boss' is a common, informal term for a manager in English, unlike 'chefe' in Portuguese which can sometimes sound more authoritative. It implies a friendly, working relationship.",
                quiz: {
                    question: "In a very formal corporate environment, how should you greet your manager?",
                    options: [
                        "Hey boss!",
                        "Morning, boss!",
                        "Good morning, Mr. Smith.",
                        "What's up, chief?"
                    ],
                    correct: 2,
                    explanation: "In formal settings, using a title and last name (or just first name if the culture allows) is appropriate."
                },
                frequency: 70
            }
        ]
    }
];

// --- Global State Variables ---
let quizStates = JSON.parse(localStorage.getItem('quizStates')) || {};
let masteredExpressions = JSON.parse(localStorage.getItem('masteredExpressions')) || {};

// --- Core Rendering Function ---
function renderApp() {
    console.log("renderApp: Starting rendering process.");
    const root = document.getElementById('content-root');
    const refRoot = document.getElementById('reference-root');
    const loadingIndicator = document.getElementById('loading-indicator');

    if (!root || !refRoot || !loadingIndicator) {
        console.error("renderApp: Essential DOM elements not found. Aborting render.");
        return;
    }

    // Show loading indicator
    loadingIndicator.style.display = 'flex';

    try {
        let mainHtml = '';
        let refHtml = '';

        // IMPORTANT: Check expressionsData before iterating
        if (!expressionsData || !Array.isArray(expressionsData) || expressionsData.length === 0) {
            console.error("renderApp: expressionsData is invalid or empty. Cannot render content.");
            root.innerHTML = `<div class="text-red-500 text-center p-8">An error occurred while loading the content. Please try again later. <br> Error: expressionsData is invalid or empty.</div>`;
            loadingIndicator.style.display = 'none';
            return;
        }

        expressionsData.forEach((section, sIdx) => {
            mainHtml += `
                <div id="category-${sIdx}" class="mb-16">
                    <h3 class="text-3xl font-black text-amber-500 mb-8 uppercase tracking-tight">${section.category}</h3>
                    <p class="text-slate-400 text-lg mb-12">${section.introSituation}</p>
                    <div class="grid grid-cols-1 gap-12">
            `;

            section.expressions.forEach((item, iIdx) => {
                const itemId = `expression-${sIdx}-${iIdx}`;
                const isMastered = masteredExpressions[itemId];
                const quizState = quizStates[itemId];

                mainHtml += `
                    <div id="${itemId}" class="expression-card bg-slate-900 border border-slate-800 p-8 rounded-2xl flex flex-col lg:flex-row gap-8 items-start">
                        <div class="flex-1">
                            <div class="flex items-center justify-between mb-4">
                                <h4 class="text-2xl font-bold text-slate-100">${item.en}</h4>
                                <span class="text-amber-500 text-sm font-semibold">${item.frequency}% Common</span>
                            </div>
                            <p class="text-slate-400 text-lg mb-6">${item.pt}</p>

                            <!-- Scenario -->
                            <div class="bg-slate-800/50 border border-slate-700 p-4 rounded-xl mb-6">
                                <h5 class="text-amber-500 font-bold text-sm uppercase mb-2">Cenário Detalhado</h5>
                                <p class="text-slate-300">${item.scenario}</p>
                            </div>

                            <!-- Examples -->
                            <div class="mb-6">
                                <h5 class="text-slate-300 font-bold text-sm uppercase mb-2">Exemplos em Contexto</h5>
                                <ul class="list-disc list-inside text-slate-400 space-y-1">
                                    ${item.examples.map(ex => `<li>${ex}</li>`).join('')}
                                </ul>
                            </div>

                            <!-- Key Expressions -->
                            ${item.keyExpressions && item.keyExpressions.length > 0 ? `
                                <div class="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl mb-6">
                                    <h5 class="text-amber-500 font-bold text-sm uppercase mb-2">Expressões Chave</h5>
                                    <ul class="text-slate-200 space-y-2">
                                        ${item.keyExpressions.map(ke => `
                                            <li>
                                                <span class="font-semibold text-amber-300">${ke.expression}:</span> 
                                                <span class="text-slate-300">${ke.note}</span>
                                            </li>
                                        `).join('')}
                                    </ul>
                                </div>
                            ` : ''}

                            <!-- Guidance -->
                            ${item.guidance ? `
                                <div class="bg-blue-500/10 border border-blue-500/30 p-4 rounded-xl mb-6">
                                    <h5 class="text-blue-400 font-bold text-sm uppercase mb-2">Orientação para Brasileiros</h5>
                                    <p class="text-slate-300">${item.guidance}</p>
                                </div>
                            ` : ''}

                            <!-- Extra Situations -->
                            ${item.extraSituations && item.extraSituations.length > 0 ? `
                                <div class="mb-6">
                                    <h5 class="text-slate-300 font-bold text-sm uppercase mb-2">Situações Secundárias</h5>
                                    <div class="flex flex-wrap gap-2">
                                        ${item.extraSituations.map(ex => `
                                            <span class="text-[10px] px-2 py-1 bg-slate-800 border border-slate-700 rounded text-slate-400">
                                                ${ex.exp}
                                            </span>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}

                            <!-- Custom Scenario Boxes -->
                            ${item.customScenarioBoxes && item.customScenarioBoxes.length > 0 ? `
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                    ${item.customScenarioBoxes.map(box => `
                                        <div class="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
                                            <h5 class="text-slate-300 font-bold text-sm uppercase mb-2">${box.title}</h5>
                                            <p class="text-slate-400">${box.content}</p>
                                        </div>
                                    `).join('')}
                                </div>
                            ` : ''}

                            <!-- Deep Study -->
                            ${item.deepStudy ? `
                                <div class="bg-purple-500/10 border border-purple-500/30 p-4 rounded-xl mb-6">
                                    <h5 class="text-purple-400 font-bold text-sm uppercase mb-2">Deep Study: ${item.deepStudy.title}</h5>
                                    <p class="text-slate-300">${item.deepStudy.content}</p>
                                </div>
                            ` : ''}

                            <!-- Teacher's Insight -->
                            ${item.teacherNote ? `
                                <div class="bg-green-500/10 border border-green-500/30 p-4 rounded-xl mb-6">
                                    <h5 class="text-green-400 font-bold text-sm uppercase mb-2">Teacher's Insight</h5>
                                    <p class="text-slate-300">${item.teacherNote}</p>
                                </div>
                            ` : ''}

                            <!-- Quiz -->
                            ${item.quiz ? `
                                <div class="bg-red-500/10 border border-red-500/30 p-4 rounded-xl mb-6">
                                    <h5 class="text-red-400 font-bold text-sm uppercase mb-4">Quick Quiz</h5>
                                    <p class="text-slate-300 mb-4">${item.quiz.question}</p>
                                    <div class="space-y-2">
                                        ${item.quiz.options.map((option, optIdx) => `
                                            <button 
                                                class="quiz-option w-full text-left p-3 rounded-lg border border-slate-700 text-slate-300 
                                                ${quizState && quizState.answered && optIdx === item.quiz.correct ? 'correct' : ''}
                                                ${quizState && quizState.answered && optIdx === quizState.selected && optIdx !== item.quiz.correct ? 'incorrect' : ''}
                                                ${quizState && quizState.answered ? 'cursor-not-allowed opacity-70' : 'hover:bg-slate-700'}"
                                                onclick="checkQuizAnswer(${sIdx}, ${iIdx}, ${optIdx})"
                                                ${quizState && quizState.answered ? 'disabled' : ''}
                                            >
                                                ${option}
                                            </button>
                                        `).join('')}
                                    </div>
                                    ${quizState && quizState.answered ? `
                                        <p class="mt-4 text-sm ${quizState.selected === item.quiz.correct ? 'text-green-400' : 'text-red-400'}">
                                            ${quizState.selected === item.quiz.correct ? 'Correto!' : 'Incorreto.'} ${item.quiz.explanation}
                                        </p>
                                    ` : ''}
                                </div>
                            ` : ''}

                            <!-- Practice Writing -->
                            <div class="flex items-center gap-4 mt-8">
                                <div class="relative flex-grow">
                                    <input 
                                        type="text" 
                                        id="${itemId}-practice"
                                        placeholder="Practice writing the expression here..."
                                        class="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all placeholder:text-slate-700"
                                    >
                                    <div class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-700 group-focus-within:text-amber-500 transition-colors">
                                        <i class="fas fa-pen-nib"></i>
                                    </div>
                                </div>
                                <!-- Mastered Checkbox -->
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="form-checkbox h-5 w-5 text-amber-500 rounded border-slate-700 bg-slate-800 focus:ring-amber-500" 
                                        ${isMastered ? 'checked' : ''} onchange="toggleMastered(${sIdx}, ${iIdx})">
                                    <span class="ml-2 text-sm text-slate-400">Mastered</span>
                                </label>
                            </div>
                        </div>
                    </div>
                `;

                // Populate Reference Grid
                refHtml += `
                    <div class="bg-slate-900 border border-slate-800 p-6 rounded-xl group hover:border-amber-500/50 transition-colors">
                        <h4 class="text-xs font-black text-amber-500 mb-2 tracking-widest uppercase">${section.category}</h4>
                        <div class="mb-4">
                            <span class="block text-lg font-bold text-slate-100">${item.en}</span>
                            <span class="block text-sm text-slate-500 italic">${item.pt}</span>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            ${item.extraSituations.map(ex => `
                                <span class="text-[10px] px-2 py-1 bg-slate-800 border border-slate-700 rounded text-slate-400">
                                    ${ex.exp.split('=')[0].trim()}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                `;
            });

            mainHtml += `</div></div>`;
        });

        root.innerHTML = mainHtml;
        refRoot.innerHTML = refHtml;
        renderSidebarNav(); // Render sidebar after main content
        if (loadingIndicator) loadingIndicator.style.display = 'none'; // Hide loading indicator
        console.log("renderApp: Rendering complete.");

    } catch (error) {
        console.error("renderApp: An error occurred during rendering:", error);
        const root = document.getElementById('content-root');
        if (root) {
            root.innerHTML = `<div class="text-red-500 text-center p-8">An error occurred while loading the content. Please try again later. <br> Error: ${error.message}</div>`;
        }
        const loadingIndicator = document.getElementById('loading-indicator');
        if (loadingIndicator) {
            loadingIndicator.style.display = 'none';
        }
    }
}

// --- Sidebar Logic ---
const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const mainContentWrapper = document.getElementById('main-content-wrapper');

function toggleSidebar() {
    console.log("toggleSidebar: Toggling sidebar.");
    if (sidebar) sidebar.classList.toggle('open');
    if (sidebarOverlay) sidebarOverlay.classList.toggle('open');
    if (mainContentWrapper) mainContentWrapper.classList.toggle('shifted');
    if (sidebarToggle && sidebarToggle.querySelector('i')) {
        sidebarToggle.querySelector('i').classList.toggle('fa-bars');
        sidebarToggle.querySelector('i').classList.toggle('fa-times');
    }
}

function closeSidebar() {
    console.log("closeSidebar: Closing sidebar.");
    if (sidebar) sidebar.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('open');
    if (mainContentWrapper) mainContentWrapper.classList.remove('shifted');
    if (sidebarToggle && sidebarToggle.querySelector('i')) {
        sidebarToggle.querySelector('i').classList.remove('fa-times');
        sidebarToggle.querySelector('i').classList.add('fa-bars');
    }
}

if (sidebarToggle) sidebarToggle.addEventListener('click', toggleSidebar);
if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

// --- Scroll to Top Logic ---
const scrollToTopBtn = document.getElementById('scrollToTopBtn');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) { // Show button after scrolling 300px
        if (scrollToTopBtn) scrollToTopBtn.classList.add('show');
    } else {
        if (scrollToTopBtn) scrollToTopBtn.classList.remove('show');
    }
});

if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// --- Quiz and Mastered Logic ---
function checkQuizAnswer(sIdx, iIdx, selectedOptionIdx) {
    console.log(`checkQuizAnswer: Section ${sIdx}, Item ${iIdx}, Selected ${selectedOptionIdx}`);
    const itemId = `expression-${sIdx}-${iIdx}`;
    const item = expressionsData[sIdx].expressions[iIdx];

    quizStates[itemId] = {
        answered: true,
        selected: selectedOptionIdx,
        correct: item.quiz.correct
    };
    localStorage.setItem('quizStates', JSON.stringify(quizStates));
    renderApp(); // Re-render to show feedback
}

function toggleMastered(sIdx, iIdx) {
    console.log(`toggleMastered: Section ${sIdx}, Item ${iIdx}`);
    const itemId = `expression-${sIdx}-${iIdx}`;
    masteredExpressions[itemId] = !masteredExpressions[itemId];
    localStorage.setItem('masteredExpressions', JSON.stringify(masteredExpressions));
    // For simplicity, a full re-render works, but for performance, target specific element
}

// --- Sidebar Navigation Rendering ---
function renderSidebarNav() {
    console.log("renderSidebarNav: Rendering sidebar navigation.");
    const sidebarNav = document.getElementById('sidebar-nav');
    if (!sidebarNav) {
        console.error("renderSidebarNav: Sidebar navigation element not found.");
        return;
    }
    let navHtml = '';

    // IMPORTANT: Check expressionsData again before iterating for sidebar
    if (!expressionsData || !Array.isArray(expressionsData) || expressionsData.length === 0) {
        console.warn("renderSidebarNav: expressionsData is invalid or empty. Cannot render sidebar navigation.");
        sidebarNav.innerHTML = `<p class="text-red-400 text-sm">No content available for navigation.</p>`;
        return;
    }

    expressionsData.forEach((section, sIdx) => {
        navHtml += `
            <div class="mb-4">
                <a href="#category-${sIdx}" class="text-slate-400 hover:text-amber-500 font-bold text-sm uppercase block mb-2" onclick="closeSidebar()">
                    ${section.category}
                </a>
                <ul class="ml-3 border-l border-slate-700 space-y-1">
                    ${section.expressions.map((item, iIdx) => `
                        <li>
                            <a href="#expression-${sIdx}-${iIdx}" class="text-slate-500 hover:text-slate-300 text-xs block py-1 pl-3" onclick="closeSidebar()">
                                ${item.en}
                            </a>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    });
    sidebarNav.innerHTML = navHtml;
    console.log("renderSidebarNav: Sidebar navigation rendering complete.");
}

// Initialize on DOMContentLoaded for faster initial render
document.addEventListener('DOMContentLoaded', () => {
    console.log("DOMContentLoaded: DOM fully loaded and parsed. Attempting to render app.");
    renderApp();
});