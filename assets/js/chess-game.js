/**
 * 中国象棋游戏核心逻辑
 * 包含棋盘初始化、棋子移动规则、游戏状态管理等功能
 */

class ChineseChessGame {
    constructor(boardElement) {
        this.board = boardElement;
        this.boardState = Array(10).fill().map(() => Array(9).fill(null));
        this.currentPlayer = 'red'; // 红方先行
        this.selectedPiece = null;
        this.isPracticeMode = false;
        this.isGameOver = false;
        
        // 初始化游戏
        this.initializeBoard();
        this.setupEventListeners();
    }
    
    /**
     * 初始化棋盘和棋子
     */
    initializeBoard() {
        // 清空棋盘
        this.board.innerHTML = '';
        
        // 创建棋盘网格
        this.createBoardGrid();
        
        // 初始化棋子位置
        this.setupPieces();
    }
    
    /**
     * 创建棋盘网格
     */
    createBoardGrid() {
        for (let i = 0; i < 10; i++) {
            for (let j = 0; j < 9; j++) {
                const cell = document.createElement('div');
                cell.className = 'absolute w-1/9 h-1/10 transform -translate-x-1/2 -translate-y-1/2';
                cell.style.left = `${(j + 0.5) * 100 / 9}%`;
                cell.style.top = `${(i + 0.5) * 100 / 10}%`;
                cell.dataset.row = i;
                cell.dataset.col = j;
                
                // 添加点击事件
                cell.addEventListener('click', () => this.handleCellClick(i, j));
                
                this.board.appendChild(cell);
            }
        }
    }
    
    /**
     * 设置棋子初始位置
     */
    setupPieces() {
        // 红方棋子
        const redPieces = [
            { type: 'rook', row: 0, col: 0 },
            { type: 'knight', row: 0, col: 1 },
            { type: 'bishop', row: 0, col: 2 },
            { type: 'advisor', row: 0, col: 3 },
            { type: 'king', row: 0, col: 4 },
            { type: 'advisor', row: 0, col: 5 },
            { type: 'bishop', row: 0, col: 6 },
            { type: 'knight', row: 0, col: 7 },
            { type: 'rook', row: 0, col: 8 },
            { type: 'cannon', row: 2, col: 1 },
            { type: 'cannon', row: 2, col: 7 },
            { type: 'pawn', row: 3, col: 0 },
            { type: 'pawn', row: 3, col: 2 },
            { type: 'pawn', row: 3, col: 4 },
            { type: 'pawn', row: 3, col: 6 },
            { type: 'pawn', row: 3, col: 8 }
        ];
        
        // 黑方棋子
        const blackPieces = [
            { type: 'rook', row: 9, col: 0 },
            { type: 'knight', row: 9, col: 1 },
            { type: 'bishop', row: 9, col: 2 },
            { type: 'advisor', row: 9, col: 3 },
            { type: 'king', row: 9, col: 4 },
            { type: 'advisor', row: 9, col: 5 },
            { type: 'bishop', row: 9, col: 6 },
            { type: 'knight', row: 9, col: 7 },
            { type: 'rook', row: 9, col: 8 },
            { type: 'cannon', row: 7, col: 1 },
            { type: 'cannon', row: 7, col: 7 },
            { type: 'pawn', row: 6, col: 0 },
            { type: 'pawn', row: 6, col: 2 },
            { type: 'pawn', row: 6, col: 4 },
            { type: 'pawn', row: 6, col: 6 },
            { type: 'pawn', row: 6, col: 8 }
        ];
        
        // 放置红方棋子
        redPieces.forEach(piece => {
            this.placePiece(piece.type, piece.row, piece.col, 'red');
        });
        
        // 放置黑方棋子
        blackPieces.forEach(piece => {
            this.placePiece(piece.type, piece.row, piece.col, 'black');
        });
    }
    
    /**
     * 在指定位置放置棋子
     */
    placePiece(type, row, col, color) {
        // 创建棋子元素
        const piece = document.createElement('div');
        piece.className = `absolute w-4/5 h-4/5 rounded-full flex items-center justify-center text-xl font-bold cursor-pointer transition-all duration-300 transform hover:scale-110 z-10`;
        
        // 设置棋子颜色和文本
        if (color === 'red') {
            piece.classList.add('bg-red-600', 'text-white');
        } else {
            piece.classList.add('bg-black', 'text-white');
        }
        
        // 设置棋子文本
        const pieceTexts = {
            'rook': '车',
            'knight': '马',
            'bishop': '象',
            'advisor': '士',
            'king': '将',
            'cannon': '炮',
            'pawn': '兵'
        };
        
        piece.textContent = pieceTexts[type];
        
        // 设置棋子位置
        piece.style.left = `${(col + 0.5) * 100 / 9}%`;
        piece.style.top = `${(row + 0.5) * 100 / 10}%`;
        
        // 存储棋子信息
        piece.dataset.type = type;
        piece.dataset.color = color;
        piece.dataset.row = row;
        piece.dataset.col = col;
        
        // 添加点击事件
        piece.addEventListener('click', (e) => {
            e.stopPropagation();
            this.handlePieceClick(row, col);
        });
        
        // 添加到棋盘
        this.board.appendChild(piece);
        
        // 更新棋盘状态
        this.boardState[row][col] = {
            type,
            color,
            element: piece
        };
    }
    
    /**
     * 设置事件监听器
     */
    setupEventListeners() {
        // 演示按钮点击事件
        document.getElementById('play-btn').addEventListener('click', () => {
            this.startDemo();
        });
        
        // 练习按钮点击事件
        document.getElementById('practice-btn').addEventListener('click', () => {
            this.startPractice();
        });
        
        // 上一步按钮点击事件
        document.getElementById('prev-btn').addEventListener('click', () => {
            this.goToPreviousStep();
        });
        
        // 下一步按钮点击事件
        document.getElementById('next-btn').addEventListener('click', () => {
            this.goToNextStep();
        });
    }
    
    /**
     * 处理单元格点击事件
     */
    handleCellClick(row, col) {
        if (this.isGameOver || !this.isPracticeMode) return;
        
        // 如果已经选中了一个棋子，尝试移动
        if (this.selectedPiece) {
            const { fromRow, fromCol } = this.selectedPiece;
            
            // 检查移动是否合法
            if (this.isValidMove(fromRow, fromCol, row, col)) {
                this.movePiece(fromRow, fromCol, row, col);
                
                // 如果是练习模式，检查是否完成任务
                if (this.isPracticeMode) {
                    this.checkPracticeCompletion();
                }
                
                // 切换玩家
                this.currentPlayer = this.currentPlayer === 'red' ? 'black' : 'red';
                
                // 如果是AI对战模式，AI进行下一步
                if (this.isAiMode && this.currentPlayer === 'black') {
                    setTimeout(() => this.aiMove(), 1000);
                }
            }
            
            // 取消选中状态
            this.selectedPiece = null;
            this.updateBoardHighlights();
        }
    }
    
    /**
     * 处理棋子点击事件
     */
    handlePieceClick(row, col) {
        if (this.isGameOver || !this.isPracticeMode) return;
        
        const piece = this.boardState[row][col];
        
        // 如果点击的是当前玩家的棋子，选中它
        if (piece && piece.color === this.currentPlayer) {
            this.selectedPiece = { fromRow: row, fromCol: col };
            this.updateBoardHighlights();
        }
        // 如果已经选中了一个棋子，尝试移动到点击的棋子位置（吃子）
        else if (this.selectedPiece) {
            const { fromRow, fromCol } = this.selectedPiece;
            
            // 检查移动是否合法
            if (this.isValidMove(fromRow, fromCol, row, col)) {
                this.movePiece(fromRow, fromCol, row, col);
                
                // 如果是练习模式，检查是否完成任务
                if (this.isPracticeMode) {
                    this.checkPracticeCompletion();
                }
                
                // 切换玩家
                this.currentPlayer = this.currentPlayer === 'red' ? 'black' : 'red';
                
                // 如果是AI对战模式，AI进行下一步
                if (this.isAiMode && this.currentPlayer === 'black') {
                    setTimeout(() => this.aiMove(), 1000);
                }
            }
            
            // 取消选中状态
            this.selectedPiece = null;
            this.updateBoardHighlights();
        }
    }
    
    /**
     * 更新棋盘高亮显示
     */
    updateBoardHighlights() {
        // 移除所有高亮
        document.querySelectorAll('.chess-board .highlight, .chess-board .selected').forEach(el => {
            el.classList.remove('highlight', 'selected', 'bg-primary', 'bg-opacity-30', 'rounded-full');
        });
        
        // 如果有选中的棋子，高亮显示它和可移动的位置
        if (this.selectedPiece) {
            const { fromRow, fromCol } = this.selectedPiece;
            
            // 高亮选中的棋子
            const selectedCell = this.board.querySelector(`[data-row="${fromRow}"][data-col="${fromCol}"]`);
            if (selectedCell) {
                selectedCell.classList.add('selected', 'bg-primary', 'bg-opacity-30', 'rounded-full');
            }
            
            // 高亮可移动的位置
            for (let row = 0; row < 10; row++) {
                for (let col = 0; col < 9; col++) {
                    if (this.isValidMove(fromRow, fromCol, row, col)) {
                        const cell = this.board.querySelector(`[data-row="${row}"][data-col="${col}"]`);
                        if (cell) {
                            cell.classList.add('highlight', 'bg-green-500', 'bg-opacity-30', 'rounded-full');
                        }
                    }
                }
            }
        }
    }
    
    /**
     * 检查移动是否合法
     */
    isValidMove(fromRow, fromCol, toRow, toCol) {
        // 获取移动的棋子
        const piece = this.boardState[fromRow][fromCol];
        if (!piece) return false;
        
        // 不能移动到自己的棋子上
        const targetPiece = this.boardState[toRow][toCol];
        if (targetPiece && targetPiece.color === piece.color) return false;
        
        // 根据棋子类型检查移动规则
        switch (piece.type) {
            case 'rook': // 车
                return this.isValidRookMove(fromRow, fromCol, toRow, toCol);
            case 'knight': // 马
                return this.isValidKnightMove(fromRow, fromCol, toRow, toCol);
            case 'bishop': // 象
                return this.isValidBishopMove(fromRow, fromCol, toRow, toCol);
            case 'advisor': // 士
                return this.isValidAdvisorMove(fromRow, fromCol, toRow, toCol);
            case 'king': // 将
                return this.isValidKingMove(fromRow, fromCol, toRow, toCol);
            case 'cannon': // 炮
                return this.isValidCannonMove(fromRow, fromCol, toRow, toCol);
            case 'pawn': // 兵
                return this.isValidPawnMove(fromRow, fromCol, toRow, toCol);
            default:
                return false;
        }
    }
    
    /**
     * 检查车的移动是否合法
     */
    isValidRookMove(fromRow, fromCol, toRow, toCol) {
        // 车只能走直线
        if (fromRow !== toRow && fromCol !== toCol) return false;
        
        // 检查路径上是否有棋子阻挡
        if (fromRow === toRow) {
            // 水平移动
            const minCol = Math.min(fromCol, toCol);
            const maxCol = Math.max(fromCol, toCol);
            
            for (let col = minCol + 1; col < maxCol; col++) {
                if (this.boardState[fromRow][col]) return false;
            }
        } else {
            // 垂直移动
            const minRow = Math.min(fromRow, toRow);
            const maxRow = Math.max(fromRow, toRow);
            
            for (let row = minRow + 1; row < maxRow; row++) {
                if (this.boardState[row][fromCol]) return false;
            }
        }
        
        return true;
    }
    
    /**
     * 检查马的移动是否合法
     */
    isValidKnightMove(fromRow, fromCol, toRow, toCol) {
        // 马走日字
        const rowDiff = Math.abs(fromRow - toRow);
        const colDiff = Math.abs(fromCol - toCol);
        
        if (!((rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2))) {
            return false;
        }
        
        // 检查马腿是否被绊
        if (rowDiff === 2) {
            // 上下移动
            const midRow = fromRow + (toRow > fromRow ? 1 : -1);
            if (this.boardState[midRow][fromCol]) return false;
        } else {
            // 左右移动
            const midCol = fromCol + (toCol > fromCol ? 1 : -1);
            if (this.boardState[fromRow][midCol]) return false;
        }
        
        return true;
    }
    
    /**
     * 检查象的移动是否合法
     */
    isValidBishopMove(fromRow, fromCol, toRow, toCol) {
        // 象走田字
        const rowDiff = Math.abs(fromRow - toRow);
        const colDiff = Math.abs(fromCol - toCol);
        
        if (rowDiff !== 2 || colDiff !== 2) return false;
        
        // 象不能过河
        if ((fromRow < 5 && toRow >= 5) || (fromRow >= 5 && toRow < 5)) return false;
        
        // 检查象眼是否被塞
        const midRow = fromRow + (toRow - fromRow) / 2;
        const midCol = fromCol + (toCol - fromCol) / 2;
        
        if (this.boardState[midRow][midCol]) return false;
        
        return true;
    }
    
    /**
     * 检查士的移动是否合法
     */
    isValidAdvisorMove(fromRow, fromCol, toRow, toCol) {
        // 士走斜线，只能在九宫格内移动
        const rowDiff = Math.abs(fromRow - toRow);
        const colDiff = Math.abs(fromCol - toCol);
        
        if (rowDiff !== 1 || colDiff !== 1) return false;
        
        // 检查是否在九宫格内
        if (fromRow < 0 || fromRow > 9 || fromCol < 3 || fromCol > 5) return false;
        if (toRow < 0 || toRow > 9 || toCol < 3 || toCol > 5) return false;
        
        // 红方士不能过河到黑方九宫
        if (fromRow < 5 && toRow >= 5) return false;
        
        // 黑方士不能过河到红方九宫
        if (fromRow >= 5 && toRow < 5) return false;
        
        return true;
    }
    
    /**
     * 检查将的移动是否合法
     */
    isValidKingMove(fromRow, fromCol, toRow, toCol) {
        // 将走直线，只能在九宫格内移动一格
        const rowDiff = Math.abs(fromRow - toRow);
        const colDiff = Math.abs(fromCol - toCol);
        
        if (!((rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1))) return false;
        
        // 检查是否在九宫格内
        if (fromRow < 0 || fromRow > 9 || fromCol < 3 || fromCol > 5) return false;
        if (toRow < 0 || toRow > 9 || toCol < 3 || toCol > 5) return false;
        
        // 红方将不能过河到黑方九宫
        if (fromRow < 5 && toRow >= 5) return false;
        
        // 黑方将不能过河到红方九宫
        if (fromRow >= 5 && toRow < 5) return false;
        
        // 检查将帅是否对面
        if (this.isKingFacingKing(toRow, toCol)) return false;
        
        return true;
    }
    
    /**
     * 检查将帅是否对面
     */
    isKingFacingKing(kingRow, kingCol) {
        const kingColor = this.boardState[kingRow][kingCol].color;
        const enemyKingColor = kingColor === 'red' ? 'black' : 'red';
        
        // 查找对方的将
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                const piece = this.boardState[row][col];
                if (piece && piece.type === 'king' && piece.color === enemyKingColor) {
                    // 检查是否在同一列
                    if (col === kingCol) {
                        // 检查中间是否有棋子阻挡
                        let hasBlockingPiece = false;
                        const minRow = Math.min(kingRow, row);
                        const maxRow = Math.max(kingRow, row);
                        
                        for (let r = minRow + 1; r < maxRow; r++) {
                            if (this.boardState[r][col]) {
                                hasBlockingPiece = true;
                                break;
                            }
                        }
                        
                        if (!hasBlockingPiece) {
                            return true;
                        }
                    }
                }
            }
        }
        
        return false;
    }
    
    /**
     * 检查炮的移动是否合法
     */
    isValidCannonMove(fromRow, fromCol, toRow, toCol) {
        // 炮走直线
        if (fromRow !== toRow && fromCol !== toCol) return false;
        
        // 检查目标位置是否有棋子
        const targetPiece = this.boardState[toRow][toCol];
        
        // 检查路径上的棋子数量
        let pieceCount = 0;
        
        if (fromRow === toRow) {
            // 水平移动
            const minCol = Math.min(fromCol, toCol);
            const maxCol = Math.max(fromCol, toCol);
            
            for (let col = minCol + 1; col < maxCol; col++) {
                if (this.boardState[fromRow][col]) {
                    pieceCount++;
                }
            }
        } else {
            // 垂直移动
            const minRow = Math.min(fromRow, toRow);
            const maxRow = Math.max(fromRow, toRow);
            
            for (let row = minRow + 1; row < maxRow; row++) {
                if (this.boardState[row][fromCol]) {
                    pieceCount++;
                }
            }
        }
        
        // 炮不吃子时，路径上不能有棋子
        if (!targetPiece && pieceCount !== 0) return false;
        
        // 炮吃子时，路径上必须有且仅有一个棋子（炮架）
        if (targetPiece && pieceCount !== 1) return false;
        
        return true;
    }
    
    /**
     * 检查兵的移动是否合法
     */
    isValidPawnMove(fromRow, fromCol, toRow, toCol) {
        const piece = this.boardState[fromRow][fromCol];
        const rowDiff = Math.abs(fromRow - toRow);
        const colDiff = Math.abs(fromCol - toCol);
        
        // 兵未过河时，只能向前走一格
        if ((piece.color === 'red' && fromRow < 5) || (piece.color === 'black' && fromRow >= 5)) {
            // 红方兵未过河（在己方半场）
            if (piece.color === 'red') {
                // 只能向前走一格
                if (toRow !== fromRow + 1 || colDiff !== 0) return false;
            } 
            // 黑方兵未过河（在己方半场）
            else {
                // 只能向前走一格
                if (toRow !== fromRow - 1 || colDiff !== 0) return false;
            }
        } 
        // 兵过河后，可以向前、向左或向右走一格
        else {
            // 检查是否走了一格
            if ((rowDiff !== 1 || colDiff !== 0) && (rowDiff !== 0 || colDiff !== 1)) return false;
            
            // 检查是否向后走
            if (piece.color === 'red' && toRow < fromRow) return false;
            if (piece.color === 'black' && toRow > fromRow) return false;
        }
        
        // 检查是否吃子
        if (colDiff !== 0) {
            // 吃子时，目标位置必须有对方棋子
            if (!this.boardState[toRow][toCol] || this.boardState[toRow][toCol].color === piece.color) {
                return false;
            }
        } else {
            // 不吃子时，目标位置不能有棋子
            if (this.boardState[toRow][toCol]) {
                return false;
            }
        }
        
        return true;
    }
    
    /**
     * 移动棋子
     */
    movePiece(fromRow, fromCol, toRow, toCol) {
        // 获取移动的棋子
        const piece = this.boardState[fromRow][fromCol];
        if (!piece) return;
        
        // 移除目标位置的棋子（如果有）
        if (this.boardState[toRow][toCol]) {
            const targetPieceElement = this.boardState[toRow][toCol].element;
            this.board.removeChild(targetPieceElement);
        }
        
        // 更新棋子位置
        const pieceElement = piece.element;
        pieceElement.style.left = `${(toCol + 0.5) * 100 / 9}%`;
        pieceElement.style.top = `${(toRow + 0.5) * 100 / 10}%`;
        pieceElement.dataset.row = toRow;
        pieceElement.dataset.col = toCol;
        
        // 更新棋盘状态
        this.boardState[toRow][toCol] = piece;
        this.boardState[fromRow][fromCol] = null;
        
        // 检查游戏是否结束
        this.checkGameOver();
    }
    
    /**
     * 检查游戏是否结束
     */
    checkGameOver() {
        // 检查是否有一方的将被吃掉
        let redKingExists = false;
        let blackKingExists = false;
        
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                const piece = this.boardState[row][col];
                if (piece && piece.type === 'king') {
                    if (piece.color === 'red') {
                        redKingExists = true;
                    } else {
                        blackKingExists = true;
                    }
                }
            }
        }
        
        if (!redKingExists || !blackKingExists) {
            this.isGameOver = true;
            const winner = redKingExists ? '红方' : '黑方';
            alert(`${winner}胜利！游戏结束。`);
            return true;
        }
        
        return false;
    }
    
    /**
     * 开始演示模式
     */
    startDemo() {
        this.isPracticeMode = false;
        this.isAiMode = false;
        this.isGameOver = false;
        
        // 根据当前选中的等级，播放相应的演示
        const selectedLevel = document.querySelector('.level-card.bg-primary');
        if (!selectedLevel) {
            alert('请先选择一个难度等级');
            return;
        }
        
        const level = selectedLevel.querySelector('div:first-child').textContent;
        
        // 根据等级播放不同的演示
        switch (level) {
            case '1':
                this.demoLevel1();
                break;
            case '2':
                this.demoLevel2();
                break;
            case '3':
                this.demoLevel3();
                break;
            // 其他等级的演示...
            default:
                alert('演示功能即将上线，敬请期待！');
        }
    }
    
    /**
     * 第一级演示：棋盘与棋子
     */
    demoLevel1() {
        alert('正在播放第一级演示：棋盘与棋子');
        // 这里可以添加具体的演示逻辑
    }
    
    /**
     * 第二级演示：车与炮
     */
    demoLevel2() {
        alert('正在播放第二级演示：车与炮的走法');
        // 这里可以添加具体的演示逻辑
    }
    
    /**
     * 第三级演示：马与象
     */
    demoLevel3() {
        alert('正在播放第三级演示：马与象的走法');
        // 这里可以添加具体的演示逻辑
    }
    
    /**
     * 开始练习模式
     */
    startPractice() {
        this.isPracticeMode = true;
        this.isAiMode = false;
        this.isGameOver = false;
        this.selectedPiece = null;
        
        // 根据当前选中的等级，设置相应的练习
        const selectedLevel = document.querySelector('.level-card.bg-primary');
        if (!selectedLevel) {
            alert('请先选择一个难度等级');
            return;
        }
        
        const level = selectedLevel.querySelector('div:first-child').textContent;
        
        // 根据等级设置不同的练习
        switch (level) {
            case '1':
                this.setupPracticeLevel1();
                break;
            case '2':
                this.setupPracticeLevel2();
                break;
            case '3':
                this.setupPracticeLevel3();
                break;
            // 其他等级的练习...
            default:
                alert('练习功能即将上线，敬请期待！');
        }
    }
    
    /**
     * 第一级练习：棋盘与棋子
     */
    setupPracticeLevel1() {
        // 清空棋盘
        this.clearBoard();
        
        // 创建一个简化的棋盘，只放置几个棋子供识别练习
        this.placePiece('rook', 0, 0, 'red');
        this.placePiece('knight', 0, 1, 'red');
        this.placePiece('bishop', 0, 2, 'red');
        this.placePiece('advisor', 0, 3, 'red');
        this.placePiece('king', 0, 4, 'red');
        
        alert('第一级练习：请识别棋盘上的棋子');
    }
    
    /**
     * 第二级练习：车与炮
     */
    setupPracticeLevel2() {
        // 清空棋盘
        this.clearBoard();
        
        // 创建一个简化的棋盘，只放置车和炮供练习
        this.placePiece('rook', 0, 0, 'red');
        this.placePiece('cannon', 0, 2, 'red');
        this.placePiece('pawn', 2, 0, 'black');
        this.placePiece('pawn', 2, 2, 'black');
        
        alert('第二级练习：请移动车和炮，吃掉对方的兵');
    }
    
    /**
     * 第三级练习：马与象
     */
    setupPracticeLevel3() {
        // 清空棋盘
        this.clearBoard();
        
        // 创建一个简化的棋盘，只放置马和象供练习
        this.placePiece('knight', 0, 1, 'red');
        this.placePiece('bishop', 0, 2, 'red');
        this.placePiece('pawn', 2, 2, 'black');
        this.placePiece('pawn', 3, 3, 'black');
        
        alert('第三级练习：请移动马和象，吃掉对方的兵');
    }
    
    /**
     * 检查练习是否完成
     */
    checkPracticeCompletion() {
        // 根据当前选中的等级，检查不同的练习完成条件
        const selectedLevel = document.querySelector('.level-card.bg-primary');
        if (!selectedLevel) return;
        
        const level = selectedLevel.querySelector('div:first-child').textContent;
        
        // 根据等级检查不同的练习完成条件
        switch (level) {
            case '1':
                // 第一级练习不需要检查完成条件
                break;
            case '2':
                this.checkPracticeLevel2Completion();
                break;
            case '3':
                this.checkPracticeLevel3Completion();
                break;
            // 其他等级的练习检查...
        }
    }
    
    /**
     * 检查第二级练习是否完成
     */
    checkPracticeLevel2Completion() {
        // 检查是否所有黑方棋子都被吃掉
        let blackPiecesRemaining = false;
        
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                const piece = this.boardState[row][col];
                if (piece && piece.color === 'black') {
                    blackPiecesRemaining = true;
                    break;
                }
            }
            if (blackPiecesRemaining) break;
        }
        
        if (!blackPiecesRemaining) {
            alert('恭喜你完成了第二级练习！');
            this.isPracticeMode = false;
        }
    }
    
    /**
     * 检查第三级练习是否完成
     */
    checkPracticeLevel3Completion() {
        // 检查是否所有黑方棋子都被吃掉
        let blackPiecesRemaining = false;
        
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                const piece = this.boardState[row][col];
                if (piece && piece.color === 'black') {
                    blackPiecesRemaining = true;
                    break;
                }
            }
            if (blackPiecesRemaining) break;
        }
        
        if (!blackPiecesRemaining) {
            alert('恭喜你完成了第三级练习！');
            this.isPracticeMode = false;
        }
    }
    
    /**
     * 清空棋盘
     */
    clearBoard() {
        // 移除所有棋子
        document.querySelectorAll('.chess-board [data-type]').forEach(piece => {
            this.board.removeChild(piece);
        });
        
        // 重置棋盘状态
        this.boardState = Array(10).fill().map(() => Array(9).fill(null));
    }
    
    /**
     * 切换到上一步
     */
    goToPreviousStep() {
        alert('上一步功能即将上线，敬请期待！');
    }
    
    /**
     * 切换到下一步
     */
    goToNextStep() {
        alert('下一步功能即将上线，敬请期待！');
    }
    
    /**
     * AI移动
     */
    aiMove() {
        // 简单的AI移动逻辑
        // 这里只是一个示例，实际的AI逻辑会更复杂
        
        // 遍历所有黑方棋子，找到第一个可以移动的棋子
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                const piece = this.boardState[row][col];
                
                if (piece && piece.color === 'black') {
                    // 尝试移动到一个随机位置
                    for (let toRow = 0; toRow < 10; toRow++) {
                        for (let toCol = 0; toCol < 9; toCol++) {
                            if (this.isValidMove(row, col, toRow, toCol)) {
                                // 记录移动前的状态
                                const targetPiece = this.boardState[toRow][toCol];
                                
                                // 移动棋子
                                this.movePiece(row, col, toRow, toCol);
                                
                                // 检查移动后是否会被将军
                                if (!this.isInCheck('black')) {
                                    // 如果不会被将军，完成移动
                                    return;
                                } else {
                                    // 如果会被将军，撤销移动
                                    this.movePiece(toRow, toCol, row, col);
                                    
                                    // 如果有吃子，恢复被吃的棋子
                                    if (targetPiece) {
                                        this.placePiece(targetPiece.type, toRow, toCol, targetPiece.color);
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        
        // 如果没有找到合适的移动，游戏结束
        this.isGameOver = true;
        alert('红方胜利！游戏结束。');
    }
    
    /**
     * 检查指定颜色的将是否被将军
     */
    isInCheck(color) {
        // 查找指定颜色的将
        let kingRow, kingCol;
        
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                const piece = this.boardState[row][col];
                if (piece && piece.type === 'king' && piece.color === color) {
                    kingRow = row;
                    kingCol = col;
                    break;
                }
            }
            if (kingRow !== undefined) break;
        }
        
        // 如果没有找到将，说明已经被吃掉，返回true
        if (kingRow === undefined) return true;
        
        // 检查对方的棋子是否能攻击到将
        const enemyColor = color === 'red' ? 'black' : 'red';
        
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                const piece = this.boardState[row][col];
                if (piece && piece.color === enemyColor) {
                    if (this.isValidMove(row, col, kingRow, kingCol)) {
                        return true;
                    }
                }
            }
        }
        
        return false;
    }
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', function() {
    const boardElement = document.getElementById('chess-board');
    if (boardElement) {
        window.chessGame = new ChineseChessGame(boardElement);
    }
});
