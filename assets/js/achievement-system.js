 * 成就系统
 * 负责管理用户的学习进度、成就解锁和证书生成
 */

class AchievementSystem {
    constructor() {
        this.userProgress = this.loadUserProgress();
        this.achievements = this.loadAchievements();
        this.stories = this.loadStories();
        
        // 初始化成就系统
        this.initializeAchievementSystem();
        
        // 绑定事件监听器
        this.setupEventListeners();
    }
    
    /**
     * 加载用户进度
     */
    loadUserProgress() {
        // 从localStorage加载用户进度
        const savedProgress = localStorage.getItem('chineseChessUserProgress');
        
        if (savedProgress) {
            return JSON.parse(savedProgress);
        }
        
        // 默认进度
        return {
            userId: this.generateUniqueId(),
            name: "象棋爱好者",
            completedLevels: [1],
            currentLevel: 1,
            achievements: [
                { id: "achievement-1", name: "入门弟子", unlocked: true, date: new Date().toISOString() }
            ],
            unlockedStories: ["story-1"],
            lastPlayed: new Date().toISOString()
        };
    }
    
    /**
     * 保存用户进度
     */
    saveUserProgress() {
        localStorage.setItem('chineseChessUserProgress', JSON.stringify(this.userProgress));
    }
    
    /**
     * 加载成就数据
     */
    loadAchievements() {
        return [
            {
                id: "achievement-1",
                name: "入门弟子",
                description: "完成第一级教程",
                icon: "fa-star",
                color: "bg-primary",
                condition: (progress) => progress.completedLevels.includes(1)
            },
            {
                id: "achievement-2",
                name: "车炮大师",
                description: "完成第二级教程",
                icon: "fa-rook",
                color: "bg-highlight",
                condition: (progress) => progress.completedLevels.includes(2)
            },
            {
                id: "achievement-3",
                name: "马象高手",
                description: "完成第三级教程",
                icon: "fa-horse",
                color: "bg-accent",
                condition: (progress) => progress.completedLevels.includes(3)
            },
            {
                id: "achievement-4",
                name: "士将守护者",
                description: "完成第四级教程",
                icon: "fa-shield",
                color: "bg-green-500",
                condition: (progress) => progress.completedLevels.includes(4)
            },
            {
                id: "achievement-5",
                name: "兵卒先锋",
                description: "完成第五级教程",
                icon: "fa-chess-pawn",
                color: "bg-purple-500",
                condition: (progress) => progress.completedLevels.includes(5)
            },
            {
                id: "achievement-6",
                name: "杀法大师",
                description: "完成第六级教程",
                icon: "fa-crosshairs",
                color: "bg-red-500",
                condition: (progress) => progress.completedLevels.includes(6)
            },
            {
                id: "achievement-7",
                name: "开局专家",
                description: "完成第七级教程",
                icon: "fa-chess-board",
                color: "bg-blue-500",
                condition: (progress) => progress.completedLevels.includes(7)
            },
            {
                id: "achievement-8",
                name: "中局战略家",
                description: "完成第八级教程",
                icon: "fa-chess-knight",
                color: "bg-yellow-500",
                condition: (progress) => progress.completedLevels.includes(8)
            },
            {
                id: "achievement-9",
                name: "残局大师",
                description: "完成第九级教程",
                icon: "fa-chess-king",
                color: "bg-indigo-500",
                condition: (progress) => progress.completedLevels.includes(9)
            },
            {
                id: "achievement-10",
                name: "象棋大师",
                description: "完成所有十级教程",
                icon: "fa-trophy",
                color: "bg-gradient-to-r from-yellow-400 to-red-500",
                condition: (progress) => progress.completedLevels.length === 10
            }
        ];
    }
    
    /**
     * 加载故事数据
     */
    loadStories() {
        return [
            {
                id: "story-1",
                title: "楚河汉界的由来",
                description: "楚河汉界源于中国历史上的楚汉相争时期。公元前203年，刘邦和项羽约定以鸿沟为界，中分天下，以西为汉，以东为楚。这一历史事件后来被融入中国象棋中，成为棋盘中间的"楚河汉界"。",
                image: "https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/a8015a2e77734ff89e21b80c7b3c3f54~tplv-a9rns2rl98-image.image?rcl=20250915153710648C24E3A6343222247E&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1760513913&x-signature=ee86wy9UTle4R14ydg6wAGflDhc%3D",
                condition: (progress) => progress.completedLevels.includes(1)
            },
            {
                id: "story-2",
                title: "橘中秘的传说",
                description: "《橘中秘》是中国象棋史上的经典棋谱，传说中有两位老人在橘子中对弈，后来将棋艺传授给了一位年轻人...",
                image: "",
                condition: (progress) => progress.completedLevels.includes(3)
            },
            {
                id: "story-3",
                title: "象棋与兵法",
                description: "中国象棋蕴含着丰富的军事思想和战略战术，与《孙子兵法》等古代兵书有着密切的联系...",
                image: "",
                condition: (progress) => progress.completedLevels.includes(5)
            },
            {
                id: "story-4",
                title: "古代象棋名局",
                description: "历史上有许多著名的象棋对局，这些对局展现了高超的棋艺和深厚的战略思想...",
                image: "",
                condition: (progress) => progress.completedLevels.includes(7)
            },
            {
                id: "story-5",
                title: "现代象棋大师",
                description: "介绍几位现代象棋大师的传奇人生和他们对中国象棋的贡献...",
                image: "",
                condition: (progress) => progress.completedLevels.includes(9)
            }
        ];
    }
    
    /**
     * 初始化成就系统
     */
    initializeAchievementSystem() {
        // 检查新成就
        this.checkNewAchievements();
        
        // 更新UI
        this.updateAchievementsUI();
        this.updateStoriesUI();
        this.updateProgressUI();
    }
    
    /**
     * 设置事件监听器
     */
    setupEventListeners() {
        // 监听分享成就按钮点击事件
        document.getElementById('share-achievement-1-btn').addEventListener('click', () => {
            this.shareAchievement('achievement-1');
        });
        
        // 监听等级卡片点击事件
        document.querySelectorAll('.level-card').forEach(card => {
            card.addEventListener('click', () => {
                const level = parseInt(card.querySelector('div:first-child').textContent);
                this.setCurrentLevel(level);
            });
        });
    }
    
    /**
     * 检查新成就
     */
    checkNewAchievements() {
        const newAchievements = [];
        
        // 检查每个成就是否满足解锁条件
        this.achievements.forEach(achievement => {
            // 如果成就尚未解锁，但满足解锁条件
            if (!this.userProgress.achievements.some(a => a.id === achievement.id) && 
                achievement.condition(this.userProgress)) {
                
                // 解锁成就
                const newAchievement = {
                    id: achievement.id,
                    name: achievement.name,
                    unlocked: true,
                    date: new Date().toISOString()
                };
                
                this.userProgress.achievements.push(newAchievement);
                newAchievements.push(newAchievement);
            }
        });
        
        // 检查新故事
        const newStories = [];
        
        this.stories.forEach(story => {
            // 如果故事尚未解锁，但满足解锁条件
            if (!this.userProgress.unlockedStories.includes(story.id) && 
                story.condition(this.userProgress)) {
                
                this.userProgress.unlockedStories.push(story.id);
                newStories.push(story);
            }
        });
        
        // 保存进度
        this.saveUserProgress();
        
        // 如果有新成就或新故事，显示通知
        if (newAchievements.length > 0 || newStories.length > 0) {
            this.showNewUnlocksNotification(newAchievements, newStories);
        }
        
        // 更新UI
        this.updateAchievementsUI();
        this.updateStoriesUI();
    }
    
    /**
     * 显示新解锁通知
     */
    showNewUnlocksNotification(newAchievements, newStories) {
        let message = "恭喜你解锁了新内容！\n";
        
        if (newAchievements.length > 0) {
            message += "新成就：\n";
            newAchievements.forEach(achievement => {
                message += `- ${achievement.name}\n`;
            });
        }
        
        if (newStories.length > 0) {
            message += "\n新故事：\n";
            newStories.forEach(story => {
                message += `- ${story.title}\n`;
            });
        }
        
        alert(message);
    }
    
    /**
     * 更新成就UI
     */
    updateAchievementsUI() {
        // 这里可以根据用户进度更新成就页面的UI
        // 由于我们没有实际的成就页面UI，这里只是模拟
    }
    
    /**
     * 更新故事UI
     */
    updateStoriesUI() {
        // 这里可以根据用户进度更新故事页面的UI
        // 由于我们没有实际的故事页面UI，这里只是模拟
    }
    
    /**
     * 更新进度UI
     */
    updateProgressUI() {
        // 更新进度条
        const progressBar = document.querySelector('.bg-primary.h-4');
        if (progressBar) {
            const progressPercentage = (this.userProgress.completedLevels.length / 10) * 100;
            progressBar.style.width = `${progressPercentage}%`;
        }
        
        // 更新进度文本
        const progressText = document.querySelector('.text-sm.text-gray-500');
        if (progressText) {
            const lastCompletedLevel = Math.max(...this.userProgress.completedLevels);
            const levelName = this.getLevelName(lastCompletedLevel);
            progressText.textContent = `已完成：等级${lastCompletedLevel} - ${levelName}`;
        }
        
        // 更新等级指示器
        const levelIndicator = document.querySelector('.bg-accent.text-primary.px-3.py-1.rounded-full.font-bold');
        if (levelIndicator) {
            levelIndicator.textContent = `${this.userProgress.currentLevel}/10 级`;
        }
        
        // 更新等级卡片样式
        document.querySelectorAll('.level-card').forEach(card => {
            const level = parseInt(card.querySelector('div:first-child').textContent);
            
            // 如果等级已完成，显示为已完成状态
            if (this.userProgress.completedLevels.includes(level)) {
                card.classList.remove('bg-gray-300', 'text-gray-700');
                card.classList.add('bg-green-500', 'text-white');
            }
            // 如果等级是当前等级，显示为当前状态
            else if (level === this.userProgress.currentLevel) {
                card.classList.remove('bg-gray-300', 'text-gray-700');
                card.classList.add('bg-primary', 'text-white');
            }
            // 否则显示为锁定状态
            else {
                card.classList.remove('bg-primary', 'bg-green-500', 'text-white');
                card.classList.add('bg-gray-300', 'text-gray-700');
            }
        });
    }
    
    /**
     * 获取等级名称
     */
    getLevelName(level) {
        const levelNames = [
            "",
            "棋盘与棋子",
            "车与炮",
            "马与象",
            "士与将",
            "兵与卒",
            "基本杀法",
            "开局策略",
            "中局战术",
            "残局技巧",
            "综合实战"
        ];
        
        return levelNames[level] || `等级${level}`;
    }
    
    /**
     * 设置当前等级
     */
    setCurrentLevel(level) {
        // 如果等级已完成或为当前等级+1，允许切换
        if (this.userProgress.completedLevels.includes(level) || 
            level === this.userProgress.currentLevel + 1) {
            
            this.userProgress.currentLevel = level;
            this.saveUserProgress();
            this.updateProgressUI();
            
            // 更新教程内容
            this.updateTutorialContent(level);
        } else {
            alert('请先完成前面的等级');
        }
    }
    
    /**
     * 更新教程内容
     */
    updateTutorialContent(level) {
        // 根据等级更新教程内容
        // 这里只是模拟，实际应用中应该根据等级加载不同的教程内容
        
        // 更新教程标题
        const tutorialTitle = document.querySelector('.lg\\:col-span-1 h4:first-child');
        if (tutorialTitle) {
            const levelName = this.getLevelName(level);
            tutorialTitle.textContent = levelName + '介绍';
        }
        
        // 更新教程内容
        const tutorialContent = document.querySelector('.lg\\:col-span-1 p:first-of-type');
        if (tutorialContent) {
            let content = '';
            
            switch (level) {
                case 1:
                    content = '中国象棋棋盘由9条垂直线和10条水平线相交而成，共有90个交叉点。棋盘中间有一条未画直线的空白地带，称为"楚河汉界"，象征着历史上的楚汉相争。';
                    break;
                case 2:
                    content = '车和炮是中国象棋中攻击力较强的棋子。车走直线，可横可竖，不限步数；炮走直线，但吃子时需要一个棋子作为炮架。';
                    break;
                case 3:
                    content = '马和象是中国象棋中的跳跃型棋子。马走日字，但马腿被绊时不能移动；象走田字，不能过河，且象眼被塞时不能移动。';
                    break;
                case 4:
                    content = '士和将是中国象棋中的防御型棋子。士走斜线，只能在九宫格内移动；将走直线，只能在九宫格内移动一格，且不能与对方的将直接对面。';
                    break;
                case 5:
                    content = '兵和卒是中国象棋中的数量最多的棋子。未过河时，只能向前走一格；过河后，可以向前、向左或向右走一格，但不能后退。';
                    break;
                default:
                    content = '这是第' + level + '级的教程内容。';
            }
            
            tutorialContent.textContent = content;
        }
        
        // 更新小测验
        const quizTitle = document.querySelector('.lg\\:col-span-1 h4:nth-of-type(2)');
        const quizContent = document.querySelector('.lg\\:col-span-1 p:nth-of-type(2)');
        const quizOptions = document.querySelectorAll('.lg\\:col-span-1 .space-y-2');
        
        if (quizTitle && quizContent && quizOptions.length > 0) {
            let quizQuestion = '';
            let quizAnswers = [];
            let correctAnswer = 0;
            
            switch (level) {
                case 1:
                    quizQuestion = '中国象棋棋盘上有多少个交叉点？';
                    quizAnswers = ['A. 80个', 'B. 90个', 'C. 100个'];
                    correctAnswer = 1; // B
                    break;
                case 2:
                    quizQuestion = '下列关于车的走法，说法正确的是：';
                    quizAnswers = ['A. 只能走横线', 'B. 只能走竖线', 'C. 可横可竖，不限步数'];
                    correctAnswer = 2; // C
                    break;
                case 3:
                    quizQuestion = '马走日字，但在什么情况下不能移动？';
                    quizAnswers = ['A. 日字中间有棋子', 'B. 目标位置有自己的棋子', 'C. 马腿被绊'];
                    correctAnswer = 2; // C
                    break;
                case 4:
                    quizQuestion = '士和将的活动范围是：';
                    quizAnswers = ['A. 整个棋盘', 'B. 九宫格内', 'C. 己方半场'];
                    correctAnswer = 1; // B
                    break;
                case 5:
                    quizQuestion = '兵过河后可以：';
                    quizAnswers = ['A. 向前、向左或向右走一格', 'B. 向后走一格', 'C. 走任意步数'];
                    correctAnswer = 0; // A
                    break;
                default:
                    quizQuestion = '这是第' + level + '级的测验题。';
                    quizAnswers = ['A. 答案A', 'B. 答案B', 'C. 答案C'];
                    correctAnswer = 0;
            }
            
            quizContent.textContent = quizQuestion;
            
            quizOptions.forEach((option, index) => {
                const radio = option.querySelector('input');
                const label = option.querySelector('label');
                
                if (radio && label) {
                    radio.id = `quiz-answer-${index + 1}`;
                    radio.name = 'quiz-answer';
                    label.htmlFor = `quiz-answer-${index + 1}`;
                    label.textContent = quizAnswers[index];
                }
            });
            
            // 更新检查答案按钮的点击事件
            document.getElementById('check-answer-btn').onclick = () => {
                const selectedAnswer = document.querySelector('input[name="quiz-answer"]:checked');
                
                if (!selectedAnswer) {
                    alert('请选择一个答案');
                    return;
                }
                
                const selectedIndex = parseInt(selectedAnswer.id.split('-').pop()) - 1;
                
                if (selectedIndex === correctAnswer) {
                    alert('回答正确！');
                    
                    // 如果是当前等级且未完成，标记为已完成
                    if (level === this.userProgress.currentLevel && 
                        !this.userProgress.completedLevels.includes(level)) {
                        
                        this.userProgress.completedLevels.push(level);
                        this.userProgress.currentLevel = level + 1;
                        this.saveUserProgress();
                        
                        // 检查新成就
                        this.checkNewAchievements();
                        
                        // 更新UI
                        this.updateProgressUI();
                        
                        alert(`恭喜你完成了第${level}级教程！`);
                    }
                } else {
                    alert('回答错误，请再试一次。');
                }
            };
        }
    }
    
    /**
     * 分享成就
     */
    shareAchievement(achievementId) {
        const achievement = this.achievements.find(a => a.id === achievementId);
        
        if (!achievement) {
            alert('成就不存在');
            return;
        }
        
        // 检查成就是否已解锁
        if (!this.userProgress.achievements.some(a => a.id === achievementId)) {
            alert('该成就尚未解锁');
            return;
        }
        
        // 创建分享文本
        const shareText = `我在"中国象棋对战交互式教程"中解锁了"${achievement.name}"成就！快来挑战我吧！`;
        
        // 尝试使用Web Share API
        if (navigator.share) {
            navigator.share({
                title: '中国象棋对战交互式教程',
                text: shareText,
                url: window.location.href
            }).catch(err => {
                console.error('分享失败:', err);
                this.fallbackShare(shareText);
            });
        } else {
            this.fallbackShare(shareText);
        }
    }
    
    /**
     * 降级分享方案
     */
    fallbackShare(text) {
        // 创建一个临时的文本区域
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        
        // 选择文本并复制
        textarea.select();
        document.execCommand('copy');
        
        // 移除临时文本区域
        document.body.removeChild(textarea);
        
        alert('分享文本已复制到剪贴板，请手动粘贴分享。');
    }
    
    /**
     * 生成证书
     */
    generateCertificate() {
        // 检查是否完成了至少一个等级
        if (this.userProgress.completedLevels.length === 0) {
            alert('请先完成至少一个等级的教程');
            return;
        }
        
        // 获取最高完成等级
        const highestLevel = Math.max(...this.userProgress.completedLevels);
        const levelName = this.getLevelName(highestLevel);
        
        // 创建证书标题
        const certificateTitle = `中国象棋${levelName}证书`;
        
        // 创建证书内容
        const certificateContent = `${this.userProgress.name} 已成功完成中国象棋对战交互式教程的 ${levelName} 课程，特发此证。`;
        
        // 显示证书
        alert(`${certificateTitle}\n\n${certificateContent}`);
        
        // 这里可以添加更复杂的证书生成逻辑，例如使用Canvas绘制证书
    }
    
    /**
     * 生成唯一ID
     */
    generateUniqueId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    }
}

// 页面加载完成后初始化成就系统
document.addEventListener('DOMContentLoaded', function() {
    window.achievementSystem = new AchievementSystem();
});
