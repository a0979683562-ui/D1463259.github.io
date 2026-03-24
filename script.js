// 占卜結果資料庫：集中管理，方便修改
const fortuneData = [
    {
        type: "🌟 大吉",
        desc: "星辰為你閃耀，所有的好運都將奔向你！",
        work: "升職加薪指日可待，所有提案都能順利通過。",
        study: "過目不忘，考試如魚得水，成績名列前茅。",
        love: "遇到命中注定的那個 TA，或是感情急遽升溫！",
        money: "財神爺親自敲門，投資獲利，可能還會撿到錢。",
        quote: "準備好大大的口袋，把全宇宙的好運裝進去吧！"
    },
    {
        type: "✨ 中吉",
        desc: "運勢穩健上升，付出將會得到不錯的回報。",
        work: "工作順利，團隊合作愉快，能遇到貴人相助。",
        study: "穩定發揮你的實力，付出多少就有多少收穫。",
        love: "有機會認識不錯的新朋友，感情平穩發展。",
        money: "收支平衡，偶爾有小確幸的意外之財。",
        quote: "穩紮穩打，好運就在日常的每一步裡。"
    },
    {
        type: "⭐ 小吉",
        desc: "平淡中帶點驚喜，是個適合微笑的一天。",
        work: "按部就班完成任務，沒有什麼大煩惱。",
        study: "遇到不懂的問題剛好有人能為你解答。",
        love: "平平淡淡就是真，一個溫暖的問候也能帶來感動。",
        money: "雖然沒發大財，但能買到打折的心儀物品。",
        quote: "今天適合買杯喜歡的飲料，犒賞一下自己。"
    },
    {
        type: "🌙 吉",
        desc: "吉星高照，一切都在往好的方向前進。",
        work: "遇到的小困難都能迎刃而解。",
        study: "找到了適合自己的學習方法，效率提升。",
        love: "你的魅力正在悄悄散發，有人正在關注你。",
        money: "合理的理財規劃將在未來看到成效。",
        quote: "保持微笑，好運會自己找上門。"
    },
    {
        type: "🌱 末吉",
        desc: "好運正在醞釀中，請給它一點時間準備。",
        work: "現在是蹲下的時刻，是為了之後跳得更高。",
        study: "卡關只是暫時的，換個角度就能想通。",
        love: "還在等待對的人，先好好愛自己吧。",
        money: "守住錢包，避免衝動購物即是賺到。",
        quote: "耐心是魔法，最好的總在壓軸登場。"
    },
    {
        type: "☁️ 平",
        desc: "風平浪靜的一天，沒有消息就是好消息。",
        work: "例行公事順利完成，準時下工。",
        study: "進度不快不慢，保持在這個節奏就好。",
        love: "感情狀態維持現狀，平和且安穩。",
        money: "沒有意外支出，也沒有意外收入。",
        quote: "平凡就是一種無可取代的幸福。"
    },
    {
        type: "🌧️ 凶",
        desc: "稍微有點不順心，但只是宇宙在考驗你的幽默感。",
        work: "可能會遇到豬隊友，深呼吸，你可以的。",
        study: "今天精神不太集中，早點休息比較實在。",
        love: "容易產生小誤會，多點耐心溝通吧。",
        money: "錢包有破洞的危機，克制想花錢的衝動！",
        quote: "吃點甜的，告訴宇宙：這點擊敗不了我！"
    },
    {
        type: "⚡ 大凶",
        desc: "今天似乎不宜過度活躍？不過觸底就會反彈啦！",
        work: "各種突發狀況考驗你的心臟強度。",
        study: "書本上的字拆開來都認識，合起來都看不懂。",
        love: "已讀不回讓你心碎？也許對方只是在忙。",
        money: "破財消災，不如主動去買杯咖啡請客吧。",
        quote: "最慘也不過如此，明天開始全是好運！"
    },
    {
        type: "🔮 神秘吉",
        desc: "無法預測的神秘力量正在暗中守護你。",
        work: "會有讓你意想不到的發展，大膽去嘗試！",
        study: "直覺特別神準，選擇題猜對的機率大增。",
        love: "會有意料之外的邂逅或劇情神展開。",
        money: "可能有不可思議的好運降臨在你的財富分配上。",
        quote: "相信你的直覺，今天你是自己的魔法師。"
    },
    {
        type: "💰 財神眷顧",
        desc: "空氣中充滿了金幣碰撞的美妙聲音！",
        work: "你的專業能力即將變現，受到賞識。",
        study: "學到的知識都能成為未來的賺錢工具。",
        love: "或許會收到驚喜禮物，或是有人請吃大餐。",
        money: "財運爆表！走在路上都有可能撿到發票中獎。",
        quote: "今天的你，閃閃發亮，像是一塊行走的黃金！"
    },
    {
        type: "🌸 桃花滿滿",
        desc: "粉紅色的泡泡包圍著你，人見人愛花見花開。",
        work: "人際關係極佳，同事客戶都願意幫你一把。",
        study: "遇到困難，身邊充滿願意指導你的熱心人士。",
        love: "桃花朵朵開，魅力無法擋，好好把握機會！",
        money: "人脈就是錢脈，多參加聚會能帶來好財運。",
        quote: "散發你的愛與溫暖，世界會加倍還給你。"
    }
];

// DOM 元素選取
const introSection = document.getElementById('intro-section');
const loadingSection = document.getElementById('loading-section');
const resultSection = document.getElementById('result-section');

const startBtn = document.getElementById('start-btn');
const retryBtn = document.getElementById('retry-btn');

// 結果文字元素
const resultType = document.getElementById('result-type');
const resultDesc = document.getElementById('result-desc');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultQuote = document.getElementById('result-quote');

// 顯示特定區塊並隱藏其他區塊
function showSection(sectionToShow) {
    [introSection, loadingSection, resultSection].forEach(section => {
        section.classList.remove('active');
    });
    sectionToShow.classList.add('active');
}

// 抽取幸運結果
function drawFortune() {
    // 從陣列中隨機選擇一個結果
    const randomIndex = Math.floor(Math.random() * fortuneData.length);
    const fortune = fortuneData[randomIndex];

    // 將資料填入 DOM
    resultType.textContent = fortune.type;
    resultDesc.textContent = fortune.desc;
    resultWork.textContent = fortune.work;
    resultStudy.textContent = fortune.study;
    resultLove.textContent = fortune.love;
    resultMoney.textContent = fortune.money;
    resultQuote.textContent = fortune.quote;

    // 依照吉凶調整標題顏色 (簡單的視覺回饋)
    if (fortune.type.includes("凶")) {
        resultType.style.color = "#f87171"; // 紅色系
        resultType.style.textShadow = "0 0 15px rgba(248, 113, 113, 0.7)";
    } else if (fortune.type.includes("桃花")) {
        resultType.style.color = "#f472b6"; // 粉色系
        resultType.style.textShadow = "0 0 15px rgba(244, 114, 182, 0.7)";
    } else if (fortune.type.includes("財")) {
        resultType.style.color = "#fbbf24"; // 金色系
        resultType.style.textShadow = "0 0 15px rgba(251, 191, 36, 0.7)";
    } else {
        resultType.style.color = "var(--gold)"; // 預設金色
        resultType.style.textShadow = "0 0 15px rgba(251, 191, 36, 0.7)";
    }
}

// 綁定「開始占卜」按鈕事件
startBtn.addEventListener('click', () => {
    // 進入載入動畫
    showSection(loadingSection);
    
    // 模擬星靈占卜過程 (1.5秒)
    setTimeout(() => {
        drawFortune();
        showSection(resultSection);
    }, 1500);
});

// 綁定「再來一次」按鈕事件
retryBtn.addEventListener('click', () => {
    // 回到首頁重新開始
    showSection(introSection);
});
