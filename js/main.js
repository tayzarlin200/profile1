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
    document.getElementById("log").appendChild(bubble);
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
}
    addMessage(question, "user");
    addMessage(message, who);
