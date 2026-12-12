console.log("main.js を読み込みました");
const hobbyWords = ["趣味", "好きなこと", "休みの日", "はまっている"];
const foodWords = ["食べ物", "ごはん"];
const hometownWords = ["出身", "どこから"];

const rules = [
    { words: ["嫌いな食べ物", "苦手な食べ物"], reply: "ピーマンが苦手です。" },
    { words: hobbyWords, reply: "ゲームと散歩です。" },
    { words: foodWords, reply: "カレーです。" },
    { words: hometownWords, reply: "名古屋です。" },
    { words: ["誕生日"], reply: "4月です。" },
    { words: ["好き"], reply: "ねこが好きです。" }
];

const favorites  = [
    { name: "カレー", comment: "辛いのが好きです。" },
    { name: "ラーメン", comment: "醬油ラーメンが好きです。" },
    { name: "寿司", comment: "サーモンが好きです。" }
]

const recommend = document.getElementById("recommend");

for (const item of favorites) {

    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = item.name;

    const comment = document.createElement("p");
    comment.textContent = item.comment;

    card.appendChild(title);
    card.appendChild(comment);

    recommend.appendChild(card);
}

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、久しぶりですね！何がお探しですか？";   
}

function hasWord(question, words) {
    for (const word of words) {
        console.log(word);
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

function addMessage(text, who) {
    // 吹き出しの部品を作る
    const bubble = document.createElement("p");
    // 受け取った文を入れる
    bubble.textContent = text;
     // bubble と、受け取った who（user か bot）の class を付ける
    bubble.className = "bubble " + who;
     // 会話の箱に足す
    const log = document.getElementById("log");
    log.scrollTop = log.scrollHeight;
    document.getElementById("log").appendChild(bubble);
    // const log = document.getElementById("log");
    // log.scrollTop = log.scrollHeight;
}

function findReply(question) {
    for (const rule of rules) {
        if (hasWord(question, rule.words)) {
            return rule.reply;
        }
    }
    return "";
}

function answer() {
    const question = document.getElementById("question").value;
    addMessage(question, "user");
    const message = findReply(question);
    if (message === "") {
        addMessage("その質問には、まだ答えられません。", "bot unknown");
    } else {
        addMessage(message, "bot");
    }
};

// 天気の API の返事から、使う値だけを写した（仮のデータ）
const weather = {
    daily: {
        time: ["2026-12-01", "2026-12-02"],
        temperature_2m_max: [17.6, 11.2],
        temperature_2m_min: [9.4, 6.6]
    }
};

console.log(weather.daily.temperature_2m_max[0]);
console.log(weather.daily.temperature_2m_min[1]);

let count = 0;

function showLength() {
    const question = document.getElementById("question").value;
    document.getElementById("char-count").textContent = question.length + "文字";
}

function clearLog() {
    document.getElementById("log").textContent = "";
    count = 0;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

function send(event) {
    event.preventDefault();
    answer();
    document.getElementById("question").value = "";
    showLength();
    count = count + 1;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

document.getElementById("ask-form").addEventListener("submit", send);
document.getElementById("greet-button").addEventListener("click", greet);
document.getElementById("question").addEventListener("change", showLength);
document.getElementById("clear-button").addEventListener("click", clearLog);