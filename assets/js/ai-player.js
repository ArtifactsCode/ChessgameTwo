 * 中国象棋AI玩家
 * 实现不同难度级别的AI走法生成
 */

class AIPlayer {
    constructor(chessGame, difficulty = 'easy') {
        this.chessGame = chessGame;
        this.difficulty = difficulty;
        this.aiColor = 'black'; // AI默认执黑
    }
    
    /**
     * 获取AI的走法
     */
    getMove() {
        switch (this.difficulty) {
            case 'easy':
                return this.getEasyMove();
            case 'medium':
                return this.getMediumMove();
            case 'hard':
                return this.getHardMove();
            default:
                return this.getEasyMove();
        }
    }
    
    /**
     * 初级AI走法
     * 随机选择一个合法的走法
     */
    getEasyMove() {
        // 获取所有合法的走法
        const validMoves = this.getAllValidMoves();
        
        // 如果没有合法的走法，返回null
        if (validMoves.length === 0) {
            return null;
        }
        
        // 随机选择一个走法
        const randomIndex = Math.floor(Math.random() * validMoves.length);
        return validMoves[randomIndex];
    }
    
    /**
     * 中级AI走法
     * 使用评分系统评估局面，选择最优走法
     */
    getMediumMove() {
        // 获取所有合法的走法
        const validMoves = this.getAllValidMoves();
        
        // 如果没有合法的走法，返回null
        if (validMoves.length === 0) {
            return null;
        }
        
        // 为每个走法评分
        const scoredMoves = validMoves.map(move => {
            const score = this.evaluateMove(move);
            return { move, score };
        });
        
        // 按评分排序
        scoredMoves.sort((a, b) => b.score - a.score);
        
        // 选择评分最高的走法
        return scoredMoves[0].move;
    }
    
    /**
     * 高级AI走法
     * 使用minimax算法进行多步预测
     */
    getHardMove() {
        // 获取所有合法的走法
        const validMoves = this.getAllValidMoves();
        
        // 如果没有合法的走法，返回null
        if (validMoves.length === 0) {
            return null;
        }
        
        // 使用minimax算法评估每个走法
        const scoredMoves = validMoves.map(move => {
            // 执行走法
            this.makeMove(move);
            
            // 使用minimax算法评估局面
            const score = this.minimax(2, false);
            
            // 撤销走法
            this.undoMove(move);
            
            return { move, score };
        });
        
        // 按评分排序
        scoredMoves.sort((a, b) => b.score - a.score);
        
        // 选择评分最高的走法
        return scoredMoves[0].move;
    }
    
    /**
     * 获取所有合法的走法
     */
    getAllValidMoves() {
        const validMoves = [];
        
        // 遍历所有棋子
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                const piece = this.chessGame.boardState[row][col];
                
                // 如果是AI的棋子
                if (piece && piece.color === this.aiColor) {
                    // 检查所有可能的移动位置
                    for (let toRow = 0; toRow < 10; toRow++) {
                        for (let toCol = 0; toCol < 9; toCol++) {
                            // 如果移动是合法的
                            if (this.chessGame.isValidMove(row, col, toRow, toCol)) {
                                // 检查移动后是否会被将军
                                if (this.isSafeMove(row, col, toRow, toCol)) {
                                    validMoves.push({
                                        from: { row, col },
                                        to: { row: toRow, col: toCol },
                                        piece
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        
        return validMoves;
    }
    
    /**
     * 评估走法的评分
     */
    evaluateMove(move) {
        let score = 0;
        
        // 获取移动的棋子和目标位置的棋子
        const movingPiece = move.piece;
        const targetPiece = this.chessGame.boardState[move.to.row][move.to.col];
        
        // 棋子价值
        const pieceValues = {
            'king': 1000,
            'advisor': 10,
            'bishop': 10,
            'knight': 20,
            'rook': 50,
            'cannon': 25,
            'pawn': 5
        };
        
        // 如果吃掉了对方的棋子，加上被吃棋子的价值
        if (targetPiece) {
            score += pieceValues[targetPiece.type];
        }
        
        // 位置价值
        const positionValues = this.getPositionValues();
        score += positionValues[movingPiece.type][move.to.row][move.to.col];
        
        // 检查是否将军
        if (this.wouldCheck(move)) {
            score += 10;
        }
        
        // 检查是否会被对方吃掉
        if (this.wouldBeCaptured(move)) {
            score -= pieceValues[movingPiece.type] * 0.5;
        }
        
        return score;
    }
    
    /**
     * 获取棋子位置价值表
     */
    getPositionValues() {
        // 简化的位置价值表，实际应用中可以使用更复杂的价值表
        const positionValues = {
            'pawn': Array(10).fill().map(() => Array(9).fill(0)),
            'rook': Array(10).fill().map(() => Array(9).fill(0)),
            'knight': Array(10).fill().map(() => Array(9).fill(0)),
            'bishop': Array(10).fill().map(() => Array(9).fill(0)),
            'advisor': Array(10).fill().map(() => Array(9).fill(0)),
            'cannon': Array(10).fill().map(() => Array(9).fill(0)),
            'king': Array(10).fill().map(() => Array(9).fill(0))
        };
        
        // 兵的位置价值
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                // 未过河的兵
                if (row >= 5) {
                    positionValues['pawn'][row][col] = 5 + (9 - row);
                } 
                // 过河的兵
                else {
                    positionValues['pawn'][row][col] = 10 + (9 - row) * 2;
                    
                    // 边线的兵价值较低
                    if (col === 0 || col === 8) {
                        positionValues['pawn'][row][col] -= 2;
                    }
                }
            }
        }
        
        // 车的位置价值
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                // 车在边线价值较低
                if (col === 0 || col === 8) {
                    positionValues['rook'][row][col] = 40;
                } 
                // 车在中线价值较高
                else if (col === 4) {
                    positionValues['rook'][row][col] = 55;
                } 
                // 其他位置
                else {
                    positionValues['rook'][row][col] = 45;
                }
                
                // 车在对方半场价值更高
                if (row < 5) {
                    positionValues['rook'][row][col] += 5;
                }
            }
        }
        
        // 马的位置价值
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                // 马在边线容易被绊腿
                if (col === 0 || col === 8) {
                    positionValues['knight'][row][col] = 15;
                } 
                // 马在对方半场价值更高
                else if (row < 5) {
                    positionValues['knight'][row][col] = 25;
                } 
                // 其他位置
                else {
                    positionValues['knight'][row][col] = 20;
                }
            }
        }
        
        // 象的位置价值
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                // 象不能过河
                if (row < 5) {
                    positionValues['bishop'][row][col] = 0;
                } 
                // 象的位置价值
                else {
                    // 象眼位置
                    if ((row === 6 && col === 2) || (row === 6 && col === 6) || 
                        (row === 8 && col === 2) || (row === 8 && col === 6)) {
                        positionValues['bishop'][row][col] = 15;
                    } 
                    // 其他位置
                    else {
                        positionValues['bishop'][row][col] = 10;
                    }
                }
            }
        }
        
        // 士的位置价值
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                // 士只能在九宫格内
                if (row < 7 || row > 9 || col < 3 || col > 5) {
                    positionValues['advisor'][row][col] = 0;
                } 
                // 士的位置价值
                else {
                    // 中心位置价值更高
                    if (col === 4) {
                        positionValues['advisor'][row][col] = 15;
                    } 
                    // 其他位置
                    else {
                        positionValues['advisor'][row][col] = 10;
                    }
                }
            }
        }
        
        // 炮的位置价值
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                // 炮需要炮架，在空旷位置价值较低
                if (row === 2 || row === 7) {
                    positionValues['cannon'][row][col] = 30;
                } 
                // 炮在对方半场价值更高
                else if (row < 5) {
                    positionValues['cannon'][row][col] = 25;
                } 
                // 其他位置
                else {
                    positionValues['cannon'][row][col] = 20;
                }
            }
        }
        
        // 将的位置价值
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                // 将只能在九宫格内
                if (row < 7 || row > 9 || col < 3 || col > 5) {
                    positionValues['king'][row][col] = 0;
                } 
                // 将的位置价值
                else {
                    // 中心位置价值更高
                    if (col === 4) {
                        positionValues['king'][row][col] = 1000;
                    } 
                    // 其他位置
                    else {
                        positionValues['king'][row][col] = 950;
                    }
                }
            }
        }
        
        return positionValues;
    }
    
    /**
     * 检查移动后是否会将军
     */
    wouldCheck(move) {
        // 执行走法
        this.makeMove(move);
        
        // 检查是否将军
        const isCheck = this.chessGame.isInCheck('red');
        
        // 撤销走法
        this.undoMove(move);
        
        return isCheck;
    }
    
    /**
     * 检查移动后是否会被对方吃掉
     */
    wouldBeCaptured(move) {
        // 执行走法
        this.makeMove(move);
        
        // 切换玩家
        const originalPlayer = this.chessGame.currentPlayer;
        this.chessGame.currentPlayer = this.chessGame.currentPlayer === 'red' ? 'black' : 'red';
        
        // 检查对方是否有合法的走法可以吃掉这个棋子
        let wouldBeCaptured = false;
        
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                const piece = this.chessGame.boardState[row][col];
                
                if (piece && piece.color !== this.aiColor) {
                    if (this.chessGame.isValidMove(row, col, move.to.row, move.to.col)) {
                        wouldBeCaptured = true;
                        break;
                    }
                }
            }
            
            if (wouldBeCaptured) {
                break;
            }
        }
        
        // 恢复玩家
        this.chessGame.currentPlayer = originalPlayer;
        
        // 撤销走法
        this.undoMove(move);
        
        return wouldBeCaptured;
    }
    
    /**
     * 检查移动是否安全（不会导致自己被将军）
     */
    isSafeMove(fromRow, fromCol, toRow, toCol) {
        // 执行走法
        const capturedPiece = this.chessGame.boardState[toRow][toCol];
        this.chessGame.movePiece(fromRow, fromCol, toRow, toCol);
        
        // 切换玩家
        const originalPlayer = this.chessGame.currentPlayer;
        this.chessGame.currentPlayer = this.chessGame.currentPlayer === 'red' ? 'black' : 'red';
        
        // 检查是否被将军
        const isInCheck = this.chessGame.isInCheck(this.aiColor);
        
        // 恢复玩家
        this.chessGame.currentPlayer = originalPlayer;
        
        // 撤销走法
        this.chessGame.movePiece(toRow, toCol, fromRow, fromCol);
        
        // 如果有吃子，恢复被吃的棋子
        if (capturedPiece) {
            this.chessGame.placePiece(capturedPiece.type, toRow, toCol, capturedPiece.color);
        }
        
        return !isInCheck;
    }
    
    /**
     * 执行走法
     */
    makeMove(move) {
        // 记录被吃的棋子
        move.capturedPiece = this.chessGame.boardState[move.to.row][move.to.col];
        
        // 移动棋子
        this.chessGame.movePiece(move.from.row, move.from.col, move.to.row, move.to.col);
        
        // 切换玩家
        move.originalPlayer = this.chessGame.currentPlayer;
        this.chessGame.currentPlayer = this.chessGame.currentPlayer === 'red' ? 'black' : 'red';
    }
    
    /**
     * 撤销走法
     */
    undoMove(move) {
        // 恢复玩家
        this.chessGame.currentPlayer = move.originalPlayer;
        
        // 移动棋子回到原来的位置
        this.chessGame.movePiece(move.to.row, move.to.col, move.from.row, move.from.col);
        
        // 如果有吃子，恢复被吃的棋子
        if (move.capturedPiece) {
            this.chessGame.placePiece(move.capturedPiece.type, move.to.row, move.to.col, move.capturedPiece.color);
        }
    }
    
    /**
     * minimax算法
     */
    minimax(depth, isMaximizing) {
        // 到达最大深度或游戏结束，评估局面
        if (depth === 0 || this.chessGame.checkGameOver()) {
            return this.evaluateBoard();
        }
        
        if (isMaximizing) {
            // 最大化玩家（AI）
            let maxScore = -Infinity;
            
            // 获取所有合法的走法
            const validMoves = this.getAllValidMoves();
            
            // 遍历所有走法
            for (const move of validMoves) {
                // 执行走法
                this.makeMove(move);
                
                // 递归调用minimax
                const score = this.minimax(depth - 1, false);
                
                // 撤销走法
                this.undoMove(move);
                
                // 更新最大分数
                maxScore = Math.max(maxScore, score);
            }
            
            return maxScore;
        } else {
            // 最小化玩家（人类）
            let minScore = Infinity;
            
            // 切换到人类玩家
            const originalAiColor = this.aiColor;
            this.aiColor = 'red';
            
            // 获取所有合法的走法
            const validMoves = this.getAllValidMoves();
            
            // 遍历所有走法
            for (const move of validMoves) {
                // 执行走法
                this.makeMove(move);
                
                // 递归调用minimax
                const score = this.minimax(depth - 1, true);
                
                // 撤销走法
                this.undoMove(move);
                
                // 更新最小分数
                minScore = Math.min(minScore, score);
            }
            
            // 恢复AI颜色
            this.aiColor = originalAiColor;
            
            return minScore;
        }
    }
    
    /**
     * 评估当前局面
     */
    evaluateBoard() {
        let score = 0;
        
        // 棋子价值
        const pieceValues = {
            'king': 1000,
            'advisor': 10,
            'bishop': 10,
            'knight': 20,
            'rook': 50,
            'cannon': 25,
            'pawn': 5
        };
        
        // 遍历所有棋子
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 9; col++) {
                const piece = this.chessGame.boardState[row][col];
                
                if (piece) {
                    // 棋子价值
                    let pieceValue = pieceValues[piece.type];
                    
                    // 位置价值
                    const positionValues = this.getPositionValues();
                    pieceValue += positionValues[piece.type][row][col];
                    
                    // 如果是AI的棋子，加上价值；如果是人类的棋子，减去价值
                    if (piece.color === this.aiColor) {
                        score += pieceValue;
                    } else {
                        score -= pieceValue;
                    }
                }
            }
        }
        
        // 检查是否将军
        if (this.chessGame.isInCheck('red')) {
            score += 20;
        }
        
        // 检查是否被将军
        if (this.chessGame.isInCheck(this.aiColor)) {
            score -= 20;
        }
        
        return score;
    }
}
