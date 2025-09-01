document.addEventListener('DOMContentLoaded', () => {
            
            // Interactive Info Box Logic
            const icons = document.querySelectorAll('.interactive-icon');
            const infoBox = document.getElementById('info-box');
            const infoText = document.getElementById('info-text');
            
            const infoData = {
                manusia: "Manusia adalah makhluk hidup karena bisa berjalan, makan, dan tumbuh besar.",
                kucing: "Kucing adalah makhluk hidup. Ia bisa berlari, butuh makan, dan bernapas.",
                pohon: "Pohon adalah makhluk hidup! Ia tumbuh tinggi dan bergerak mencari matahari.",
                batu: "Batu adalah benda mati. Ia tidak bisa bergerak sendiri dan tidak butuh makan.",
                mobil: "Mobil adalah benda mati. Ia bergerak pakai mesin, bukan karena hidup.",
                buku: "Buku adalah benda mati. Ia tidak bisa tumbuh besar atau bernapas."
            };

            icons.forEach(icon => {
                icon.addEventListener('click', () => {
                    const key = icon.dataset.info;
                    infoText.textContent = infoData[key];
                    infoBox.style.opacity = '1';
                });
            });

            // Card Toggle Logic
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                card.addEventListener('click', () => {
                    card.classList.toggle('active');
                });
            });

            // Quiz Logic
            const quizData = [
                { image: '🌻', question: 'Bunga Matahari', isLiving: true },
                { image: '💻', question: 'Laptop', isLiving: false },
                { image: '🦋', question: 'Kupu-kupu', isLiving: true },
                { image: '🏠', question: 'Rumah', isLiving: false },
                { image: '🐠', question: 'Ikan', isLiving: true },
                { image: '⚽', question: 'Bola', isLiving: false },
                { image: '🐢', question: 'Kura-kura', isLiving: true },
                { image: '🚲', question: 'Sepeda', isLiving: false },
                { image: '🐦', question: 'Burung', isLiving: true },
                { image: '🖋️', question: 'Pulpen', isLiving: false },
                { image: '🐜', question: 'Semut', isLiving: true },
                { image: '🪑', question: 'Kursi', isLiving: false },
                { image: '🐟', question: 'Ikan', isLiving: true },
                { image: '✏️', question: 'Pensil', isLiving: false },
                { image: '🍞', question: 'Roti', isLiving: false },
                { image: '🐮', question: 'Sapi', isLiving: true },
                { image: '🎈', question: 'Balon', isLiving: false },
                { image: '🍄', question: 'Jamur', isLiving: true },
                { image: '⛰️', question: 'Gunung', isLiving: false },
                { image: '🌹', question: 'Bunga Mawar', isLiving: true },
                { image: '☁️', question: 'Awan', isLiving: false },
                { image: '🕷️', question: 'Laba-laba', isLiving: true },
                { image: '☂️', question: 'Payung', isLiving: false },
                { image: '🐍', question: 'Ular', isLiving: true },
                { image: '🧸', question: 'Boneka', isLiving: false },
                { image: '🐒', question: 'Monyet', isLiving: true }
            ];

            // Function to shuffle the array using the Fisher-Yates algorithm
            function shuffleArray(array) {
                for (let i = array.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [array[i], array[j]] = [array[j], array[i]];
                }
            }

            let currentQuestionIndex = 0;
            let score = 0;

            const quizImage = document.getElementById('quiz-image');
            const quizQuestion = document.getElementById('quiz-question');
            const btnHidup = document.getElementById('btn-hidup');
            const btnMati = document.getElementById('btn-mati');
            const quizFeedback = document.getElementById('quiz-feedback');
            const btnNext = document.getElementById('btn-next');
            const scoreDisplay = document.getElementById('current-score');

            function loadQuestion() {
                if (currentQuestionIndex >= quizData.length) {
                    quizImage.textContent = '🎉';
                    quizQuestion.textContent = 'Hore, Kamu Hebat!';
                    btnHidup.style.display = 'none';
                    btnMati.style.display = 'none';
                    quizFeedback.textContent = `Skor akhirmu: ${score} dari ${quizData.length} pertanyaan!`;
                    btnNext.textContent = 'Ulangi Lagi?';
                    btnNext.classList.remove('hidden');
                    return;
                }
                
                const question = quizData[currentQuestionIndex];
                quizImage.textContent = question.image;
                quizQuestion.textContent = question.question;
                
                quizFeedback.textContent = '';
                btnHidup.disabled = false;
                btnMati.disabled = false;
                btnHidup.style.display = 'inline-block';
                btnMati.style.display = 'inline-block';
                btnHidup.classList.remove('opacity-50');
                btnMati.classList.remove('opacity-50');
                btnNext.classList.add('hidden');
                scoreDisplay.textContent = score;
            }

            function checkAnswer(isLivingAnswer) {
                const question = quizData[currentQuestionIndex];
                btnHidup.disabled = true;
                btnMati.disabled = true;
                btnHidup.classList.add('opacity-50');
                btnMati.classList.add('opacity-50');

                if (question.isLiving === isLivingAnswer) {
                    quizFeedback.textContent = 'Benar! Kamu Pintar!';
                    quizFeedback.style.color = '#16a34a'; // green-600
                    score++;
                } else {
                    quizFeedback.textContent = 'Coba lagi, ya!';
                    quizFeedback.style.color = '#dc2626'; // red-600
                }
                scoreDisplay.textContent = score;
                btnNext.classList.remove('hidden');
            }

            btnHidup.addEventListener('click', () => checkAnswer(true));
            btnMati.addEventListener('click', () => checkAnswer(false));
            btnNext.addEventListener('click', () => {
                if (btnNext.textContent === 'Ulangi Lagi?') {
                    score = 0;
                    currentQuestionIndex = 0;
                    shuffleArray(quizData);
                } else {
                    currentQuestionIndex++;
                }
                loadQuestion();
            });

            // Initial setup: shuffle the questions and load the first one
            shuffleArray(quizData);
            loadQuestion();
        });