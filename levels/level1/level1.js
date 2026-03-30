export const Level1 = {
    title: "尋找小熊的影子",
    
    // 初始化關卡
    init: (container, next) => {
        // 1. 載入第一關專用的 CSS
        Level1.loadCSS();

        // 2. 建立關卡 HTML 內容
        container.innerHTML = `
            <div class="level1-wrapper">
                <p class="instruction">小熊迷路了，請幫牠找到正確的影子就能獲得紅鑰匙！</p>
                
                <div class="shadow-container">
                    <div class="shadow-item" data-correct="false">
                        <img src="https://cdn-icons-png.flaticon.com/512/616/616412.png" class="black-filter" alt="影子1">
                    </div>
                    <div class="shadow-item" data-correct="true">
                        <img src="https://cdn-icons-png.flaticon.com/512/616/616430.png" class="black-filter" alt="正確影子">
                    </div>
                    <div class="shadow-item" data-correct="false">
                        <img src="https://cdn-icons-png.flaticon.com/512/616/616408.png" class="black-filter" alt="影子2">
                    </div>
                </div>

                <div id="feedback" class="hint-text">點擊圖片試試看...</div>
            </div>
        `;

        // 3. 綁定點擊邏輯
        const items = container.querySelectorAll('.shadow-item');
        items.forEach(item => {
            item.addEventListener('click', () => {
                const isCorrect = item.getAttribute('data-correct') === 'true';
                const feedback = document.getElementById('feedback');

                if (isCorrect) {
                    item.classList.remove('black-filter'); // 變回彩色
                    feedback.innerText = "太棒了！你找到了！";
                    feedback.style.color = "green";
                    
                    // 延遲一秒後進入下一關，讓小朋友有成就感
                    setTimeout(() => {
                        next(); 
                    }, 1500);
                } else {
                    feedback.innerText = "不對喔，再觀察看看影子的耳朵！";
                    feedback.style.color = "red";
                    // 震動動畫效果
                    item.classList.add('shake');
                    setTimeout(() => item.classList.remove('shake'), 500);
                }
            });
        });
    },

    // 動態載入 CSS 的小技巧，這樣就不會污染到全域樣式
    loadCSS: () => {
        if (!document.getElementById('level1-style')) {
            const link = document.createElement('link');
            link.id = 'level1-style';
            link.rel = 'stylesheet';
            link.href = './levels/level1/level1.css';
            document.head.appendChild(link);
        }
    }
};