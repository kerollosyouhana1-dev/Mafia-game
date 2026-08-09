let roles = [];
let currentPlayer = 1;
let round = 0;

function startGame() {

    let players = parseInt(document.getElementById("players").value);

    if (players == 4) {
        roles = ["🔫 مافيا","🕵️ ظابط","💉 دكتور","👤 أهل البلد"];
    } else if (players == 6) {
        roles = ["🔫 مافيا","🕵️ ظابط","💉 دكتور","👤 أهل البلد","👤 أهل البلد","👤 أهل البلد"];
    } else if (players == 8) {
        roles = ["🔫 مافيا","🔫 مافيا","🕵️ ظابط","💉 دكتور","👤 أهل البلد","👤 أهل البلد","👤 أهل البلد","👤 أهل البلد"];
    } else if (players == 10) {
        roles = ["🔫 مافيا","🔫 مافيا","🕵️ ظابط","💉 دكتور","👤 أهل البلد","👤 أهل البلد","👤 أهل البلد","👤 أهل البلد","👤 أهل البلد","👤 أهل البلد"];
    } else {
        alert("اختر 4 أو 6 أو 8 أو 10 لاعبين");
        return;
    }

    currentPlayer = 1;
    showRole();
}

function showRole() {

    let random = Math.floor(Math.random() * roles.length);
    let role = roles.splice(random, 1)[0];

    document.getElementById("role").innerHTML =
    "🎭 دور اللاعب " + currentPlayer + "<br><br>" + role;

    currentPlayer++;
}

function nextPlayer() {

    if (roles.length == 0) {
        document.getElementById("role").innerHTML =
        "🌙 جميع اللاعبين عرفوا أدوارهم";
        return;
    }

    showRole();
}

function showRules() {
    alert(
"طريقة اللعب\n\n" +
"🔫 المافيا تختار شخصًا.\n" +
"🕵️ الظابط يحقق.\n" +
"💉 الدكتور يحمي.\n" +
"👤 أهل البلد يبحثون عن المافيا."
    );
}

function nextRound(){

    round++;

    if(round==1){
        document.getElementById("role").innerHTML="🌙 حل الليل";
    }
    else if(round==2){
        document.getElementById("role").innerHTML="🔫 المافيا افتحوا أعينكم";
    }
    else if(round==3){
        document.getElementById("role").innerHTML="💉 الدكتور اختار شخصًا";
    }
    else if(round==4){
        document.getElementById("role").innerHTML="🕵️ الظابط اختار شخصًا";
    }
    else if(round==5){
        document.getElementById("role").innerHTML="☀️ بدأ النهار";
    }
    else if(round==6){
        document.getElementById("role").innerHTML="🗳️ التصويت";
    }
    else{
        round=0;
        document.getElementById("role").innerHTML="🎙️ جولة جديدة";
    }

}
function hideRole() {
    document.getElementById("role").innerHTML =
    "📱 سلّم الموبايل للاعب التالي ثم اضغط (التالي)";
}