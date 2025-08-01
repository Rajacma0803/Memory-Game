// Wait for the page to load
document.addEventListener('DOMContentLoaded', function() {

    // Get all the elements we need
    const gameBoard = document.getElementById('game-board');
    const startBtn = document.getElementById('start-btn');
    const moveCount = document.getElementById('move-count');
    const timerDisplay = document.getElementById('timer');
    const gameStatus = document.getElementById('game-status');

    // Card symbols (using emojis)
    const symbols = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊'];
    
    // Game variables
    let firstCard = null;
    let secondCard = null;
    let moves = 0;
    let time = 0;
    let timer;
    let matchedPairs = 0;

    // Start game when button is clicked
    startBtn.addEventListener('click', startGame);

    function startGame() {
        // Clear the game board
        gameBoard.innerHTML = '';
        
        // Reset game stats
        moves = 0;
        time = 0;
        matchedPairs = 0;
        moveCount.textContent = '0';
        timerDisplay.textContent = '0';
        gameStatus.textContent = '';
        
        // Stop any running timer
        if (timer) {
            clearInterval(timer);
        }
        
        // Create pairs of cards (each symbol appears twice)
        let gameCards = [];
        for (let i = 0; i < symbols.length; i++) {
            gameCards.push(symbols[i]);
            gameCards.push(symbols[i]);
        }
        
        // Shuffle the cards
        gameCards = shuffleCards(gameCards);
        
        // Create cards and add to board
        for (let i = 0; i < gameCards.length; i++) {
            createCard(gameCards[i]);
        }
        
        // Start the timer
        startTimer();
    }

    function createCard(symbol) {
        // Create card element
        const card = document.createElement('div');
        card.className = 'card';
        
        // Front of card (with symbol)
        const front = document.createElement('div');
        front.className = 'card-front';
        front.textContent = symbol;
        
        // Back of card (with question mark)
        const back = document.createElement('div');
        back.className = 'card-back';
        back.textContent = '?';
        
        // Add both sides to card
        card.appendChild(front);
        card.appendChild(back);
        
        // Add click event
        card.addEventListener('click', function() {
            // Only flip if not already flipped
            if (!card.classList.contains('flipped')) {
                flipCard(card);
            }
        });
        
        // Add card to game board
        gameBoard.appendChild(card);
    }

    function flipCard(card) {
        // Flip the card
        card.classList.add('flipped');
        
        // If no first card selected
        if (!firstCard) {
            firstCard = card;
            return;
        }
        
        // Second card selected
        secondCard = card;
        moves++;
        moveCount.textContent = moves;
        
        // Check if cards match
        if (firstCard.querySelector('.card-front').textContent === 
            secondCard.querySelector('.card-front').textContent) {
            // Match found
            firstCard.classList.add('matched');
            secondCard.classList.add('matched');
            matchedPairs++;
            
            // Check if game is won
            if (matchedPairs === symbols.length) {
                gameStatus.textContent = 'You won!';
                clearInterval(timer);
            }
            
            // Reset for next turn
            firstCard = null;
            secondCard = null;
        } else {
            // No match - flip back after 1 second
            setTimeout(function() {
                firstCard.classList.remove('flipped');
                secondCard.classList.remove('flipped');
                firstCard = null;
                secondCard = null;
            }, 1000);
        }
    }

    function shuffleCards(array) {
        // Simple shuffle algorithm
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function startTimer() {
        timer = setInterval(function() {
            time++;
            timerDisplay.textContent = time;
        }, 1000);
    }
});