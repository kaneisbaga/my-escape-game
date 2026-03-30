// 導入各個關卡的模組
// 注意：在實際執行時，你需要建立這些檔案（如下一節所示）
import { Level1 } from './levels/level1/level1.js';
import { Level2 } from './levels/level2/level2.js';
import { Level3 } from './levels/level3/level3.js';

const state = {
    currentLevel: 1,
    inventory: []
};

const stage = document.getElementById('game-stage');
const titleDisplay = document.getElementById('level-title');
const itemsDisplay = document.getElementById('items');

// 關卡映射表
const levels = {
    1: Level1,
    2: Level2,
    3: Level3
};

// 核心功能：載入關卡
function loadLevel(levelNum) {
    stage.innerHTML = ''; // 清空目前的舞台
    const levelModule = levels[levelNum];

    if (levelModule) {
        titleDisplay.innerText = `第 ${levelNum} 關：${levelModule.title}`;
        
        // 呼叫關卡模組的初始化函式
        // 傳入 stage 容器與一個過關的回呼函式
        levelModule.init(stage, () => {
            handleLevelComplete();
        });
    } else {
        showEnding();
    }
}

function handleLevelComplete() {
    state.currentLevel++;
    alert("恭喜過關！準備前往下一關...");
    loadLevel(state.currentLevel);
}

function showEnding() {
    titleDisplay.innerText = "遊戲結束";
    stage.innerHTML = `
        <h1>🎉 太棒了！</h1>
        <p>你幫小熊找回了所有的餅乾！</p>
        <button onclick="location.reload()">再玩一次</button>
    `;
}

// 監聽重新開始
document.getElementById('reset-btn').addEventListener('click', () => {
    if(confirm("確定要放棄目前的進度重新開始嗎？")) {
        location.reload();
    }
});

// 啟動遊戲
loadLevel(state.currentLevel);