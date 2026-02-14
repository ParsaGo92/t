// 20 سوال — می‌تونی متن، گزینه‌ها و تصویر رو ویرایش کنی
// correct: شماره گزینه درست (0..3)
const quiz = [
  { q:"کدام مورد «فسیلِ اثری» است؟", choices:["استخوان", "ردپا", "دندان", "صدف"], correct:1, topic: "فسیل اثری" },
  { q:"فسیل‌ها بیشتر در کدام نوع سنگ پیدا می‌شوند؟", choices:["آذرین", "رسوبی", "دگرگونی", "شیشه آتشفشانی"], correct:1, topic: "لایه‌ها" },
  { q:"کدام شرط به تشکیل فسیل کمک می‌کند؟", choices:["دفن سریع", "تابش شدید نور", "باد شدید", "گرمای زیاد"], correct:0, topic: "فسیل بدنی" },
  { q:"کدام گزینه نمونه «قالب» است؟", choices:["ردپا", "جای خالی صدف در سنگ", "اسکلت کامل", "کهربا"], correct:1, topic: "فسیل بدنی" },
  { q:"حشره در کهربا نمونهٔ کدام نوع حفظ‌شدن است؟", choices:["قالب", "مُغزی", "حفظ در رزین (کهربا)", "دگرگونی"], correct:2, topic: "فسیل بدنی" },

  { q:"کدام گزینه اطلاعاتی درباره محیط گذشته می‌دهد؟", choices:["فسیل‌ها", "برق", "باد", "سایه"], correct:0, topic: "فسیل اثری" },
  { q:"کدام لایه معمولاً قدیمی‌تر است؟", choices:["لایه پایین‌تر", "لایه بالاتر", "هر دو برابر", "هیچکدام"], correct:0, topic: "لایه‌ها" },
  { q:"فسیل شاخص بیشتر برای چه کاری است؟", choices:["تعیین سن نسبی لایه‌ها", "تعیین دمای هوا", "تعیین رنگ خاک", "تعیین سرعت باد"], correct:0, topic: "سن‌سنجی" },
  { q:"کدام مورد بهتر فسیل می‌شود؟", choices:["بخش نرم بدن", "پوسته و استخوان", "مو", "خون"], correct:1, topic: "فسیل بدنی" },
  { q:"کدام مورد جزء فسیل اثری است؟", choices:["صدف", "اسکلت", "مسیر حرکت", "دندان"], correct:2, topic: "فسیل اثری" },

  { q:"کدام مورد احتمال فسیل‌شدن را کم می‌کند؟", choices:["دفن سریع", "تجزیه در هوا", "نبود اکسیژن", "رسوب‌گذاری"], correct:1, topic: "لایه‌ها" },
  { q:"کدام گزینه درست‌تر است؟", choices:["همه جانداران فسیل می‌شوند", "فقط برخی شرایط باعث فسیل‌شدن می‌شود", "فسیل فقط در آذرین است", "فسیل با یک روز تشکیل می‌شود"], correct:1, topic: "فسیل بدنی" },
  { q:"فسیل‌ها بیشتر نشان‌دهندهٔ چه چیزی‌اند؟", choices:["زندگی گذشته", "آینده", "رنگ آسمان", "زمان روز"], correct:0, topic: "فسیل اثری" },
  { q:"رسوب یعنی…", choices:["مواد ته‌نشین‌شونده", "فقط آتش", "فقط هوا", "فقط نور"], correct:0, topic: "لایه‌ها" },
  { q:"کدام مورد «فسیل بدنی» است؟", choices:["ردپا", "لانه", "استخوان", "مسیر حرکت"], correct:2, topic: "فسیل بدنی" },

  { q:"کدام جمله علمی‌تر است؟", choices:["فسیل به ما گذشته را نشان می‌دهد", "فسیل خوشگل است", "فسیل صدا دارد", "فسیل نور تولید می‌کند"], correct:0, topic: "فسیل اثری" },
  { q:"کدام گزینه درست است؟", choices:["فسیل‌ها در سنگ‌های رسوبی بیشترند", "فسیل‌ها فقط در شیشه‌اند", "فسیل‌ها فقط در فلزات‌اند", "فسیل‌ها فقط در آذرین‌اند"], correct:0, topic: "لایه‌ها" },
  { q:"برای تشکیل فسیل زمان…", choices:["کوتاه است", "طولانی است", "بی‌اثر است", "فقط یک روز"], correct:1, topic: "لایه‌ها" },
  { q:"کدام مورد می‌تواند فسیل اثری باشد؟", choices:["صدف", "دندان", "رد حرکت", "استخوان"], correct:2, topic: "فسیل اثری" },
  { q:"جمع‌بندی: فسیل سندِ…", choices:["گذشته زمین", "امروز هوا", "نور خورشید", "صدا"], correct:0, topic: "فسیل اثری" },
];

let idx = 0;
const answers = new Array(quiz.length).fill(null);
let locked = false;
let userName = "";
let quizStartTime = null;
let quizFinished = false;
let score = 0;

// ===== ضد تقلب: Fingerprint + localStorage + صلابت =====
function generateFingerprint() {
  const data = [
    navigator.userAgent,
    navigator.language,
    screen.width + "x" + screen.height,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    navigator.hardwareConcurrency || "unknown",
    navigator.deviceMemory || "unknown"
  ].join("|");
  
  // ساده hash (fingerprint قوی‌تر)
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return "fp_" + Math.abs(hash).toString(36);
}

function hasAlreadyCompleted() {
  try {
    const savedFP = localStorage.getItem("koumani_fp");
    const savedDone = localStorage.getItem("koumani_exam_done");
    const currentFP = generateFingerprint();
    
    // اگر هم fingerprint منطبق و exam_done وجود دارد
    if (savedFP === currentFP && savedDone === "true") {
      return true;
    }
  } catch (e) {
    // در صورت خرابی localStorage
  }
  return false;
}

function markExamCompleted() {
  try {
    const fp = generateFingerprint();
    localStorage.setItem("koumani_fp", fp);
    localStorage.setItem("koumani_exam_done", "true");
    
    // محدودیت اضافی: sessionStorage
    sessionStorage.setItem("exam_completed_session", "true");
  } catch (e) {
    console.error("خرابی در ذخیره‌سازی:", e);
  }
}

function getCompletedScore() {
  try {
    const score = localStorage.getItem("koumani_exam_score");
    return score ? parseInt(score) : 0;
  } catch (e) {
    return 0;
  }
}

// ===== ذخیره و بازیابی پیشرفت (persistence) =====
function saveProgress() {
  try {
    if (quizStartTime !== null && !quizFinished && userName) {
      const state = {
        userName,
        idx,
        answers: answers.slice(),
        quizStartTime,
        timestamp: Date.now()
      };
      localStorage.setItem("koumani_progress", JSON.stringify(state));
    }
  } catch (e) {
    console.error("خرابی در ذخیره پیشرفت:", e);
  }
}

function restoreProgress() {
  try {
    const saved = localStorage.getItem("koumani_progress");
    if (!saved) return false;
    
    const state = JSON.parse(saved);
    
    // اگر آزمون قبلاً تمام شده، restore نکن
    if (hasAlreadyCompleted()) {
      localStorage.removeItem("koumani_progress");
      return false;
    }
    
    // فقط اگر progress نسبتاً تازه باشد (کمتر از ۲۴ ساعت)
    const age = Date.now() - state.timestamp;
    if (age > 24 * 60 * 60 * 1000) {
      localStorage.removeItem("koumani_progress");
      return false;
    }
    
    // بازیابی state
    userName = state.userName;
    idx = state.idx;
    quizStartTime = state.quizStartTime;
    for (let i = 0; i < state.answers.length; i++) {
      answers[i] = state.answers[i];
    }
    
    return true;
  } catch (e) {
    console.error("خرابی در بازیابی پیشرفت:", e);
    return false;
  }
}

// جلوگیری از reload/refresh بعد از شروع آزمون
function preventCheating() {
  // ذخیره پیشرفت هر ۵ ثانیه
  setInterval(() => {
    if (quizStartTime !== null && !quizFinished) {
      saveProgress();
    }
  }, 5000);
  
  window.addEventListener("beforeunload", (e) => {
    if (quizStartTime !== null && !quizFinished) {
      saveProgress(); // یک بار آخر ذخیره کن
      e.preventDefault();
      e.returnValue = "آزمون در حال انجام است. می‌خواهی خارج شوی؟";
      return false;
    }
  });
}

const $startScreen = document.getElementById("startScreen");
const $quizScreen = document.getElementById("quizScreen");
const $startBtn = document.getElementById("startBtn");
const $userInput = document.getElementById("userName");
const $nameError = document.getElementById("nameError");
const $illus = document.getElementById("illus");
const $qno = document.getElementById("qno");
const $bar = document.getElementById("bar");
const $question = document.getElementById("question");
const $options = document.getElementById("options");
const $status = document.getElementById("status");
const $next = document.getElementById("nextBtn");
const $final = document.getElementById("final");
const $resultMsg = document.getElementById("resultMsg");
const $scorePill = document.getElementById("scorePill");
const $percentText = document.getElementById("percentText");
const $rankText = document.getElementById("rankText");
const $leaderboard = document.getElementById("leaderboard");
const $leaderboardNote = document.getElementById("leaderboardNote");
const $userGreeting = document.getElementById("userGreeting");
const $viewLeaderboardBtn = document.getElementById("viewLeaderboardBtn");
const $closeLeaderboardBtn = document.getElementById("closeLeaderboardBtn");
const $leaderboardContainer = document.getElementById("leaderboardContainer");
const $viewAnalysisBtn = document.getElementById("viewAnalysisBtn");
const $closeAnalysisBtn = document.getElementById("closeAnalysisBtn");
const $analysisContainer = document.getElementById("analysisContainer");

let eventListenersInitialized = false;

function initResultButtons() {
  // Get elements each time - don't cache
  const $viewLeaderboardBtn = document.getElementById("viewLeaderboardBtn");
  const $closeLeaderboardBtn = document.getElementById("closeLeaderboardBtn");
  const $leaderboardContainer = document.getElementById("leaderboardContainer");
  const $viewAnalysisBtn = document.getElementById("viewAnalysisBtn");
  const $closeAnalysisBtn = document.getElementById("closeAnalysisBtn");
  const $analysisContainer = document.getElementById("analysisContainer");

  console.log("تهیه دکمه‌ها:", {
    viewAnalysisBtn: !!$viewAnalysisBtn,
    analysisContainer: !!$analysisContainer,
    closeAnalysisBtn: !!$closeAnalysisBtn
  });

  if ($viewLeaderboardBtn) {
    $viewLeaderboardBtn.onclick = () => {
      if ($leaderboardContainer) $leaderboardContainer.style.display = "block";
      $viewLeaderboardBtn.style.setProperty("display", "none", "important");
      if ($viewAnalysisBtn) $viewAnalysisBtn.style.setProperty("display", "none", "important");
    };
  }

  if ($closeLeaderboardBtn) {
    $closeLeaderboardBtn.onclick = () => {
      if ($leaderboardContainer) $leaderboardContainer.style.display = "none";
      if ($viewLeaderboardBtn) $viewLeaderboardBtn.style.setProperty("display", "inline-flex", "important");
      if ($viewAnalysisBtn) $viewAnalysisBtn.style.setProperty("display", "inline-flex", "important");
    };
  }

  if ($viewAnalysisBtn) {
    $viewAnalysisBtn.onclick = () => {
      const analysisContainer = document.getElementById("analysisContainer");
      const viewBtn = document.getElementById("viewAnalysisBtn");
      const leaderBtn = document.getElementById("viewLeaderboardBtn");
      
      renderAnalysis();
      if (analysisContainer) analysisContainer.style.display = "block";
      if (viewBtn) viewBtn.style.setProperty("display", "none", "important");
      if (leaderBtn) leaderBtn.style.setProperty("display", "none", "important");
    };
  }

  if ($closeAnalysisBtn) {
    $closeAnalysisBtn.onclick = () => {
      const analysisContainer = document.getElementById("analysisContainer");
      const viewBtn = document.getElementById("viewAnalysisBtn");
      const leaderBtn = document.getElementById("viewLeaderboardBtn");
      
      if (analysisContainer) analysisContainer.style.display = "none";
      if (viewBtn) viewBtn.style.setProperty("display", "inline-flex", "important");
      if (leaderBtn) leaderBtn.style.setProperty("display", "inline-flex", "important");
    };
  }
}

function renderAnalysis() {
  try {
    const topics = {
      "فسیل اثری": { correct: 0, total: 0 },
      "فسیل بدنی": { correct: 0, total: 0 },
      "لایه‌ها": { correct: 0, total: 0 },
      "سن‌سنجی": { correct: 0, total: 0 }
    };
    const wrongQuestions = [];
    const wrongQuestionsByTopic = {};

    quiz.forEach((q, i) => {
      const topic = q.topic || "سایر";
      if (!topics[topic]) topics[topic] = { correct: 0, total: 0 };
      topics[topic].total++;
      
      if (answers[i] === q.correct) {
        topics[topic].correct++;
      } else {
        wrongQuestions.push({ 
          num: i + 1, 
          text: q.q, 
          topic: topic,
          userChoice: answers[i] 
        });
        if (!wrongQuestionsByTopic[topic]) wrongQuestionsByTopic[topic] = [];
        wrongQuestionsByTopic[topic].push(i + 1);
      }
    });

    // Calculate all topics with performance
    const allTopics = [];
    let worstTopic = { name: "", percent: 101 };

    Object.entries(topics).forEach(([name, data]) => {
      if (data.total === 0) return;
      const percent = Math.round((data.correct / data.total) * 100);
      allTopics.push({ name, percent, data });
      if (percent < worstTopic.percent) worstTopic = { name, percent };
    });

    // Render Topics - Show ALL topics
    const topicList = document.getElementById("topicAnalysisList");
    if (topicList) {
      topicList.innerHTML = "";
      allTopics.forEach(topic => {
        const row = document.createElement("div");
        row.className = "topicRow";
        
        let colorClass = "bar-good";
        if (topic.percent < 40) colorClass = "bar-weak";
        else if (topic.percent < 70) colorClass = "bar-medium";

        row.innerHTML = `
          <div class="topicInfo">
            <span>${topic.name}</span>
            <span>${convertToFarsi(topic.data.correct)} / ${convertToFarsi(topic.data.total)}</span>
          </div>
          <div class="topicProgress">
            <div class="topicBar ${colorClass}" style="width: ${topic.percent}%"></div>
          </div>
        `;
        topicList.appendChild(row);
      });
    }

    // Render Wrong Questions
    const wrongList = document.getElementById("wrongQuestionsList");
    if (wrongList) {
      wrongList.innerHTML = "";
      
      wrongQuestions.forEach(wq => {
        const item = document.createElement("div");
        item.className = "wrongItem";
        
        // Find correct option text
        const qObj = quiz[wq.num - 1];
        const correctText = qObj.choices[qObj.correct];
        const userChoiceText = wq.userChoice !== null && wq.userChoice !== undefined ? qObj.choices[wq.userChoice] : "بدون پاسخ";

        item.innerHTML = `
          <div class="wrongHeader">
            <span>سوال ${convertToFarsi(wq.num)}</span>
            <span class="wrongLabel">نادرست</span>
          </div>
          <p class="wrongText">${wq.text}</p>
          <div class="wrongDetails">
            <div class="detailRow">
              <span class="detailLabel">پاسخ شما:</span>
              <span class="detailValue userChoice">${userChoiceText}</span>
            </div>
            <div class="detailRow">
              <span class="detailLabel">پاسخ درست:</span>
              <span class="detailValue correctChoice">${correctText}</span>
            </div>
          </div>
        `;
        wrongList.appendChild(item);
      });
    }

    // Render Insight
    const insightText = document.getElementById("analysisInsightText");
    if (insightText) {
      if (wrongQuestions.length === 0) {
        insightText.textContent = "عملکرد شما در همه مباحث متعادل بوده است.";
      } else {
        insightText.textContent = `بیشترین خطا در مبحث «${worstTopic.name}» بوده است.`;
      }
    }
  } catch (e) {
    console.error("خطا تحلیل میں:", e);
    alert("خطا در تحلیل. کنسول دیکھو.");
  }
}

// Handle name input
function updateButtonState(){
  const nameValue = $userInput.value.trim();
  $startBtn.disabled = nameValue.length === 0;
  if(nameValue.length > 0){
    $nameError.classList.remove("show");
    $nameError.textContent = "";
  }
}

$userInput.addEventListener("input", updateButtonState);
$userInput.addEventListener("keypress", (e) => {
  if(e.key === "Enter" && !$startBtn.disabled){
    startQuiz();
  }
});

// ===== بررسی ورود: آیا قبلاً آزمون داده شده؟ =====
function populateBlockedScreen() {
  const score = getCompletedScore();
  const warningText = document.getElementById("blockedWarningText");
  if (warningText) {
    warningText.textContent = `${userName}, شما قبلاً این آزمون را انجام داده‌اید. هر کاربر فقط یک‌بار می‌تواند در این آزمون شرکت کند.`;
  }
}

function checkExamStatus() {
  // ابتدا بررسی: آیا آزمون تکمیل شده؟
  if (hasAlreadyCompleted()) {
    const $startScreen = document.getElementById("startScreen");
    const $blockedScreen = document.getElementById("blockedScreen");
    
    // Use the name from input field if exists, otherwise use saved name
    const inputName = $userInput.value.trim();
    userName = inputName || localStorage.getItem("koumani_exam_name") || "کاربر";
    
    $startScreen.style.display = "none";
    $blockedScreen.style.display = "flex";
    
    populateBlockedScreen();
    return;
  }
  
  // دوم: بررسی پیشرفت ناتمام
  if (restoreProgress()) {
    // آزمون ناتمام پیدا شد! Restore کن
    userName = userName;
    $startScreen.style.display = "none";
    $quizScreen.style.display = "block";
    render();
  }
}


function scoreNow(){
  let s = 0;
  for(let i=0;i<quiz.length;i++){
    if(answers[i] === quiz[i].correct) s++;
  }
  return s;
}

function render(){
  // اگر آزمون تمام شده، ادامه ندی
  if(quizFinished){
    return;
  }
  
  locked = false;
  $final.classList.remove("show");
  $final.style.display = "none";

  const q = quiz[idx];
  $illus.src = "./assets/girl.png";
  $qno.textContent = `سؤال ${idx+1} از ${quiz.length}`;
  $bar.style.width = `${((idx+1)/quiz.length)*100}%`;
  $question.textContent = q.q;
  
  // نمایش پیام شخصی کاربر
  if(idx === 0){
    $userGreeting.textContent = `${userName}، آماده‌ای؟ 👀`;
  } else {
    $userGreeting.textContent = `${userName} • سؤال ${idx+1}`;
  }

  $options.innerHTML = "";
  q.choices.forEach((txt, i) => {
    const btn = document.createElement("div");
    btn.className = "opt";
    btn.textContent = txt;
    btn.addEventListener("click", () => choose(i));
    $options.appendChild(btn);
  });

  // نمایش جواب اگر قبلاً انتخاب شده است
  if(answers[idx] !== null){
    showAnswer(answers[idx], true); // lock شود بعد از نمایش
    // دکمه‌ها disabled نیستند (می‌تواند به سوال بعدی برود)
  }

  $next.disabled = answers[idx] === null;
  $next.textContent = idx === quiz.length-1 ? "پایان" : "بعدی";
  $status.textContent = `${convertToFarsi(scoreNow())} / ${convertToFarsi(quiz.length)}`;
}

function choose(choiceIndex){
  // اگر آزمون تمام شده یا locked است، عمل نکن
  if(quizFinished || locked) return;
  
  // جلوگیری از تغییر جواب بعد از انتخاب
  if(answers[idx] !== null) return;
  
  answers[idx] = choiceIndex;
  showAnswer(choiceIndex, true);
  $next.disabled = false;
}

function showAnswer(choiceIndex, lockIt){
  const q = quiz[idx];
  const opts = [...document.querySelectorAll(".opt")];

  opts.forEach((el, i) => {
    el.classList.remove("correct","wrong");
    if(i === q.correct) el.classList.add("correct");
    if(i === choiceIndex && choiceIndex !== q.correct) el.classList.add("wrong");
  });

  locked = !!lockIt;
  $status.textContent = `امتیاز فعلی: ${scoreNow()} / ${quiz.length}`;
}

function getMessageByScore(score){
  const percent = (score / quiz.length) * 100;
  if(percent >= 80) return "شروع خوبیه!";
  if(percent >= 60) return "تو مسیر یادگیری هستی";
  if(percent >= 40) return "هر بار امتحان کنی، قوی‌تر می‌شی";
  return "هر بار امتحان کنی، قوی‌تر می‌شی";
}

function getSubtextByScore(score){
  const percent = (score / quiz.length) * 100;
  if(percent >= 80) return "نتایج عالی است!";
  if(percent >= 60) return "تلاش خوب و قابل ستایشی!";
  if(percent >= 40) return "ادامه بده، دفعه بعد بهتر می‌شی";
  return "برای یادگیری، چند بار دیگه امتحان کن";
}

function getUserPreviousScores(){
  let records = JSON.parse(localStorage.getItem("quizRecords")) || [];
  return records.filter(r => r.name === userName).map(r => r.score).sort((a, b) => b - a);
}

function getLeaderboard(){
  let records = JSON.parse(localStorage.getItem("quizRecords")) || [];
  return records.sort((a, b) => b.score - a.score);
}

function getTopScoresByName(name) {
  let records = JSON.parse(localStorage.getItem("quizRecords")) || [];
  let userRecords = records.filter(r => r.name === name).map(r => r.score).sort((a, b) => b - a);
  return userRecords[0] || 0;
}

function saveScore(name, score){
  let records = JSON.parse(localStorage.getItem("quizRecords")) || [];
  records.push({ name, score, date: new Date().toLocaleDateString("fa-IR") });
  localStorage.setItem("quizRecords", JSON.stringify(records));
}

function renderLeaderboard(userScore){
  const records = getLeaderboard();
  const topRecords = records.slice(0, 3);
  const userRank = records.findIndex(r => r.score === userScore && r.name === userName) + 1;
  
  let html = "";
  const icons = ['#icon-star', '#icon-flag', '#icon-stamp'];
  topRecords.forEach((record, i) => {
    const iconId = icons[i] || '';
    html += `
      <div class="leaderboardRow">
        <svg class="chipIcon"><use href="${iconId}"></use></svg>
        <span class="leaderboardName">${record.name}</span>
        <span class="leaderboardScore">${convertToFarsi(record.score)}</span>
      </div>
    `;
  });
  
  document.getElementById("leaderboardMinimal").innerHTML = html;
  
  // نمایش رتبه کاربر
  let rankDisplay = "";
  if(userRank === 1) rankDisplay = "🥇 اول شدی!";
  else if(userRank === 2) rankDisplay = "🥈 دوم شدی!";
  else if(userRank === 3) rankDisplay = "🥉 سوم شدی!";
  else rankDisplay = `رتبه ${convertToFarsi(userRank)}`;
  
  const rankSection = document.getElementById("yourRankText");
  if(rankSection) rankSection.innerHTML = rankDisplay;
}

function convertToFarsi(num){
  const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(num).replace(/\d/g, d => farsiDigits[d]);
}

function calculateComparisonPercent(score) {
  const percent = Math.round((score / quiz.length) * 100);
  if (percent >= 90) return 85;
  if (percent >= 80) return 70;
  if (percent >= 70) return 55;
  if (percent >= 60) return 40;
  if (percent >= 50) return 25;
  return 10;
}

function formatTime(sec){
  const m = Math.floor(sec/60), s = sec%60;
  return `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

function finish(){
  const s = scoreNow();
  const timeSec = Math.floor((Date.now() - quizStartTime) / 1000);
  
  saveScore(userName, s);
  localStorage.setItem("koumani_exam_score", s);
  localStorage.setItem("koumani_exam_time", timeSec);
  localStorage.setItem("koumani_exam_answers", JSON.stringify(answers));
  localStorage.setItem("koumani_exam_name", userName); // Ensure name is saved
  localStorage.removeItem("koumani_progress");
  markExamCompleted();
  
  quizFinished = true;
  locked = true;
  
  // Update result display elements immediately
  const characterArea = document.querySelector(".characterArea");
  const progressSection = document.querySelector(".progressSection");
  const questionTitle = document.querySelector(".questionTitle");
  const questionGuide = document.querySelector(".questionGuide");
  const choicesContainer = document.querySelector(".choicesContainer");
  const actionsBar = document.querySelector(".actionsBar");

  if (characterArea) characterArea.style.display = "none";
  if (progressSection) progressSection.style.display = "none";
  if (questionTitle) questionTitle.style.display = "none";
  if (questionGuide) questionGuide.style.display = "none";
  if (choicesContainer) choicesContainer.style.display = "none";
  if (actionsBar) actionsBar.style.display = "none";
  
  document.getElementById("correctCount").textContent = convertToFarsi(s);
  document.getElementById("wrongCount").textContent = convertToFarsi(quiz.length - s);
  document.getElementById("timeSpent").textContent = formatTime(timeSec);
  document.getElementById("scoreValue").textContent = convertToFarsi(s);
  
  const userNameEl = document.getElementById("userNameResult");
  if (userNameEl) userNameEl.textContent = userName;
  
  updateFeedbackMessage(s);
  renderLeaderboardSection(s);
  initResultButtons();
  
  $final.style.display = "block";
  $final.classList.add("show");
  
  setTimeout(() => {
    $final.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);
}

function updateFeedbackMessage(score) {
  const el = document.getElementById("feedbackMessage");
  if (el) el.textContent = "این نتیجه ثبت شده است.";
}

function renderLeaderboardSection(userScore) {
  const records = getLeaderboard();
  const topRecords = records.slice(0, 5);
  const userRank = records.findIndex(r => r.name === userName);
  
  const leaderboardList = document.getElementById("leaderboardList");
  leaderboardList.innerHTML = "";
  
  topRecords.forEach((record, i) => {
    const div = document.createElement("div");
    div.className = "leaderboardRow";
    
    if (i === 0) div.classList.add("top1");
    if (record.name === userName) div.classList.add("isMe");
    
    const rank = convertToFarsi(i + 1);
    const scoreStr = convertToFarsi(record.score);
    
    div.innerHTML = `
      <div class="leaderboardLeft">
        <span class="leaderboardMedal">${rank}</span>
        <span class="leaderboardName">${record.name}</span>
      </div>
      <span class="leaderboardScore">${scoreStr}</span>
    `;
    
    leaderboardList.appendChild(div);
  });
  
  // Update user rank
  const userRankEl = document.getElementById("userRankValue");
  if (userRank >= 0) {
    userRankEl.textContent = `#${convertToFarsi(userRank + 1)}`;
  } else {
    userRankEl.textContent = "—";
  }
}

function updateComparisonCard(score) {
  const comparisonPercent = calculateComparisonPercent(score);
  const el = document.getElementById("comparisonPercent");
  if (el) {
    el.textContent = convertToFarsi(comparisonPercent) + "%";
  }
}

function updateInsightMessage(score) {
  const percent = (score / quiz.length) * 100;
  let message = "";
  
  if (percent >= 80) {
    message = "شروع خوبیه! 🌟";
  } else if (percent >= 60) {
    message = "تلاش خوب و قابل ستایشی! 💪";
  } else if (percent >= 40) {
    message = `${quiz.length - score} تا جواب دیگه تا نتیجه بهتر! 🌱`;
  } else {
    message = "هر بار امتحان کنی، قوی‌تر می‌شی 🌱";
  }
  
  const el = document.getElementById("insightText");
  if (el) el.textContent = message;
}

function renderTeaserLeaderboard(userScore, meName) {
  const records = getLeaderboard();
  const topRecords = records.slice(0, 3);
  const userRank = records.findIndex(x => x.name === meName);
  
  const teaserList = document.getElementById("teaserRankList");
  if (teaserList) {
    teaserList.innerHTML = "";
    topRecords.forEach((record, i) => {
      const li = document.createElement("li");
      li.className = "teaser-row";
      li.innerHTML = `<span class="teaser-name">${record.name}</span><span class="teaser-score">${convertToFarsi(record.score)}</span>`;
      teaserList.appendChild(li);
    });
  }
  
  const yourRankEl = document.getElementById("yourRankValue");
  if (yourRankEl) {
    yourRankEl.textContent = userRank >= 0 ? `#${convertToFarsi(userRank + 1)}` : "—";
  }
}

function renderBoard(userScore, meName){
  const records = getLeaderboard();
  const list = document.getElementById("rankList");
  list.innerHTML = "";
  
  records.slice(0, 8).forEach((row, i) => {
    const li = document.createElement("li");
    if (row.name === meName) li.classList.add("me");
    
    const medals = ['🥇', '🥈', '🥉'];
    li.innerHTML = `
      <div class="left">
        <span class="medal">${medals[i] || '#'+(i+1)}</span>
        <span class="name">${row.name}</span>
      </div>
      <div class="score">${row.score}</div>
    `;
    list.appendChild(li);
  });
  
  const meIndex = records.findIndex(x => x.name === meName);
  document.getElementById("yourRank").textContent = meIndex >= 0 ? `#${meIndex + 1}` : "—";
}

// ===== Validation and Filtering =====
const badWords = ["احمق", "بیشعور", "نفهم", "خر", "گاو", "کثافت", "آشغال", "لعنت", "مرگ", "عوضی", "کیر", "کس", "کون", "جنده", "دیوث", "سکسی", "سکس", "کوس", "ممه", "بیضه", "تخم", "لاشی", "جلق", "حشری"];

function normalizePersian(text) {
  if (!text) return "";
  return text
    .replace(/ی/g, "ی")
    .replace(/ک/g, "ک")
    .replace(/‌/g, "") // remove ZWNJ for matching
    .replace(/\s+/g, ""); // remove spaces for matching
}

function validateName(name) {
  const trimmedName = name.trim();
  
  // 1. Basic empty check
  if (trimmedName.length === 0) {
    return "لطفاً اسم‌ت رو وارد کن";
  }

  // 2. Strict Persian check
  const persianRegex = /^[\u0600-\u06FF\uFB8A\u067E\u0686\u06AF\u200C\s]+$/;
  if (!persianRegex.test(trimmedName)) {
    return "فقط حروف فارسی مجاز است (عدد و انگلیسی ممنوع)";
  }

  // Check if name is already taken in leaderboard
  const records = JSON.parse(localStorage.getItem("quizRecords")) || [];
  const nameExists = records.some(r => normalizePersian(r.name) === normalizePersian(trimmedName));
  if (nameExists) {
    return "این نام قبلاً توسط شخص دیگری انتخاب شده است";
  }

  // 3. Length check
  if (trimmedName.length > 20) {
    return "اسم خیلی طولانیه (حداکثر ۲۰ حرف)";
  }
  if (trimmedName.length < 2) {
    return "اسم خیلی کوتاهه!";
  }

  // 4. Advanced Profanity Check
  const normalized = normalizePersian(trimmedName);
  const hasBadWord = badWords.some(word => {
    const normWord = normalizePersian(word);
    return normalized.includes(normWord);
  });

  if (hasBadWord) {
    return "لطفاً از نام مناسب استفاده کنید";
  }

  // 5. Pattern check: prevent repeating characters (e.g., سسسسسس)
  if (/(.)\1{3,}/.test(normalized)) {
    return "لطفاً از حروف تکراری پشت سر هم استفاده نکن";
  }

  return null;
}

function startQuiz(){
  const nameValue = $userInput.value.trim();
  
  const error = validateName(nameValue);
  if (error) {
    $nameError.textContent = error;
    $nameError.classList.add("show");
    return;
  }
  
  // ذخیره اسم
  localStorage.setItem("koumani_exam_name", nameValue);
  
  // پاک کردن progress قدیم (اگر اسم جدید باشد)
  localStorage.removeItem("koumani_progress");
  
  userName = nameValue;
  quizStartTime = Date.now();
  quizFinished = false;
  $startScreen.style.display = "none";
  $quizScreen.style.display = "block";
  render();
}

function retryQuiz(){
  // بررسی: آیا قبلاً امتحان داده شده؟
  if (hasAlreadyCompleted()) {
    alert("این آزمون فقط یک بار قابل انجام است 🌱");
    return;
  }
  
  for(let i=0;i<answers.length;i++) answers[i]=null;
  idx=0;
  locked = false;
  quizFinished = false;
  $final.classList.remove("show");
  $final.style.display = "none";
  document.getElementById("board").style.display = "none";
  
  // نمایش بخش‌های سوال
  document.querySelector(".progressSection").style.display = "flex";
  document.querySelector(".questionTitle").style.display = "block";
  document.querySelector(".questionGuide").style.display = "block";
  document.querySelector(".choicesContainer").style.display = "grid";
  document.querySelector(".actionsBar").style.display = "flex";
  document.querySelector(".characterArea").style.display = "flex";
  
  render();
}

function exitQuiz(){
  $startScreen.style.display = "flex";
  $quizScreen.style.display = "none";
  $userInput.value = "";
  userName = "";
  for(let i=0;i<answers.length;i++) answers[i]=null;
  idx=0;
  locked = false;
  quizFinished = false;
  
  // پاک کردن progress (خروج آزمون)
  localStorage.removeItem("koumani_progress");
  
  $final.classList.remove("show");
  document.getElementById("board").style.display = "none";
  updateButtonState();
}

// رویدادها (تنها یک بار)
function initializeEventListeners() {
  if (eventListenersInitialized) return;
  
  $startBtn.addEventListener("click", startQuiz);
  $next.addEventListener("click", (e) => {
    if(quizFinished) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if(idx === quiz.length-1){ 
      finish(); 
    }
    else { 
      idx++; 
      render(); 
    }
  });

  const leaderBtn = document.getElementById("leaderBtn");
  if (leaderBtn) {
    leaderBtn.addEventListener("click", () => {
      document.getElementById("board").style.display = "block";
      document.getElementById("board").scrollIntoView({behavior:"smooth", block:"start"});
    });
  }

  const viewResultBtn = document.getElementById("viewResultBtn");
  if (viewResultBtn) {
    viewResultBtn.addEventListener("click", () => {
      const $startScreen = document.getElementById("startScreen");
      const $blockedScreen = document.getElementById("blockedScreen");
      const $quizScreen = document.getElementById("quizScreen");
      
      $startScreen.style.display = "none";
      $blockedScreen.style.display = "none";
      $quizScreen.style.display = "block";
      
      const characterArea = document.querySelector(".characterArea");
      const progressSection = document.querySelector(".progressSection");
      const questionTitle = document.querySelector(".questionTitle");
      const questionGuide = document.querySelector(".questionGuide");
      const choicesContainer = document.querySelector(".choicesContainer");
      const actionsBar = document.querySelector(".actionsBar");
      
      if (characterArea) {
        characterArea.style.display = "none";
        characterArea.style.pointerEvents = "none";
      }
      if (progressSection) progressSection.style.display = "none";
      if (questionTitle) questionTitle.style.display = "none";
      if (questionGuide) questionGuide.style.display = "none";
      if (choicesContainer) choicesContainer.style.display = "none";
      if (actionsBar) actionsBar.style.display = "none";
      
      $final.style.display = "block";
      $final.classList.add("show");
      
      const completedScore = getCompletedScore();
      const savedName = localStorage.getItem("koumani_exam_name") || "—";
      const savedAnswers = JSON.parse(localStorage.getItem("koumani_exam_answers") || "[]");
      const savedTime = localStorage.getItem("koumani_exam_time") || "0";

      // Restore global state
      score = completedScore;
      userName = savedName;
      if (savedAnswers.length === quiz.length) {
        for(let i=0; i<quiz.length; i++) answers[i] = savedAnswers[i];
      }
      
      const userNameEl = document.getElementById("userNameResult");
      if (userNameEl) userNameEl.textContent = savedName;
      
      document.getElementById("correctCount").textContent = convertToFarsi(completedScore);
      document.getElementById("wrongCount").textContent = convertToFarsi(quiz.length - completedScore);
      document.getElementById("scoreValue").textContent = convertToFarsi(completedScore);
      document.getElementById("timeSpent").textContent = formatTime(parseInt(savedTime));
      
      updateFeedbackMessage(completedScore);
      renderLeaderboardSection(completedScore);
      initResultButtons();

      window.scrollTo({top: 0, behavior: "smooth"});
    });
  }

  // Leaderboard buttons
  if ($viewLeaderboardBtn) {
    $viewLeaderboardBtn.addEventListener("click", () => {
      if ($leaderboardContainer) {
        $leaderboardContainer.style.display = "block";
        $viewLeaderboardBtn.style.display = "none";
      }
    });
  }

  if ($closeLeaderboardBtn) {
    $closeLeaderboardBtn.addEventListener("click", () => {
      if ($leaderboardContainer) {
        $leaderboardContainer.style.display = "none";
        $viewLeaderboardBtn.style.display = "block";
      }
    });
  }
  
  eventListenersInitialized = true;
}

// اجرا روی بارگیری صفحه
window.addEventListener("DOMContentLoaded", () => {
  checkExamStatus();
  preventCheating();
  initializeEventListeners();
  setupAnalysisButtons();
});

function setupAnalysisButtons() {
  const viewAnalysisBtn = document.getElementById("viewAnalysisBtn");
  const closeAnalysisBtn = document.getElementById("closeAnalysisBtn");
  const analysisContainer = document.getElementById("analysisContainer");
  const viewLeaderboardBtn = document.getElementById("viewLeaderboardBtn");

  if (viewAnalysisBtn) {
    viewAnalysisBtn.addEventListener("click", () => {
      renderAnalysis();
      if (analysisContainer) analysisContainer.style.display = "block";
      viewAnalysisBtn.style.display = "none";
      if (viewLeaderboardBtn) viewLeaderboardBtn.style.display = "none";
    });
  }

  if (closeAnalysisBtn) {
    closeAnalysisBtn.addEventListener("click", () => {
      if (analysisContainer) analysisContainer.style.display = "none";
      if (viewAnalysisBtn) viewAnalysisBtn.style.display = "inline-flex";
      if (viewLeaderboardBtn) viewLeaderboardBtn.style.display = "inline-flex";
    });
  }
}
