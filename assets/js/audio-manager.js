 * 音频管理器
 * 负责加载和播放游戏中的所有音频
 */

class AudioManager {
    constructor() {
        this.audioContext = null;
        this.audioElements = new Map();
        this.audioSources = new Map();
        this.gainNodes = new Map();
        this.isInitialized = false;
        this.isMuted = false;
        this.volume = 1.0;
        
        // 初始化音频上下文
        this.initializeAudioContext();
        
        // 绑定事件监听器
        this.setupEventListeners();
    }
    
    /**
     * 初始化音频上下文
     */
    initializeAudioContext() {
        // 创建音频上下文
        try {
            window.AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
            this.isInitialized = true;
        } catch (e) {
            console.error('Web Audio API is not supported in this browser', e);
            this.isInitialized = false;
        }
    }
    
    /**
     * 设置事件监听器
     */
    setupEventListeners() {
        // 监听听讲解按钮点击事件
        document.getElementById('listen-explanation-btn').addEventListener('click', () => {
            this.playExplanation();
        });
        
        // 监听页面切换事件，暂停所有音频
        document.querySelectorAll('nav a, #mobile-menu a, #start-learning-btn').forEach(link => {
            link.addEventListener('click', () => {
                this.pauseAllAudio();
            });
        });
    }
    
    /**
     * 加载音频文件
     */
    loadAudio(id, url) {
        return new Promise((resolve, reject) => {
            // 如果浏览器不支持Web Audio API，直接使用HTML5 Audio
            if (!this.isInitialized) {
                const audio = new Audio(url);
                audio.addEventListener('loadeddata', () => {
                    this.audioElements.set(id, audio);
                    resolve(true);
                });
                audio.addEventListener('error', (e) => {
                    console.error(`Failed to load audio ${id}:`, e);
                    reject(e);
                });
                return;
            }
            
            // 使用Web Audio API加载音频
            fetch(url)
                .then(response => response.arrayBuffer())
                .then(arrayBuffer => this.audioContext.decodeAudioData(arrayBuffer))
                .then(audioBuffer => {
                    this.audioSources.set(id, audioBuffer);
                    resolve(true);
                })
                .catch(error => {
                    console.error(`Failed to load audio ${id}:`, error);
                    reject(error);
                });
        });
    }
    
    /**
     * 播放音频
     */
    playAudio(id) {
        // 如果未初始化，尝试初始化
        if (!this.isInitialized) {
            this.initializeAudioContext();
            if (!this.isInitialized) {
                // 如果仍未初始化，尝试使用HTML5 Audio
                const audio = this.audioElements.get(id);
                if (audio) {
                    audio.play().catch(e => console.error(`Failed to play audio ${id}:`, e));
                }
                return;
            }
        }
        
        // 暂停当前正在播放的音频
        this.pauseAllAudio();
        
        // 使用Web Audio API播放音频
        const audioBuffer = this.audioSources.get(id);
        if (!audioBuffer) {
            console.error(`Audio ${id} not loaded`);
            return;
        }
        
        const source = this.audioContext.createBufferSource();
        source.buffer = audioBuffer;
        
        // 创建增益节点控制音量
        const gainNode = this.audioContext.createGain();
        gainNode.gain.value = this.isMuted ? 0 : this.volume;
        
        // 连接节点
        source.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        // 存储增益节点，以便后续控制
        this.gainNodes.set(id, gainNode);
        
        // 播放音频
        source.start();
        
        // 音频结束后清理
        source.onended = () => {
            this.gainNodes.delete(id);
        };
    }
    
    /**
     * 暂停所有音频
     */
    pauseAllAudio() {
        // 暂停HTML5 Audio
        this.audioElements.forEach(audio => {
            audio.pause();
        });
        
        // 停止Web Audio
        this.gainNodes.forEach(gainNode => {
            gainNode.disconnect();
        });
        this.gainNodes.clear();
    }
    
    /**
     * 播放讲解音频
     */
    playExplanation() {
        // 根据当前选中的等级，播放相应的讲解音频
        const selectedLevel = document.querySelector('.level-card.bg-primary');
        if (!selectedLevel) {
            alert('请先选择一个难度等级');
            return;
        }
        
        const level = selectedLevel.querySelector('div:first-child').textContent;
        
        // 显示正在播放的提示
        alert('正在播放讲解音频...');
        
        // 这里应该根据等级加载并播放相应的音频
        // 由于我们没有实际的音频文件，这里只是模拟
        
        setTimeout(() => {
            alert('讲解播放完毕');
        }, 3000);
    }
    
    /**
     * 切换静音状态
     */
    toggleMute() {
        this.isMuted = !this.isMuted;
        
        // 更新所有正在播放的音频的音量
        this.gainNodes.forEach(gainNode => {
            gainNode.gain.value = this.isMuted ? 0 : this.volume;
        });
        
        return this.isMuted;
    }
    
    /**
     * 设置音量
     */
    setVolume(volume) {
        this.volume = volume;
        
        // 更新所有正在播放的音频的音量
        this.gainNodes.forEach(gainNode => {
            gainNode.gain.value = this.isMuted ? 0 : this.volume;
        });
    }
}

// 页面加载完成后初始化音频管理器
document.addEventListener('DOMContentLoaded', function() {
    window.audioManager = new AudioManager();
});
