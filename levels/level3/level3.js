export const Level3 = {
    title: "終極餅乾寶箱",
    
    init: (container, next) => {
        Level3.loadCSS();

        // 準備兩對餅乾（共四張牌）
        const cardsData = [
            { id: 1, img: '🍪' },
            { id: 1, img: '🍪' },
            { id: 2, img: '🍩' },
            { id: 2, id_name: 'donut', img: '🍩' }
        ];

        // 簡單洗牌
        const shuffledCards = cardsData.sort(() => Math.random() - 0.5);
        let flippedCards = [];
        let matchedCount = 0;

        container.innerHTML = `
            <div class="level3-wrapper">
                <p class="instruction">最後一步！找出兩對一模一樣的餅乾就能打開寶箱！</p>
                
                <div class="card-grid">
                    ${shuffledCards.map((card, index) => `
                        <div class="card" data-index="${index}" data-card-id="${card.id}">
                            <div class="card-front">?</div>
                            <div class="card-back">${card.img}</div>
                        </div>
                    `).join('')}
                </div>

                <div id="feedback-3" class="hint-text">翻開卡片試試看...</div>
            </div>
        `;

        const cards = container.querySelectorAll('.card');
        const feedback = document.getElementById('feedback-3');

        cards.forEach(card => {
            card.addEventListener('click', () => {
                // 如果已經翻開兩張、或點到已配對、或點到自己，就跳過
                if (flippedCards.length === 2 || card.classList.contains('flipped') || card.classList.contains('matched')) return;

                card.classList.add('flipped');
                flippedCards.push(card);

                if (flippedCards.length === 2) {
                    const [card1, card2] = flippedCards;
                    const id1 = card1.getAttribute('data-card-id');
                    const id2 = card2.getAttribute('data-card-id');

                    if (id1 === id2) {
                        // 配對成功
                        matchedCount += 2;
                        card1.classList.add('matched');
                        card2.classList.add('matched');
                        flippedCards = [];
                        feedback.innerText = "太棒了！配對成功！";
                        
                        if (matchedCount === cardsData.length) {
                            setTimeout(() => {
                                feedback.innerText = "🎉 所有的餅乾都找到了！";
                                setTimeout(next, 1500);
                            }, 500);
                        }
                    } else {
                        // 配對失敗
                        feedback.innerText = "哎呀，再試一次！";
                        setTimeout(() => {
                            card1.classList.remove('flipped');
                            card2.classList.remove('flipped');
                            flippedCards = [];
                        }, 1000);
                    }
                }
            });
        });
    },

    loadCSS: () => {
        if (!document.getElementById('level3-style')) {
            const link = document.createElement('link');
            link.id = 'level3-style';
            link.rel = 'stylesheet';
            link.href = './levels/level3/level3.css';
            document.head.appendChild(link);
        }
    }
};