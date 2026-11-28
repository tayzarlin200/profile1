console.log("main.js を読み込みました");
function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、久しぶりですね！何がお探しですか？";   
}

function answer() {
    const question = document.getElementById("question").value;
    let message = "";
    if (question === "趣味は？") {
        message = "ゲームとアニメです。";
    } else if (question === "好きな食べ物は？") {
        message = "カレーです。";
    } else if (question === "出身は？") {
        message = "ミャンマーです。";
    } else {
        message = "その質問には、まだ答えられません。";
    }
    document.getElementById("reply").textContent = message;
}