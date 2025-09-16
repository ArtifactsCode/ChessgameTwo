/**
 * 中国象棋对战记录管理
 * 实现对战记录的保存、查询和删除功能
 */

class GameHistory {
    /**
     * 保存游戏记录
     */
    static addRecord(record) {
        // 获取现有的记录
        let records = this.getRecords();
        
        // 添加新记录
        records.push(record);
        
        // 限制记录数量，最多保存100条
        if (records.length > 100) {
            records = records.slice(-100);
        }
        
        // 保存到localStorage
        localStorage.setItem('chineseChessGameHistory', JSON.stringify(records));
    }
    
    /**
     * 获取所有游戏记录
     */
    static getRecords() {
        // 从localStorage获取记录
        const recordsJson = localStorage.getItem('chineseChessGameHistory');
        
        // 如果没有记录，返回空数组
        if (!recordsJson) {
            return [];
        }
        
        // 解析并返回记录
        return JSON.parse(recordsJson);
    }
    
    /**
     * 获取指定ID的游戏记录
     */
    static getRecordById(id) {
        // 获取所有记录
        const records = this.getRecords();
        
        // 查找指定ID的记录
        return records.find(record => record.id === id);
    }
    
    /**
     * 删除指定ID的游戏记录
     */
    static deleteRecordById(id) {
        // 获取所有记录
        let records = this.getRecords();
        
        // 删除指定ID的记录
        records = records.filter(record => record.id !== id);
        
        // 保存到localStorage
        localStorage.setItem('chineseChessGameHistory', JSON.stringify(records));
    }
    
    /**
     * 清空所有游戏记录
     */
    static clearAllRecords() {
        // 从localStorage删除记录
        localStorage.removeItem('chineseChessGameHistory');
    }
    
    /**
     * 获取最近的游戏记录
     */
    static getRecentRecords(count = 10) {
        // 获取所有记录
        const records = this.getRecords();
        
        // 返回最近的count条记录
        return records.slice(-count);
    }
    
    /**
     * 获取AI对战的记录
     */
    static getAIRecords() {
        // 获取所有记录
        const records = this.getRecords();
        
        // 筛选AI对战的记录
        return records.filter(record => record.mode === 'ai');
    }
    
    /**
     * 获取本地双人对战的记录
     */
    static getTwoPlayerRecords() {
        // 获取所有记录
        const records = this.getRecords();
        
        // 筛选本地双人对战的记录
        return records.filter(record => record.mode === 'two-player');
    }
    
    /**
     * 获取AI对战的胜率
     */
    static getAIWinRate() {
        // 获取AI对战的记录
        const aiRecords = this.getAIRecords();
        
        // 如果没有记录，返回0
        if (aiRecords.length === 0) {
            return 0;
        }
        
        // 计算胜利次数
        const winCount = aiRecords.filter(record => record.result === 'win').length;
        
        // 计算胜率
        return Math.round((winCount / aiRecords.length) * 100);
    }
    
    /**
     * 获取指定难度级别的AI对战记录
     */
    static getRecordsByDifficulty(difficulty) {
        // 获取所有记录
        const records = this.getRecords();
        
        // 筛选指定难度级别的AI对战记录
        return records.filter(record => record.mode === 'ai' && record.difficulty === difficulty);
    }
    
    /**
     * 获取指定难度级别的AI对战胜率
     */
    static getWinRateByDifficulty(difficulty) {
        // 获取指定难度级别的AI对战记录
        const records = this.getRecordsByDifficulty(difficulty);
        
        // 如果没有记录，返回0
        if (records.length === 0) {
            return 0;
        }
        
        // 计算胜利次数
        const winCount = records.filter(record => record.result === 'win').length;
        
        // 计算胜率
        return Math.round((winCount / records.length) * 100);
    }
    
    /**
     * 导出游戏记录
     */
    static exportRecords() {
        // 获取所有记录
        const records = this.getRecords();
        
        // 如果没有记录，返回null
        if (records.length === 0) {
            return null;
        }
        
        // 创建导出对象
        const exportData = {
            type: 'ChineseChessGameHistory',
            version: '1.0',
            exportDate: new Date().toISOString(),
            records: records
        };
        
        // 转换为JSON字符串
        const exportJson = JSON.stringify(exportData, null, 2);
        
        // 创建Blob对象
        const blob = new Blob([exportJson], { type: 'application/json' });
        
        // 创建下载链接
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chinese-chess-game-history-${new Date().toISOString().slice(0, 10)}.json`;
        
        // 触发下载
        document.body.appendChild(a);
        a.click();
        
        // 清理
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 0);
        
        return exportJson;
    }
    
    /**
     * 导入游戏记录
     */
    static importRecords(importData) {
        try {
            // 解析导入数据
            let records = [];
            
            if (typeof importData === 'string') {
                records = JSON.parse(importData).records;
            } else if (typeof importData === 'object' && importData.records) {
                records = importData.records;
            }
            
            // 如果没有记录，返回false
            if (!records || records.length === 0) {
                return false;
            }
            
            // 获取现有的记录
            let existingRecords = this.getRecords();
            
            // 添加导入的记录
            existingRecords = existingRecords.concat(records);
            
            // 去重（根据ID）
            existingRecords = existingRecords.filter((record, index, self) => {
                return self.findIndex(r => r.id === record.id) === index;
            });
            
            // 限制记录数量，最多保存100条
            if (existingRecords.length > 100) {
                existingRecords = existingRecords.slice(-100);
            }
            
            // 保存到localStorage
            localStorage.setItem('chineseChessGameHistory', JSON.stringify(existingRecords));
            
            return true;
        } catch (error) {
            console.error('导入游戏记录失败:', error);
            return false;
        }
    }
}
