console.log("main.js を読み込みました");
const hobbyWords = ["趣味", "好きなこと", "休みの日", "はまっている"];
const foodWords = ["食べ物", "ごはん"];
const hometownWords = ["出身", "どこから"];
const singerwords = ["好きな歌手", "歌手"]
const gamewords = ["好きなゲーム", "ゲーム"]
const petwords = ["ペット", "猫", "犬"]
const sportwords = ["好きスポーツ", "スポーツ"]
const musicwords = ["好き音楽", "音楽"]
const bookwords = ["好きな本", "本"];
const hobbyRule = { words: hobbyWords, reply: "ゲームと散歩です。" };
console.log(hobbyRule);
console.log(hobbyRule.reply);
console.log(hobbyRule.words);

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

function answer() {
    const question = document.getElementById("question").value;
    const replyBox = document.getElementById("reply");
    replyBox.classList.remove("unknown");
    let message = "";
    let who = "bot";
    if (hasWord(question, hobbyRule.words)) {
        message = hobbyRule.reply;
    } else if (hasWord(question, foodWords) && question.includes("嫌い")) {
        message = "ピーマンが苦手です。";
    } else if (hasWord(question, foodWords)) {
        message = "カレーです。";
    } else if (hasWord(question, hometownWords)) {
        message = "ミャンマーです。";
    } else if (hasWord(question, singerwords)) {
        message = "Kendrik と Eminem";
    } else if (hasWord(question, gamewords)) {
        message = "最近は Magic Chess GO GO をやっています。";
    } else if (hasWord(question, petwords)) {
        message = "犬が好きです。";
    } else if (hasWord(question, sportwords)) {
        message = "サッカーが好きです。";
    } else if (hasWord(question, musicwords)) {
        message = "let her go by Passenger";
    } else if (hasWord(question, bookwords)) {
        message = "最近は『1984』を読んでいます。";
    } else {
        message = "その質問には、まだ答えられません。";
        who = "bot unknown";
    }
    addMessage(question, "user");
    addMessage(message, who);
}