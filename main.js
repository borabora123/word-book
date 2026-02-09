/**
 * Diplomat's Dial: Global Cooperation Mastery
 * Comprehensive Categorized Content with 3 Formality Levels
 */

const diplomacyExpressions = [
    // --- Category: Meeting (대면 회의) ---
    {
        category: "meeting",
        levels: [
            { en: "Let's get started with the first item on the list.", ko: "리스트의 첫 번째 항목부터 시작하겠습니다.", exEn: "If we're all here, let's get started.", exKo: "다들 오셨으니 시작해 볼까요?" },
            { en: "I'd like to bring the first item on the agenda to the table.", ko: "의제의 첫 번째 항목을 논의해 보고자 합니다.", exEn: "If everyone is ready, I'd like to bring the first item to the table.", exKo: "모두 준비되셨다면, 첫 번째 의제를 논의해 봅시다." },
            { en: "May I formally move to introduce the first item for our deliberation?", ko: "심의를 위해 정식으로 첫 번째 안건을 상정해도 되겠습니까?", exEn: "With your permission, I move to introduce the first item.", exKo: "허락해주신다면, 첫 번째 안건을 상정하겠습니다." }
        ]
    },
    {
        category: "meeting",
        levels: [
            { en: "What's your institution's take on this?", ko: "이에 대한 귀 기관의 생각은 어떠신가요?", exEn: "Before we decide, what's your take on this?", exKo: "결정하기 전에, 이에 대한 생각은 어떠신가요?" },
            { en: "Could you please clarify your institution's stance on this proposal?", ko: "이 제안에 대한 귀 기관의 입장을 명확히 해주실 수 있습니까?", exEn: "To avoid any misunderstanding, could you clarify your stance?", exKo: "오해를 피하기 위해, 입장을 명확히 밝혀주실 수 있을까요?" },
            { en: "We would be grateful if you could formally elaborate on your organization's position.", ko: "귀 기관의 입장에 대해 공식적으로 상세히 설명해 주시면 감사하겠습니다.", exEn: "To align our goals, please elaborate on your position.", exKo: "목표를 정렬하기 위해 입장을 상세히 설명해 주세요." }
        ]
    },
    {
        category: "meeting",
        levels: [
            { en: "We're okay with it, but the timing is a bit tight.", ko: "괜찮긴 한데, 타이밍이 좀 빠듯하네요.", exEn: "The idea is good, but the timing is tight.", exKo: "아이디어는 좋은데 타이밍이 좀 그렇네요." },
            { en: "We are in general agreement, but we have some reservations about the timeline.", ko: "전반적으로 동의하지만, 일정에 대해서는 약간의 우려가 있습니다.", exEn: "The plan is solid. However, we have some reservations about the timeline.", exKo: "계획은 확실합니다. 하지만 일정에 대해서는 재고가 필요합니다." },
            { en: "While we support the core objectives, we must express our concern regarding the proposed schedule.", ko: "핵심 목표에는 찬성하나, 제안된 일정에 대해서는 정식으로 우려를 표해야겠습니다.", exEn: "We support you, but must express concern regarding the schedule.", exKo: "지지합니다만, 일정에 대해서는 우려를 표할 수밖에 없습니다." }
        ]
    },

    // --- Category: Protocol (의전 및 영접) ---
    {
        category: "protocol",
        levels: [
            { en: "It's great to have you here at our office.", ko: "저희 사무실에 와주셔서 정말 반갑습니다.", exEn: "Welcome! It's great to have you here.", exKo: "환영합니다! 오셔서 정말 좋네요." },
            { en: "It is a great honor to host such a distinguished delegation at our institution.", ko: "귀한 사절단을 저희 기관에 모시게 되어 대단히 영광입니다.", exEn: "On behalf of the President, it is an honor to host your delegation.", exKo: "총장님을 대신하여, 사절단을 모시게 되어 영광입니다." },
            { en: "We are profoundly honored by the presence of your esteemed delegation today.", ko: "오늘 귀하의 존귀한 사절단의 방문을 받게 되어 깊은 영광으로 생각합니다.", exEn: "Our institution is profoundly honored by your presence.", exKo: "저희 기관은 귀하의 방문을 더할 나위 없는 영광으로 생각합니다." }
        ]
    },
    {
        category: "protocol",
        levels: [
            { en: "Here's a small gift to say thanks for working with us.", ko: "함께 일해주셔서 감사하다는 의미의 작은 선물입니다.", exEn: "I hope you like it. It's a small gift for you.", exKo: "마음에 드셨으면 좋겠네요. 작은 선물이에요." },
            { en: "Please accept this small token of our appreciation for your partnership.", ko: "저희 협력에 대한 감사의 의미로 드리는 작은 선물을 받아주십시오.", exEn: "Before you leave, please accept this small token of appreciation.", exKo: "떠나시기 전, 감사의 마음을 담은 작은 선물을 받아주세요." },
            { en: "We would be pleased if you would accept this commemorative gift as a symbol of our enduring cooperation.", ko: "저희의 지속적인 협력의 상징으로 드리는 이 기념 선물을 받아주시면 기쁘겠습니다.", exEn: "Please accept this gift as a symbol of our cooperation.", exKo: "협력의 상징으로 이 가비운 선물을 수락해 주시기 바랍니다." }
        ]
    },

    // --- Category: Social (네트워킹) ---
    {
        category: "social",
        levels: [
            { en: "I've heard you've been doing great things lately.", ko: "요즘 정말 대단한 일을 하고 계신다고 들었어요.", exEn: "Keep it up! I've heard great things.", exKo: "계속 힘내세요! 좋은 소식 많이 들었습니다." },
            { en: "I've heard wonderful things about your recent initiatives in sustainable development.", ko: "지속 가능한 개발 분야에서 귀하가 최근 추진하신 프로젝트에 대해 좋은 이야기를 많이 들었습니다.", exEn: "You’ve been busy! I've heard wonderful things about your initiatives.", exKo: "바쁘셨겠군요! 추진하시는 사업들에 대해 극찬을 많이 들었습니다." },
            { en: "Your organization's leadership in sustainable initiatives has been widely noted and admired.", ko: "지속 가능한 사업에 있어서 귀 기관의 리더십은 널리 알려져 있으며 큰 존경을 받고 있습니다.", exEn: "Your leadership has been widely noted and admired.", exKo: "귀하의 리더십은 업계에서 널리 인정받고 있으며 존경의 대상입니다." }
        ]
    },
    {
        category: "social",
        levels: [
            { en: "How's the food? Hope you like it.", ko: "음식은 어때요? 마음에 들면 좋겠네요.", exEn: "Is it okay? How's the food?", exKo: "괜찮나요? 음식은 어때요?" },
            { en: "How are you finding the local cuisine? I hope you've had a chance to try some traditional dishes.", ko: "현지 음식은 입에 맞으시나요? 전통 요리를 맛볼 기회가 있으셨길 바랍니다.", exEn: "Food is a great part of culture. How are you finding the local cuisine?", exKo: "음식은 문화의 큰 부분이죠. 현지 음식은 어떠신가요?" },
            { en: "We hope the local culinary offerings have been to your satisfaction during your stay.", ko: "체류하시는 동안 이곳의 미식이 귀하의 만족에 부합하였기를 희망합니다.", exEn: "We hope the culinary offerings have been to your satisfaction.", exKo: "제공해 드린 음식들이 귀하의 취향에 맞으셨기를 바랍니다." }
        ]
    },

    // --- Category: Online (온라인 회의) ---
    {
        category: "online",
        levels: [
            { en: "I think you're muted. Can you check your mic?", ko: "음소거 되신 것 같아요. 마이크 확인해 보실래요?", exEn: "Wait, I think you're muted.", exKo: "잠시만요, 음소거 되신 것 같아요." },
            { en: "Forgive me, but I believe you are on mute. Could you check your microphone settings?", ko: "죄송합니다만, 마이크가 꺼져 있는 것 같습니다. 설정을 확인해 주시겠어를?", exEn: "We can't hear you. I believe you are on mute.", exKo: "말소리가 들리지 않네요. 음소거가 되어 있는 것 같습니다." },
            { en: "Apologies for the interruption, but it appears your audio connection is currently silent. Please kindly verify your microphone status.", ko: "방해해서 죄송합니다만, 현재 오디오 연결이 무음 상태인 것으로 보입니다. 마이크 상태를 확인해 주시면 감사하겠습니다.", exEn: "Apologies, but please verify your microphone status.", exKo: "죄송합니다만, 마이크 상태 확인을 정중히 부탁드립니다." }
        ]
    }
];

// State Management
let currentFilter = 'meeting';
let visibleLevels = { 1: true, 2: true, 3: true };
let isShuffle = false;
let filteredList = [];
let currentIndex = 0;
let savedVocab = JSON.parse(localStorage.getItem('lingoflow_vocab')) || [];

// DOM Elements
const landingSection = document.getElementById('landing');
const studyViewSection = document.getElementById('study-view');
const landingCards = document.querySelectorAll('.landing-card');
const studyNavBtns = document.querySelectorAll('.nav-btn');
const backBtn = document.getElementById('back-to-landing');

const levelInputs = document.querySelectorAll('.level-checkbox input');
const expressionContainer = document.getElementById('expression-container');

const vocabSection = document.getElementById('vocab');
const aiSection = document.getElementById('ai');
const navLinks = document.querySelectorAll('.nav-links a');

const prevVocabBtn = document.getElementById('prev-expr');
const nextVocabBtn = document.getElementById('next-expr');
const addAllVocabBtn = document.getElementById('add-all-vocab');
const dateEl = document.getElementById('current-date');
const categoryBadge = document.getElementById('category-badge');

// Set Date
const today = new Date();
const formattedDate = today.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
dateEl.innerText = formattedDate;

function getCategoryLabel(cat) {
    const labels = {
        meeting: "대면 회의",
        protocol: "의전 및 영접",
        social: "네트워킹",
        online: "온라인 회의",
        shuffle: "종합 랜덤 학습"
    };
    return labels[cat] || "전체";
}

function getLevelLabel(lv) {
    const labels = {
        1: "Lv 1. Casual",
        2: "Lv 2. Standard",
        3: "Lv 3. Formal"
    };
    return labels[lv] || `Lv ${lv}`;
}

// Logic
function selectCategory(cat) {
    currentFilter = cat;
    isShuffle = (cat === 'shuffle');

    landingSection.classList.add('hidden');
    vocabSection.classList.add('hidden');
    aiSection.classList.add('hidden');
    studyViewSection.classList.remove('hidden');

    studyNavBtns.forEach(btn => {
        if (btn.dataset.category === cat) btn.classList.add('active');
        else btn.classList.remove('active');
    });

    applyFilterAndShuffle();
    currentIndex = 0;
    updateDailySection();
}

function applyFilterAndShuffle() {
    let list = (currentFilter === 'all' || isShuffle)
        ? [...diplomacyExpressions]
        : diplomacyExpressions.filter(item => item.category === currentFilter);

    if (isShuffle) {
        list = shuffleArray([...list]);
    }

    filteredList = list;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Mini Dictionary Data: 국제협력/외교 전문 용어 사전
const miniDictionary = {
    "agenda": "의제, 안건 (회의에서 다루기로 한 주제)",
    "deliberation": "심의, 토의 (신중한 고려나 논의)",
    "proposal": "제안, 제의",
    "clarify": "명확하게 하다, 분명히 말하다",
    "stance": "입장, 태도 (어떤 사안에 대한 공식적 입장)",
    "elaborate": "상세히 설명하다, 정교하게 다듬다",
    "reservations": "의구심, 거리낌 (동의는 하지만 마음 한구석에 남는 우려)",
    "objectives": "목표, 목적",
    "delegation": "대표단, 사절단",
    "distinguished": "유명한, 고결한 (존경받는 인물이나 단체)",
    "presence": "참석, 존재감",
    "commemorative": "기념의, 기념이 되는",
    "token": "징표, 표시 (감사의 뜻 등을 담은 상징물)",
    "partnership": "협력 관계, 파트너십",
    "enduring": "지속적인, 오래가는",
    "initiatives": "주도권, 계획 (새로운 프로젝트나 활동)",
    "admired": "존경받는, 칭송받는",
    "culinary": "요리의, 음식의",
    "satisfaction": "만족",
    "interruption": "방해, 중단",
    "silent": "말 없는, 고요한 (오디오 연결이 없는 상태)",
    "negotiations": "협상, 절충",
    "alignment": "정렬, 협조 (목표나 방향을 맞추는 것)",
    "esteemed": "존경받는, 귀중한",
    "profoundly": "깊이, 대단히 (격조 높은 표현에서 강조를 위해 사용)",
    "accord": "합의, 일치 (공식적인 평화나 협동의 계약)",
    "finding": "...라고 생각하다, ...함을 느끼다 (어떤 것에 대한 소감이나 의견을 물을 때 사용)",
    "host": "주최하다, 모시다",
    "verify": "확인하다, 검증하다",
    "cuisine": "요리, 음식",
    "traditional": "전통적인",
    "leadership": "지도력, 리더십"
};

function renderInteractiveText(text, container) {
    container.innerHTML = '';
    const words = text.split(/(\s+)/); // Keep spaces

    words.forEach(word => {
        if (/\s+/.test(word)) {
            container.appendChild(document.createTextNode(word));
        } else {
            const cleanWord = word.replace(/[.,?!'"]/g, '').toLowerCase();
            const hasDefinition = miniDictionary[cleanWord] !== undefined;

            if (hasDefinition) {
                const span = document.createElement('span');
                span.className = 'clickable-word';
                span.innerText = word;
                span.addEventListener('click', (e) => showTooltip(e, cleanWord, word));
                container.appendChild(span);
            } else {
                // 내장 사전에 없는 일반 단어는 클릭 불가능하게 텍스트로 추가
                container.appendChild(document.createTextNode(word));
            }
        }
    });
}

const tooltip = document.getElementById('word-tooltip');
const tooltipContent = document.getElementById('tooltip-content');

function showTooltip(e, cleanWord, originalWord) {
    e.stopPropagation();
    const meaning = miniDictionary[cleanWord];

    let content = `<strong>${originalWord}</strong>`;
    if (meaning) {
        content += `<p>${meaning}</p>`;
        content += `<a href="https://en.dict.naver.com/#/search?query=${cleanWord}" target="_blank" class="ext-link">상세 사전 검색 →</a>`;
    } else {
        // 이 블록은 로직상 도달하지 않아야 하지만 안전을 위해 친절하게 알림
        content += `<p>실무 핵심 단어 위주로 해설을 제공하고 있습니다.</p>`;
        content += `<a href="https://en.dict.naver.com/#/search?query=${cleanWord}" target="_blank" class="ext-link">외부 사전에서 보기 →</a>`;
    }

    tooltipContent.innerHTML = content;
    tooltip.classList.remove('hidden');

    // Position tooltip
    const rect = e.target.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    tooltip.style.top = `${rect.top - tooltipRect.height - 10 + window.scrollY}px`;
    tooltip.style.left = `${rect.left + (rect.width / 2) - (tooltipRect.width / 2)}px`;
}

// Global click to hide tooltip
document.addEventListener('click', () => {
    if (tooltip) tooltip.classList.add('hidden');
});

function updateDailySection() {
    if (filteredList.length === 0) return;
    const item = filteredList[currentIndex % filteredList.length];
    categoryBadge.innerText = getCategoryLabel(item.category);

    expressionContainer.innerHTML = '';

    item.levels.forEach((expr, idx) => {
        const lv = idx + 1;
        if (!visibleLevels[lv]) return;

        const isSaved = savedVocab.some(v => v.expression === expr.en);

        const itemEl = document.createElement('div');
        itemEl.className = 'expression-item';
        itemEl.innerHTML = `
            <div class="level-label">${getLevelLabel(lv)}</div>
            <div class="expr-main"></div>
            <div class="expr-ko">${expr.ko}</div>
            <div class="expr-footer">
                <div class="expr-example">
                    <div class="ex-en"></div>
                    <div class="ex-ko">${expr.exKo}</div>
                </div>
                <button class="btn-save-mini ${isSaved ? 'added' : ''}" data-idx="${idx}">
                    ${isSaved ? '저장됨' : '저장'}
                </button>
            </div>
        `;

        // Interactive Text Rendering
        const mainExprTarget = itemEl.querySelector('.expr-main');
        const exampleTarget = itemEl.querySelector('.ex-en');
        renderInteractiveText(expr.en, mainExprTarget);
        renderInteractiveText(expr.exEn, exampleTarget);

        const saveBtn = itemEl.querySelector('.btn-save-mini');
        saveBtn.addEventListener('click', () => saveIndividualVocab(item, idx, saveBtn));

        expressionContainer.appendChild(itemEl);
    });

    if (expressionContainer.innerHTML === '') {
        expressionContainer.innerHTML = '<p style="text-align:center; padding: 2rem; color: var(--text-muted);">표시할 레벨을 선택해 주세요.</p>';
    }
}

function saveIndividualVocab(item, levelIdx, btn) {
    const expr = item.levels[levelIdx];
    if (!savedVocab.some(v => v.expression === expr.en)) {
        savedVocab.push({
            expression: expr.en,
            meaning: expr.ko,
            category: item.category,
            level: levelIdx + 1
        });
        localStorage.setItem('lingoflow_vocab', JSON.stringify(savedVocab));

        btn.innerText = '저장됨';
        btn.classList.add('added');
    }
}

// Event Listeners
landingCards.forEach(card => {
    card.addEventListener('click', () => selectCategory(card.dataset.category));
});

studyNavBtns.forEach(btn => {
    btn.addEventListener('click', () => selectCategory(btn.dataset.category));
});

levelInputs.forEach(input => {
    input.addEventListener('change', (e) => {
        visibleLevels[e.target.dataset.level] = e.target.checked;
        updateDailySection();
    });
});

backBtn.addEventListener('click', () => {
    studyViewSection.classList.add('hidden');
    landingSection.classList.remove('hidden');
    navLinks.forEach(l => l.classList.remove('active'));
    navLinks[0].classList.add('active');
});

const vocabList = document.getElementById('vocab-list');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);

        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        landingSection.classList.add('hidden');
        studyViewSection.classList.add('hidden');
        vocabSection.classList.add('hidden');
        aiSection.classList.add('hidden');

        if (targetId === 'daily') {
            landingSection.classList.remove('hidden');
        } else {
            document.getElementById(targetId).classList.remove('hidden');
            if (targetId === 'vocab') renderVocab();
        }
    });
});

// Navigation & Batch Save Logic
nextVocabBtn.addEventListener('click', () => {
    currentIndex++;
    updateDailySection();
});

prevVocabBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = filteredList.length - 1;
    }
    updateDailySection();
});

addAllVocabBtn.addEventListener('click', () => {
    const item = filteredList[currentIndex % filteredList.length];
    let addedCount = 0;

    item.levels.forEach((expr, idx) => {
        const lv = idx + 1;
        if (!visibleLevels[lv]) return;

        if (!savedVocab.some(v => v.expression === expr.en)) {
            savedVocab.push({
                expression: expr.en,
                meaning: expr.ko,
                category: item.category,
                level: lv
            });
            addedCount++;
        }
    });

    if (addedCount > 0) {
        localStorage.setItem('lingoflow_vocab', JSON.stringify(savedVocab));
        renderVocab();
        updateDailySection(); // To show 'Saved' on individual buttons

        addAllVocabBtn.innerText = `총 ${addedCount}개 저장됨!`;
        const originalBg = addAllVocabBtn.style.background;
        addAllVocabBtn.style.background = 'var(--accent)';
        addAllVocabBtn.style.color = 'white';

        setTimeout(() => {
            addAllVocabBtn.innerText = '단어장 저장';
            addAllVocabBtn.style.background = originalBg;
            addAllVocabBtn.style.color = '';
        }, 1500);
    }
});

function renderVocab() {
    if (!vocabList) return;
    vocabList.innerHTML = '';
    if (savedVocab.length === 0) {
        vocabList.innerHTML = '<p class="empty-msg" style="text-align:center; color:var(--text-muted); margin-top:2rem;">Your glossary is currently empty.</p>';
        return;
    }
    savedVocab.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card vocab-item';
        card.innerHTML = `
            <div class="vocab-info">
                <span class="badge" style="font-size:0.6rem; margin-bottom:0.2rem;">${getCategoryLabel(item.category).toUpperCase()} | LV ${item.level}</span>
                <h3>${item.expression}</h3>
                <p>${item.meaning}</p>
            </div>
            <button onclick="deleteVocab(${index})" style="color:var(--text-muted); cursor:pointer; border:none; background:none; font-size:0.8rem; font-weight:600;">삭제</button>
        `;
        vocabList.appendChild(card);
    });
}

window.deleteVocab = (index) => {
    savedVocab.splice(index, 1);
    localStorage.setItem('lingoflow_vocab', JSON.stringify(savedVocab));
    renderVocab();
};

// AI Chat
const aiSendBtn = document.getElementById('ai-send');
const aiInput = document.getElementById('ai-input');
const chatWindow = document.getElementById('chat-window');

if (aiSendBtn) {
    aiSendBtn.addEventListener('click', () => {
        const text = aiInput.value.trim();
        if (!text) return;
        addChatMessage('user', text);
        aiInput.value = '';
        setTimeout(() => {
            addChatMessage('system', `In a formal context, that sounds professional. For even higher formality, try: "I would like to convey my sincere appreciation for..."`);
        }, 1000);
    });
}

function addChatMessage(type, content) {
    if (!chatWindow) return;
    const msg = document.createElement('div');
    msg.className = `message ${type}`;
    msg.innerText = content;
    chatWindow.appendChild(msg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Initial Render
applyFilterAndShuffle();
updateDailySection();
