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

function answer() {
    const question = document.getElementById("question").value;
    const replyBox = document.getElementById("reply");
    replyBox.classList.remove("unknown");
    let message = "";
    if (hasWord(question, hobbyWords)) {
        message = "ゲームと散歩です。";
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
        replyBox.classList.add("unknown");
    }
    replyBox.textContent = message;
}