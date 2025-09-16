/**
 * 中国象棋对战功能主要逻辑
 * 包含对战模式选择、游戏初始化、游戏控制和游戏状态管理等功能
 */

class ChineseChessPlay {
    constructor() {
        // 页面元素
        this.modeSelectionSection = document.getElementById('mode-selection-section');
        this.gameSection = document.getElementById('game-section');
        this.gameOverModal = document.getElementById('game-over-modal');
        
        // 模式选择按钮
        this.twoPlayerModeBtn = document.getElementById('two-player-mode-btn');
        this.aiModeBtn = document.getElementById('ai-mode-btn');
        this.backToModeBtn = document.getElementById('back-to-mode-btn');
        
        // 难度和执棋方选择
        this.difficultyBtns = document.querySelectorAll('.difficulty-btn');
        this.sideBtns = document.querySelectorAll('.side-btn');
        
        // 游戏控制按钮
        this.restartBtn = document.getElementById('restart-btn');
        this.undoBtn = document.getElementById('undo-btn');
        this.resignBtn = document.getElementById('resign-btn');
        
        // 游戏结束按钮
        this.playAgainBtn = document.getElementById('play-again-btn');
        this.saveRecordBtn = document.getElementById('save-record-btn');
        this.backToMenuBtn = document.getElementById('back-to-menu-btn');
        
        // 游戏信息显示
        this.gameTitle = document.getElementById('game-title');
        this.gameSubtitle = document.getElementById('game-subtitle');
        this.currentPlayerIndicator = document.getElementById('current-player-indicator');
        this.currentPlayerText = document.getElementById('current-player-text');
        this.playerTurnText = document.getElementById('player-turn-text');
        this.gameTime = document.getElementById('game-time');
        this.moveCount = document.getElementById('move-count');
        this.gameStatus = document.getElementById('game-status');
        this.moveHistory = document.getElementById('move-history');
        
        // 游戏结果显示
        this.gameResultIcon = document.getElementById('game-result-icon');
        this.gameResultTitle = document.getElementById('game-result-title');
        this.gameResultMessage = document.getElementById('game-result-message');
        
        // 游戏状态
        this.gameMode = null; // 'two-player' 或 'ai'
        this.difficulty = 'easy';
        this.playerSide = 'red';
        this.chessGame = null;
        this.gameStartTime = null;
        this.gameTimer = null;
        this.moveHistoryList = [];
        this.moveHistoryIndex = -1;
        
        // 初始化
        this.initialize();
    }
    
    /**
     * 初始化
     */
    initialize() {
        // 设置事件监听器
        this.setupEventListeners();
        
        // 初始化历史记录
        this.updateGameHistoryUI();
    }
    
    /**
     * 设置事件监听器
     */
    setupEventListeners() {
        // 移动端菜单切换
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        // 模式选择按钮
        this.twoPlayerModeBtn.addEventListener('click', () => this.startTwoPlayerGame());
        this.aiModeBtn.addEventListener('click', () => this.startAIGame());
        this.backToModeBtn.addEventListener('click', () => this.backToModeSelection());
        
        // 难度选择按钮
        this.difficultyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.difficultyBtns.forEach(b => b.classList.remove('active', 'bg-primary', 'text-white'));
                btn.classList.add('active', 'bg-primary', 'text-white');
                this.difficulty = btn.dataset.difficulty;
            });
        });
        
        // 执棋方选择按钮
        this.sideBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.sideBtns.forEach(b => {
                    b.classList.remove('active', 'bg-red-600', 'text-white');
                    b.classList.add('bg-gray-200', 'text-gray-800');
                });
                btn.classList.remove('bg-gray-200', 'text-gray-800');
                btn.classList.add('active', 'bg-red-600', 'text-white');
                this.playerSide = btn.dataset.side;
            });
        });
        
        // 游戏控制按钮
        this.restartBtn.addEventListener('click', () => this.restartGame());
        this.undoBtn.addEventListener('click', () => this.undoMove());
        this.resignBtn.addEventListener('click', () => this.resignGame());
        
        // 游戏结束按钮
        this.playAgainBtn.addEventListener('click', () => this.restartGame());
        this.saveRecordBtn.addEventListener('click', () => this.saveGameRecord());
        this.backToMenuBtn.addEventListener('click', () => this.backToModeSelection());
    }
    
    /**
     * 开始本地双人对战
     */
    startTwoPlayerGame() {
        this.gameMode = 'two-player';
        
        // 更新游戏标题和副标题
        this.gameTitle.textContent = '本地双人对战';
        this.gameSubtitle.textContent = '红方先行，黑方后行';
        
        // 切换到游戏页面
        this.modeSelectionSection.classList.add('hidden');
        this.gameSection.classList.remove('hidden');
        
        // 初始化游戏
        this.initializeGame();
    }
    
    /**
     * 开始AI对战
     */
    startAIGame() {
        this.gameMode = 'ai';
        
        // 更新游戏标题和副标题
        this.gameTitle.textContent = 'AI对战';
        
        let difficultyText = '';
        switch (this.difficulty) {
            case 'easy':
                difficultyText = '初级';
                break;
            case 'medium':
                difficultyText = '中级';
                break;
            case 'hard':
                difficultyText = '高级';
                break;
        }
        
        this.gameSubtitle.textContent = `${this.playerSide === 'red' ? '红方' : '黑方'} vs ${difficultyText}AI`;
        
        // 切换到游戏页面
        this.modeSelectionSection.classList.add('hidden');
        this.gameSection.classList.remove('hidden');
        
        // 初始化游戏
        this.initializeGame();
        
        // 如果玩家选择黑方，AI先行
        if (this.playerSide === 'black') {
            this.updateCurrentPlayerUI('black');
            setTimeout(() => this.aiMakeMove(), 1000);
        }
    }
    
    /**
     * 返回模式选择页面
     */
    backToModeSelection() {
        // 停止游戏计时器
        this.stopGameTimer();
        
        // 重置游戏状态
        this.resetGameState();
        
        // 切换到模式选择页面
        this.gameSection.classList.add('hidden');
        this.modeSelectionSection.classList.remove('hidden');
        
        // 关闭游戏结束模态框
        this.gameOverModal.classList.add('hidden');
    }
    
    /**
     * 初始化游戏
     */
    initializeGame() {
        // 获取棋盘元素
        const boardElement = document.getElementById('chess-board');
        
        // 创建象棋游戏实例
        this.chessGame = new ChineseChessGame(boardElement);
        
        // 设置游戏模式
        this.chessGame.isPracticeMode = true;
        this.chessGame.isAiMode = this.gameMode === 'ai';
        
        // 重写游戏结束检查方法
        const originalCheckGameOver = this.chessGame.checkGameOver;
        this.chessGame.checkGameOver = () => {
            const result = originalCheckGameOver.call(this.chessGame);
            
            if (result) {
                // 游戏结束
                this.handleGameOver();
            }
            
            return result;
        };
        
        // 重写移动棋子方法，记录走法
        const originalMovePiece = this.chessGame.movePiece;
        this.chessGame.movePiece = (fromRow, fromCol, toRow, toCol) => {
            // 获取移动的棋子
            const piece = this.chessGame.boardState[fromRow][fromCol];
            if (!piece) return;
            
            // 记录走法
            const move = {
                player: piece.color,
                piece: piece.type,
                from: { row: fromRow, col: fromCol },
                to: { row: toRow, col: toCol },
                captured: this.chessGame.boardState[toRow][toCol] ? this.chessGame.boardState[toRow][toCol].type : null
            };
            
            // 添加到走法历史
            this.moveHistoryList.push(move);
            this.moveHistoryIndex = this.moveHistoryList.length - 1;
            
            // 更新走法历史UI
            this.updateMoveHistoryUI();
            
            // 更新步数
            this.moveCount.textContent = Math.floor((this.moveHistoryList.length + 1) / 2);
            
            // 执行原始的移动棋子方法
            originalMovePiece.call(this.chessGame, fromRow, fromCol, toRow, toCol);
            
            // 更新当前玩家UI
            this.updateCurrentPlayerUI(this.chessGame.currentPlayer);
            
            // 如果是AI对战且当前轮到AI走棋，让AI走棋
            if (this.gameMode === 'ai' && this.chessGame.currentPlayer !== this.playerSide) {
                setTimeout(() => this.aiMakeMove(), 1000);
            }
        };
        
        // 开始游戏计时器
        this.startGameTimer();
        
        // 重置游戏状态
        this.resetGameState();
        
        // 更新当前玩家UI
        this.updateCurrentPlayerUI(this.chessGame.currentPlayer);
        
        // 更新走法历史UI
        this.updateMoveHistoryUI();
        
        // 更新步数
        this.moveCount.textContent = '0';
        
        // 更新游戏状态
        this.gameStatus.textContent = '进行中';
        this.gameStatus.className = 'font-medium text-green-600';
    }
    
    /**
     * 重置游戏状态
     */
    resetGameState() {
        // 停止游戏计时器
        this.stopGameTimer();
        
        // 重置走法历史
        this.moveHistoryList = [];
        this.moveHistoryIndex = -1;
        
        // 更新走法历史UI
        this.updateMoveHistoryUI();
    }
    
    /**
     * 重新开始游戏
     */
    restartGame() {
        // 初始化游戏
        this.initializeGame();
        
        // 关闭游戏结束模态框
        this.gameOverModal.classList.add('hidden');
    }
    
    /**
     * 悔棋
     */
    undoMove() {
        // 如果没有走法历史，无法悔棋
        if (this.moveHistoryIndex < 0) {
            alert('无法悔棋，没有走法记录');
            return;
        }
        
        // 如果游戏已结束，无法悔棋
        if (this.chessGame.isGameOver) {
            alert('游戏已结束，无法悔棋');
            return;
        }
        
        // 获取要撤销的走法
        const move = this.moveHistoryList[this.moveHistoryIndex];
        
        // 移动棋子回到原来的位置
        this.chessGame.movePiece(move.to.row, move.to.col, move.from.row, move.from.col);
        
        // 如果有吃子，恢复被吃的棋子
        if (move.captured) {
            this.chessGame.placePiece(move.captured, move.to.row, move.to.col, move.player === 'red' ? 'black' : 'red');
        }
        
        // 更新走法历史索引
        this.moveHistoryIndex--;
        
        // 更新走法历史UI
        this.updateMoveHistoryUI();
        
        // 更新步数
        this.moveCount.textContent = Math.floor((this.moveHistoryIndex + 2) / 2);
        
        // 更新当前玩家UI
        this.updateCurrentPlayerUI(this.chessGame.currentPlayer);
        
        // 更新游戏状态
        this.gameStatus.textContent = '进行中';
        this.gameStatus.className = 'font-medium text-green-600';
    }
    
    /**
     * 认输
     */
    resignGame() {
        // 确认认输
        if (confirm('确定要认输吗？')) {
            // 设置游戏结束
            this.chessGame.isGameOver = true;
            
            // 处理游戏结束
            this.handleGameOver(true);
        }
    }
    
    /**
     * AI走棋
     */
    aiMakeMove() {
        // 创建AI玩家
        const aiPlayer = new AIPlayer(this.chessGame, this.difficulty);
        
        // 获取AI的走法
        const move = aiPlayer.getMove();
        
        if (move) {
            // 执行AI的走法
            this.chessGame.movePiece(move.from.row, move.from.col, move.to.row, move.to.col);
        } else {
            // 没有合法走法，游戏结束
            this.chessGame.isGameOver = true;
            this.handleGameOver();
        }
    }
    
    /**
     * 开始游戏计时器
     */
    startGameTimer() {
        this.gameStartTime = new Date();
        
        // 更新时间显示
        this.updateGameTime();
        
        // 设置定时器，每秒更新一次时间
        this.gameTimer = setInterval(() => {
            this.updateGameTime();
        }, 1000);
    }
    
    /**
     * 停止游戏计时器
     */
    stopGameTimer() {
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
            this.gameTimer = null;
        }
    }
    
    /**
     * 更新游戏时间显示
     */
    updateGameTime() {
        if (!this.gameStartTime) return;
        
        const currentTime = new Date();
        const elapsedTime = Math.floor((currentTime - this.gameStartTime) / 1000);
        
        const minutes = Math.floor(elapsedTime / 60);
        const seconds = elapsedTime % 60;
        
        this.gameTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    /**
     * 更新当前玩家UI
     */
    updateCurrentPlayerUI(player) {
        if (player === 'red') {
            this.currentPlayerIndicator.className = 'w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white text-xl font-bold mr-4';
            this.currentPlayerIndicator.textContent = '红';
            this.currentPlayerText.textContent = '红方走棋';
            
            if (this.gameMode === 'ai' && player !== this.playerSide) {
                this.playerTurnText.textContent = 'AI思考中...';
            } else {
                this.playerTurnText.textContent = '请点击棋子并选择目标位置';
            }
        } else {
            this.currentPlayerIndicator.className = 'w-12 h-12 rounded-full bg-black flex items-center justify-center text-white text-xl font-bold mr-4';
            this.currentPlayerIndicator.textContent = '黑';
            this.currentPlayerText.textContent = '黑方走棋';
            
            if (this.gameMode === 'ai' && player !== this.playerSide) {
                this.playerTurnText.textContent = 'AI思考中...';
            } else {
                this.playerTurnText.textContent = '请点击棋子并选择目标位置';
            }
        }
    }
    
    /**
     * 更新走法历史UI
     */
    updateMoveHistoryUI() {
        // 清空走法历史
        this.moveHistory.innerHTML = '';
        
        // 如果没有走法历史，显示提示信息
        if (this.moveHistoryIndex < 0) {
            this.moveHistory.innerHTML = '<p class="text-gray-500 text-center">暂无走法记录</p>';
            return;
        }
        
        // 创建走法历史列表
        const moveList = document.createElement('div');
        moveList.className = 'space-y-2';
        
        // 添加走法记录
        for (let i = 0; i <= this.moveHistoryIndex; i++) {
            const move = this.moveHistoryList[i];
            
            // 创建走法记录项
            const moveItem = document.createElement('div');
            moveItem.className = 'flex items-center';
            
            // 走法编号
            const moveNumber = document.createElement('span');
            moveNumber.className = 'w-6 text-gray-500 text-sm';
            
            // 红方走法
            if (move.player === 'red') {
                moveNumber.textContent = `${Math.floor(i / 2) + 1}.`;
                
                // 走法内容
                const moveContent = document.createElement('span');
                moveContent.className = 'flex-1 font-medium';
                moveContent.textContent = this.getMoveNotation(move);
                
                // 添加到走法记录项
                moveItem.appendChild(moveNumber);
                moveItem.appendChild(moveContent);
            } 
            // 黑方走法
            else {
                // 走法内容
                const moveContent = document.createElement('span');
                moveContent.className = 'flex-1 ml-6 font-medium';
                moveContent.textContent = this.getMoveNotation(move);
                
                // 添加到走法记录项
                moveItem.appendChild(moveContent);
            }
            
            // 添加到走法历史列表
            moveList.appendChild(moveItem);
        }
        
        // 添加到走法历史容器
        this.moveHistory.appendChild(moveList);
        
        // 滚动到底部
        this.moveHistory.scrollTop = this.moveHistory.scrollHeight;
    }
    
    /**
     * 获取走法记谱
     */
    getMoveNotation(move) {
        // 棋子名称
        const pieceNames = {
            'rook': '车',
            'knight': '马',
            'bishop': '象',
            'advisor': '士',
            'king': '将',
            'cannon': '炮',
            'pawn': '兵'
        };
        
        // 列坐标（从右到左）
        const colLabels = ['九', '八', '七', '六', '五', '四', '三', '二', '一'];
        
        // 行坐标（红方从下到上，黑方从上到下）
        const rowLabels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
        
        // 棋子名称
        const pieceName = pieceNames[move.piece];
        
        // 原始位置
        const fromCol = colLabels[8 - move.from.col];
        const fromRow = move.player === 'red' ? rowLabels[move.from.row] : rowLabels[9 - move.from.row];
        
        // 目标位置
        const toCol = colLabels[8 - move.to.col];
        const toRow = move.player === 'red' ? rowLabels[move.to.row] : rowLabels[9 - move.to.row];
        
        // 移动类型
        let moveType = '';
        if (move.captured) {
            moveType = '吃';
        } else {
            moveType = '进';
            
            // 检查是否是横向移动
            if (move.from.row === move.to.row) {
                moveType = '平';
            }
        }
        
        // 组合走法记谱
        return `${pieceName}${fromCol}${fromRow}${moveType}${toCol}${toRow}`;
    }
    
    /**
     * 处理游戏结束
     */
    handleGameOver(isResign = false) {
        // 停止游戏计时器
        this.stopGameTimer();
        
        // 确定胜利者
        let winner = '';
        let resultMessage = '';
        
        if (isResign) {
            // 认输
            winner = this.chessGame.currentPlayer === 'red' ? '黑方' : '红方';
            resultMessage = `${winner}胜利！${this.chessGame.currentPlayer === 'red' ? '黑方' : '红方'}认输。`;
        } else {
            // 检查将是否存在
            let redKingExists = false;
            let blackKingExists = false;
            
            for (let row = 0; row < 10; row++) {
                for (let col = 0; col < 9; col++) {
                    const piece = this.chessGame.boardState[row][col];
                    if (piece && piece.type === 'king') {
                        if (piece.color === 'red') {
                            redKingExists = true;
                        } else {
                            blackKingExists = true;
                        }
                    }
                }
            }
            
            if (redKingExists && !blackKingExists) {
                winner = '红方';
                resultMessage = '红方胜利！黑方将被吃掉。';
            } else if (!redKingExists && blackKingExists) {
                winner = '黑方';
                resultMessage = '黑方胜利！红方将被吃掉。';
            } else {
                winner = '平局';
                resultMessage = '游戏平局！';
            }
        }
        
        // 更新游戏状态
        this.gameStatus.textContent = '已结束';
        this.gameStatus.className = 'font-medium text-red-600';
        
        // 更新游戏结果UI
        this.updateGameResultUI(winner, resultMessage);
        
        // 显示游戏结束模态框
        this.gameOverModal.classList.remove('hidden');
    }
    
    /**
     * 更新游戏结果UI
     */
    updateGameResultUI(winner, message) {
        // 更新结果图标
        if (winner === '红方') {
            this.gameResultIcon.className = 'w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4';
            this.gameResultIcon.innerHTML = '<i class="fa fa-trophy text-red-500 text-4xl"></i>';
        } else if (winner === '黑方') {
            this.gameResultIcon.className = 'w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-4';
            this.gameResultIcon.innerHTML = '<i class="fa fa-trophy text-white text-4xl"></i>';
        } else {
            this.gameResultIcon.className = 'w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4';
            this.gameResultIcon.innerHTML = '<i class="fa fa-handshake-o text-gray-500 text-4xl"></i>';
        }
        
        // 更新结果标题和消息
        this.gameResultTitle.textContent = '游戏结束';
        this.gameResultMessage.textContent = message;
    }
    
    /**
     * 保存游戏记录
     */
    saveGameRecord() {
        // 如果没有走法历史，不保存记录
        if (this.moveHistoryIndex < 0) {
            alert('没有可保存的游戏记录');
            return;
        }
        
        // 确定游戏结果
        let result = '';
        if (this.chessGame.currentPlayer === 'red') {
            result = '黑方胜利';
        } else {
            result = '红方胜利';
        }
        
        // 创建游戏记录
        const gameRecord = {
            id: Date.now().toString(),
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString(),
            mode: this.gameMode,
            difficulty: this.gameMode === 'ai' ? this.difficulty : null,
            playerSide: this.gameMode === 'ai' ? this.playerSide : null,
            result: this.playerSide === (this.chessGame.currentPlayer === 'red' ? 'black' : 'red') ? 'win' : 'lose',
            moves: this.moveHistoryList.slice(0, this.moveHistoryIndex + 1),
            gameTime: this.gameTime.textContent
        };
        
        // 保存游戏记录
        GameHistory.addRecord(gameRecord);
        
        // 更新历史记录UI
        this.updateGameHistoryUI();
        
        // 显示保存成功提示
        alert('游戏记录保存成功！');
    }
    
    /**
     * 更新历史记录UI
     */
    updateGameHistoryUI() {
        const gameHistoryBody = document.getElementById('game-history-body');
        
        // 获取游戏记录
        const records = GameHistory.getRecords();
        
        // 如果没有记录，显示提示信息
        if (records.length === 0) {
            gameHistoryBody.innerHTML = '<tr><td colspan="5" class="py-4 px-4 text-center text-gray-500">暂无对战记录</td></tr>';
            return;
        }
        
        // 清空历史记录
        gameHistoryBody.innerHTML = '';
        
        // 添加历史记录
        records.forEach(record => {
            const row = document.createElement('tr');
            
            // 日期
            const dateCell = document.createElement('td');
            dateCell.className = 'py-2 px-4 border-b';
            dateCell.textContent = record.date;
            row.appendChild(dateCell);
            
            // 模式
            const modeCell = document.createElement('td');
            modeCell.className = 'py-2 px-4 border-b';
            modeCell.textContent = record.mode === 'two-player' ? '本地双人对战' : 'AI对战';
            row.appendChild(modeCell);
            
            // 难度
            const difficultyCell = document.createElement('td');
            difficultyCell.className = 'py-2 px-4 border-b';
            
            if (record.mode === 'ai') {
                switch (record.difficulty) {
                    case 'easy':
                        difficultyCell.textContent = '初级';
                        break;
                    case 'medium':
                        difficultyCell.textContent = '中级';
                        break;
                    case 'hard':
                        difficultyCell.textContent = '高级';
                        break;
                }
            } else {
                difficultyCell.textContent = '-';
            }
            
            row.appendChild(difficultyCell);
            
            // 结果
            const resultCell = document.createElement('td');
            resultCell.className = 'py-2 px-4 border-b';
            
            if (record.mode === 'ai') {
                if (record.result === 'win') {
                    resultCell.textContent = '胜利';
                    resultCell.className += ' text-green-600';
                } else {
                    resultCell.textContent = '失败';
                    resultCell.className += ' text-red-600';
                }
            } else {
                resultCell.textContent = record.result;
            }
            
            row.appendChild(resultCell);
            
            // 操作
            const actionCell = document.createElement('td');
            actionCell.className = 'py-2 px-4 border-b';
            
            const viewButton = document.createElement('button');
            viewButton.className = 'text-primary hover:text-red-700 transition-colors duration-300';
            viewButton.innerHTML = '<i class="fa fa-eye mr-1"></i> 查看';
            viewButton.addEventListener('click', () => this.viewGameRecord(record));
            
            actionCell.appendChild(viewButton);
            row.appendChild(actionCell);
            
            // 添加到历史记录表格
            gameHistoryBody.appendChild(row);
        });
    }
    
    /**
     * 查看游戏记录
     */
    viewGameRecord(record) {
        alert('查看游戏记录功能即将上线，敬请期待！');
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    window.chineseChessPlay = new ChineseChessPlay();
});
