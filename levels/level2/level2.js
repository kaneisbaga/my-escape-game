export const Level2 = {
    title: "森林裡的音樂鎖",
    
    // 初始化關卡
    init: (container, next) => {
        Level2.loadCSS();

        // 正確的順序：1, 2, 3, 1 (小星星的前四個音簡化版)
        const secretCode = [1, 2, 3, 1];
        let userInputs = [];

        container.innerHTML = `
            <div class="level2-wrapper">
                <p class="instruction">聽聽看！照著小鳥唱的順序按按鍵，就能拿到藍鑰匙！</p>
                
                <div class="piano">
                    <div class="key" data-note="1">Do</div>
                    <div class="key" data-note="2">Re</div>
                    <div class="key" data-note="3">Mi</div>
                </div>

                <div class="progress-dots">
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                </div>

                <div id="feedback-2" class="hint-text">試著按按看琴鍵...</div>
            </div>
        `;

        const keys = container.querySelectorAll('.key');
        const dots = container.querySelectorAll('.dot');
        const feedback = document.getElementById('feedback-2');

        keys.forEach(key => {
            key.addEventListener('click', () => {
                const note = parseInt(key.getAttribute('data-note'));
                
                // 播放聲音效果 (這裡用簡單的頻率模擬，不用外部音檔)
                Level2.playSound(note);
                
                // 動畫效果
                key.classList.add('active');
                setTimeout(() => key.classList.remove('active'), 200);

                // 記錄輸入
                userInputs.push(note);
                
                // 更新亮燈進度
                const currentStep = userInputs.length - 1;
                if (dots[currentStep]) dots[currentStep].classList.add('filled');

                // 檢查邏輯
                if (userInputs[currentStep] !== secretCode[currentStep]) {
                    // 按錯了
                    feedback.innerText = "哎呀，順序不對喔！重新來一次。";
                    feedback.style.color = "red";
                    userInputs = [];
                    dots.forEach(d => d.classList.remove('filled'));
                } else if (userInputs.length === secretCode.length) {
                    // 全部正確
                    feedback.innerText = "太棒了！音樂盒打開了！";
                    feedback.style.color = "blue";
                    setTimeout(() => next(), 1500);
                }
            });
        });
    },

    // 簡單的 Web Audio API 播放聲音，不需要額外下載 .mp3
    playSound: (note) => {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        const frequencies = { 1: 261.6, 2: 293.7, 3: 329.6 };
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequencies[note], audioCtx.currentTime);
        
        gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.5);
    },

    loadCSS: () => {
        if (!document.getElementById('level2-style')) {
            const link = document.createElement('link');
            link.id = 'level2-style';
            link.rel = 'stylesheet';
            link.href = './levels/level2/level2.css';
            document.head.appendChild(link);
        }
    }
};