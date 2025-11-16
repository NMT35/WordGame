/**
 * WORD GAME: ULTIMATE EDITION (With Word Detail System)
 * script.js - Core Logic
 */

"use strict";

// ======================================================
// 1. CONFIGURATION & CONSTANTS
// ======================================================
const CONFIG = {
    scores: {
        correct: 10,
        wrong: -2,
        hintCost: 20,
        setBonus: 50
    },
    sets: {
        size: 20 // จำนวนคำต่อ 1 ชุด
    },
    animation: {
        feedbackDuration: 2000,
        nextLevelDelay: 1200,
        gameOverDelay: 3000 // หน่วงเวลา 3 วินาทีก่อนเปลี่ยนหน้าเมื่อแพ้
    },
    storageKey: 'wordGame_save_v2',
    marathon: {
        initialHearts: 5 // จำนวนหัวใจเริ่มต้นในโหมดมาราธอน
    }
};

// ======================================================
// 2. SOUND MANAGER
// ======================================================
const Sound = {
    files: {
        bgm: new Audio('bgm.mp3'),
        type: new Audio('type.mp3'),
        correct: new Audio('correct.mp3'),
        wrong: new Audio('wrong.mp3')
    },
    isOn: false,

    init() {
        this.files.bgm.loop = true;
        this.files.bgm.volume = 0.3;
        ['type', 'correct', 'wrong'].forEach(k => {
            this.files[k].volume = 0.6;
            this.files[k].preload = 'auto';
        });
    },

    toggle() {
        this.isOn = !this.isOn;
        const btn = document.getElementById('soundBtn');
        
        if (this.isOn) {
            btn.innerHTML = '<i data-lucide="volume-2"></i>';
            btn.style.color = '#10b981';
            btn.style.borderColor = '#10b981';
            this.files.bgm.play().catch(e => console.warn("Auto-play blocked"));
        } else {
            btn.innerHTML = '<i data-lucide="volume-x"></i>';
            btn.style.color = '#94a3b8';
            btn.style.borderColor = 'rgba(255,255,255,0.1)';
            this.files.bgm.pause();
        }
        if(window.lucide) lucide.createIcons();
    },

    play(name) {
        if (this.isOn && this.files[name]) {
            this.files[name].currentTime = 0;
            this.files[name].play().catch(() => {});
        }
    }
};

// ======================================================
// 3. SAVE MANAGER
// ======================================================
const SaveManager = {
    data: { coins: 100 },
    load() {
        const saved = localStorage.getItem(CONFIG.storageKey);
        if (saved) {
            try { this.data = { ...this.data, ...JSON.parse(saved) }; } 
            catch (e) { console.error("Save file corrupted"); }
        }
        return this.data;
    },
    save() {
        localStorage.setItem(CONFIG.storageKey, JSON.stringify(this.data));
    }
};

// ======================================================
// 4. UI CONTROLLER
// ======================================================
const UI = {
    // Cache Elements
    elements: {
        screens: {
            menu: document.getElementById('menuScreen'),
            game: document.getElementById('gameScreen'),
            result: document.getElementById('resultScreen'),
            loading: document.getElementById('loadingScreen')
        },
        game: {
            thai: document.getElementById('thaiDisplay'),
            hint: document.getElementById('hintDisplay'),
            slots: document.getElementById('slotsArea'),
            input: document.getElementById('inputBox'),
            feedback: document.getElementById('feedbackDisplay'),
            levelBadge: document.getElementById('levelValue'),
            scoreBadge: document.getElementById('scoreValue'),
            levelLabel: document.getElementById('levelLabel'),
            
            btnSubmit: document.getElementById('btnSubmit'),
            btnGiveUp: document.getElementById('btnGiveUp'),
            btnNext: document.getElementById('btnNext')
        },
        result: {
            reason: document.getElementById('endReason'),
            score: document.getElementById('finalScore'),
            coins: document.getElementById('finalCoins')
        },
        setGrid: document.getElementById('setGridContainer'),
        heartsContainer: document.getElementById('heartsContainer')
    },

    init() {
        SaveManager.load();
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.elements.screens.loading.classList.add('hidden');
            }, 600);
        });
    },

    switchScreen(name) {
        // เพิ่มเอฟเฟกต์การเปลี่ยนหน้าช้าๆ
        const currentScreen = document.querySelector('.screen.active');
        if (currentScreen) {
            currentScreen.classList.add('fade-out');
            setTimeout(() => {
                Object.values(this.elements.screens).forEach(s => {
                    s.classList.remove('active', 'fade-out', 'fade-in');
                });
                this.elements.screens[name].classList.add('active', 'fade-in');
            }, 500);
        } else {
            Object.values(this.elements.screens).forEach(s => s.classList.remove('active'));
            this.elements.screens[name].classList.add('active');
        }
        
        // ปิด Modal ทุกตัวเมื่อเปลี่ยนหน้า
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    },

    modal: {
        open(id) {
            const modal = document.getElementById(id);
            if (modal) {
                modal.classList.add('active');
                // ถ้าเปิดหน้าเลือก Set ให้สร้างปุ่มทันที
                if (id === 'setModal') UI.renderSetButtons();
            }
        },
        close(id) {
            const modal = document.getElementById(id);
            if (modal) modal.classList.remove('active');
        }
    },

    renderSetButtons() {
        const container = this.elements.setGrid;
        container.innerHTML = '';
        
        // ตรวจสอบว่ามีข้อมูลหรือไม่
        if (typeof vocabDatabase === 'undefined' || !vocabDatabase.length) {
            container.innerHTML = '<p style="color:#ef4444;">ไม่พบข้อมูลคำศัพท์</p>';
            return;
        }

        const totalSets = Math.ceil(vocabDatabase.length / CONFIG.sets.size);

        for (let i = 0; i < totalSets; i++) {
            const start = i * CONFIG.sets.size + 1;
            const end = Math.min((i + 1) * CONFIG.sets.size, vocabDatabase.length);
            
            const btn = document.createElement('button');
            btn.className = 'btn-set';
            btn.innerHTML = `<span>Set ${i + 1}</span><span>(${start}-${end})</span>`;
            
            // เมื่อกดปุ่ม Set
            btn.onclick = () => {
                UI.modal.close('setModal');
                // ส่งค่า start (index) และ end (limit) ไปให้ Game Engine
                Game.start('set', 0, { start: start - 1, end: end });
            };
            container.appendChild(btn);
        }
    },

    renderSlots(count) {
        this.elements.game.slots.innerHTML = '';
        for (let i = 0; i < count; i++) {
            const div = document.createElement('div');
            div.className = 'slot';
            div.innerText = '?';
            this.elements.game.slots.appendChild(div);
        }
    },

    updateSlot(word, status) {
        const emptySlot = document.querySelector('.slot:not(.found):not(.missed)');
        if (emptySlot) {
            emptySlot.innerText = word;
            emptySlot.classList.add(status);
            emptySlot.dataset.word = word; // เก็บคำศัพท์ใน data attribute
            
            // เพิ่ม event listener สำหรับคลิกดูรายละเอียด
            if (status === 'found' || status === 'missed') {
                emptySlot.style.cursor = 'pointer';
                emptySlot.addEventListener('click', () => {
                    this.showWordDetail(word);
                });
            }
        }
    },

    // ฟังก์ชันใหม่: แสดงเฉลยทั้งหมด
    revealAllAnswers() {
        const currentSet = vocabDatabase[Game.state.index];
        const missing = currentSet.answers.filter(a => !Game.state.found.includes(a.toLowerCase()));
        missing.forEach(word => this.updateSlot(word, 'missed'));
    },

    showFeedback(msg, type) {
        const el = this.elements.game.feedback;
        el.className = 'feedback-area'; 
        if (type === 'success') el.classList.add('feedback-success');
        else if (type === 'error') el.classList.add('feedback-error');
        else el.classList.add('feedback-dup');

        el.textContent = msg;
        el.style.opacity = '1';
        setTimeout(() => { el.style.opacity = '0'; }, CONFIG.animation.feedbackDuration);
    },

    resetInput() {
        const input = this.elements.game.input;
        input.value = '';
        input.disabled = false;
        input.focus();
        input.classList.remove('error');
    },

    // ฟังก์ชันใหม่: แสดงหัวใจ
    renderHearts(hearts, maxHearts) {
        const container = this.elements.heartsContainer;
        container.innerHTML = '';
        
        // แสดงหัวใจเฉพาะในโหมดมาราธอน
        if (Game.state.mode !== 'marathon') {
            container.style.display = 'none';
            return;
        }
        
        container.style.display = 'flex';
        
        for (let i = 0; i < maxHearts; i++) {
            const heart = document.createElement('i');
            heart.setAttribute('data-lucide', 'heart');
            heart.className = i < hearts ? 'heart' : 'heart lost';
            container.appendChild(heart);
        }
        
        // อัพเดทไอคอน
        if (window.lucide) lucide.createIcons();
    },

    // ฟังก์ชันใหม่: แสดงรายละเอียดคำศัพท์
    showWordDetail(word) {
        const currentSet = vocabDatabase[Game.state.index];
        
        // ใช้ details จาก currentSet โดยตรง
        if (currentSet.details && currentSet.details[word]) {
            document.getElementById('detailEnglish').textContent = word;
            document.getElementById('detailMeaning').textContent = currentSet.details[word];
            
            this.modal.open('wordDetailModal');
        } else {
            console.warn("ไม่พบรายละเอียดสำหรับคำศัพท์:", word);
        }
    }
};

// ======================================================
// 5. GAME ENGINE
// ======================================================
const Game = {
    state: {
        mode: null,
        index: 0,
        score: 0,
        found: [],
        active: false,
        timer: null,
        timeLeft: 0,
        setRange: null,
        marathonStreak: 0,
        hearts: 0, // จำนวนหัวใจ
        maxHearts: 0, // จำนวนหัวใจสูงสุด
        gameOverPending: false // ฟลักสำหรับตรวจสอบว่ากำลังรอแสดงผลเฉลยก่อนจบเกมหรือไม่
    },

    init() {
        Sound.init();
        UI.init();
        
        if (typeof vocabDatabase === 'undefined') {
            alert("⚠️ ไม่พบไฟล์ data.js");
            return;
        }

        if (window.particlesJS) {
            particlesJS("particles-js", {
                "particles": { 
                    "number": { "value": 40 }, 
                    "size": { "value": 3 }, 
                    "move": { "speed": 1 }, 
                    "opacity": { "value": 0.3 } 
                }
            });
        }

        UI.elements.game.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.check();
        });
        UI.elements.game.input.addEventListener('input', () => {
            if (UI.elements.game.input.value.length > 0) Sound.play('type');
        });
    },

    start(mode, timeParam = 0, setRange = null) {
        this.stopTimer();
        
        this.state.mode = mode;
        this.state.score = 0;
        this.state.found = [];
        this.state.active = true;
        this.state.setRange = setRange;
        this.state.marathonStreak = 0;
        this.state.gameOverPending = false;

        // กำหนดหัวใจสำหรับโหมดมาราธอน
        if (mode === 'marathon') {
            this.state.hearts = CONFIG.marathon.initialHearts;
            this.state.maxHearts = CONFIG.marathon.initialHearts;
        } else {
            this.state.hearts = 0;
            this.state.maxHearts = 0;
        }

        UI.modal.close('timeModal');
        UI.modal.close('setModal');

        if (mode === 'practice') {
            this.state.index = 0;
            this.loadLevel(0);
        } else if (mode === 'set') {
            this.state.index = setRange.start;
            this.loadLevel(this.state.index);
        } else {
            this.state.index = Math.floor(Math.random() * vocabDatabase.length);
            if (mode === 'timer') {
                this.state.timeLeft = timeParam * 60;
                this.startTimer();
            }
            this.loadLevel(this.state.index);
        }

        UI.switchScreen('game');
    },

    loadLevel(idx) {
        if (!vocabDatabase[idx]) idx = 0;
        const data = vocabDatabase[idx];
        
        this.state.index = idx;
        this.state.found = [];
        this.state.active = true;
        this.state.gameOverPending = false;

        UI.elements.game.thai.textContent = data.thai;
        UI.elements.game.hint.textContent = `มี ${data.answers.length} คำ`;
        UI.renderSlots(data.answers.length);
        UI.resetInput();

        UI.elements.game.btnNext.classList.add('hidden');
        UI.elements.game.btnSubmit.classList.remove('hidden');
        UI.elements.game.btnGiveUp.classList.remove('hidden');
        
        this.updateStats();
    },

    check() {
        if (!this.state.active || this.state.gameOverPending) return;
        const val = UI.elements.game.input.value.trim().toLowerCase();
        if (!val) return;

        const currentSet = vocabDatabase[Game.state.index];

        if (this.state.found.includes(val)) {
            UI.showFeedback(`⚠️ ตอบไปแล้ว`, 'dup');
            UI.elements.game.input.value = '';
            return;
        }

        const match = currentSet.answers.find(ans => this.checkTypo(val, ans.toLowerCase()));

        if (match) {
            if (this.state.found.includes(match.toLowerCase())) {
                UI.showFeedback(`⚠️ ตอบไปแล้ว (${match})`, 'dup');
                UI.elements.game.input.value = '';
                return;
            }

            Sound.play('correct');
            this.state.found.push(match.toLowerCase());
            this.state.score += CONFIG.scores.correct;
            
            UI.updateSlot(match, 'found');
            UI.showFeedback('✅ ถูกต้อง!', 'success');
            UI.elements.game.input.value = '';
            this.updateStats();

            // ตรวจสอบว่าตอบครบทุกคำแล้วหรือไม่
            if (this.state.found.length === currentSet.answers.length) {
                this.levelComplete();
            }
        } else {
            Sound.play('wrong');
            UI.elements.game.input.classList.add('error');
            setTimeout(() => UI.elements.game.input.classList.remove('error'), 400);

            if (this.state.mode === 'marathon') {
                // ในโหมดมาราธอน ให้ลดหัวใจแทนการจบเกมทันที
                this.state.hearts--;
                UI.renderHearts(this.state.hearts, this.state.maxHearts);
                
                if (this.state.hearts <= 0) {
                    // แสดงเฉลยก่อนแล้วค่อยจบเกม
                    this.prepareGameOver("หัวใจหมด!");
                } else {
                    this.state.score = Math.max(0, this.state.score + CONFIG.scores.wrong);
                    UI.showFeedback(`❌ ผิด! เหลือหัวใจ ${this.state.hearts} ดวง`, 'error');
                    this.updateStats();
                }
            } else {
                this.state.score = Math.max(0, this.state.score + CONFIG.scores.wrong);
                UI.showFeedback('❌ ผิดครับ', 'error');
                this.updateStats();
            }
        }
    },

    levelComplete() {
        this.state.active = false;
        UI.elements.game.input.disabled = true;
        UI.elements.game.btnSubmit.classList.add('hidden');
        UI.elements.game.btnGiveUp.classList.add('hidden');
        
        UI.showFeedback('🎉 สุดยอด! ครบแล้ว', 'success');

        // สำหรับโหมด Timer และ Marathon ให้ไปต่ออัตโนมัติ
        if (this.state.mode === 'timer' || this.state.mode === 'marathon') {
            if (this.state.mode === 'marathon') this.state.marathonStreak++;
            setTimeout(() => {
                if (document.getElementById('gameScreen').classList.contains('active')) {
                    this.next();
                }
            }, CONFIG.animation.nextLevelDelay);
        } else {
            // สำหรับโหมด Practice และ Set ให้แสดงปุ่ม Next
            UI.elements.game.btnNext.classList.remove('hidden');
        }
    },

    giveUp() {
        if (!this.state.active || this.state.gameOverPending) return;
        
        if (this.state.mode === 'marathon') {
            Sound.play('wrong');
            // แสดงเฉลยก่อนแล้วค่อยจบเกม
            this.prepareGameOver("ยอมแพ้!");
        } else if (this.state.mode === 'timer') {
            setTimeout(() => this.next(), 1500);
        } else {
            this.state.active = false;
            UI.elements.game.input.disabled = true;
            UI.elements.game.btnSubmit.classList.add('hidden');
            UI.elements.game.btnGiveUp.classList.add('hidden');

            const currentSet = vocabDatabase[this.state.index];
            const missing = currentSet.answers.filter(a => !this.state.found.includes(a.toLowerCase()));
            
            missing.forEach(word => UI.updateSlot(word, 'missed'));

            UI.elements.game.btnNext.classList.remove('hidden');
            UI.showFeedback('เฉลยคำที่เหลือ', 'error');
        }
    },

    // ฟังก์ชันใหม่: เตรียมแสดงเฉลยก่อนจบเกม
    prepareGameOver(reason) {
        this.state.active = false;
        this.state.gameOverPending = true;
        
        UI.elements.game.input.disabled = true;
        UI.elements.game.btnSubmit.classList.add('hidden');
        UI.elements.game.btnGiveUp.classList.add('hidden');

        // แสดงเฉลยทั้งหมด
        UI.revealAllAnswers();
        
        // แสดงข้อความแจ้งเตือน
        UI.showFeedback(`💀 ${reason} กำลังแสดงเฉลย...`, 'error');
        
        // หน่วงเวลาก่อนเปลี่ยนหน้า
        setTimeout(() => {
            this.gameOver(reason);
        }, CONFIG.animation.gameOverDelay);
    },

    useHint() {
        if (!this.state.active || this.state.gameOverPending) return;
        const cost = CONFIG.scores.hintCost;
        if (SaveManager.data.coins < cost) {
            UI.showFeedback(`เหรียญไม่พอ (${cost})`, 'error');
            return;
        }

        const currentSet = vocabDatabase[this.state.index];
        const missing = currentSet.answers.filter(a => !this.state.found.includes(a.toLowerCase()));
        
        if (missing.length > 0) {
            SaveManager.data.coins -= cost;
            SaveManager.save();
            
            const word = missing[Math.floor(Math.random() * missing.length)];
            UI.elements.game.input.value = word;
            UI.elements.game.input.focus();
            UI.showFeedback("💡 ใบ้ให้แล้ว!", "success");
        }
    },

    next() {
        if (this.state.mode === 'practice') {
            if (this.state.index + 1 >= vocabDatabase.length) {
                this.gameOver("ยินดีด้วย! ครบทุกด่านแล้ว!");
            } else {
                this.loadLevel(this.state.index + 1);
            }
        } else if (this.state.mode === 'set') {
            // ตรวจสอบว่าจบ Set หรือยัง
            if (this.state.index + 1 >= this.state.setRange.end) {
                this.state.score += CONFIG.scores.setBonus;
                this.gameOver("ยินดีด้วย! จบชุดคำศัพท์แล้ว");
            } else {
                this.loadLevel(this.state.index + 1);
            }
        } else {
            // Random mode (marathon, timer)
            let nextIdx;
            let attempts = 0;
            do {
                nextIdx = Math.floor(Math.random() * vocabDatabase.length);
                attempts++;
            } while (nextIdx === this.state.index && attempts < 10);
            this.loadLevel(nextIdx);
        }
    },

    startTimer() {
        this.updateStats();
        if (this.state.timer) clearInterval(this.state.timer);
        this.state.timer = setInterval(() => {
            this.state.timeLeft--;
            this.updateStats();
            if (this.state.timeLeft <= 0) this.prepareGameOver("หมดเวลา!");
        }, 1000);
    },

    stopTimer() {
        if (this.state.timer) clearInterval(this.state.timer);
        this.state.timer = null;
    },

    updateStats() {
        UI.elements.game.scoreBadge.innerText = this.state.score;
        
        const lbl = UI.elements.game.levelBadge;
        const txt = UI.elements.game.levelLabel;

        if (this.state.mode === 'practice') {
            txt.innerText = 'LEVEL';
            lbl.innerText = `${this.state.index + 1}`;
        } else if (this.state.mode === 'set') {
            txt.innerText = 'SET';
            const current = this.state.index - this.state.setRange.start + 1;
            const total = this.state.setRange.end - this.state.setRange.start;
            lbl.innerText = `${current}/${total}`;
        } else if (this.state.mode === 'timer') {
            txt.innerText = 'TIME';
            const m = Math.floor(this.state.timeLeft / 60);
            const s = this.state.timeLeft % 60;
            lbl.innerText = `${m}:${s < 10 ? '0'+s : s}`;
            lbl.style.color = this.state.timeLeft <= 10 ? '#ef4444' : '#f59e0b';
        } else {
            txt.innerText = 'STREAK';
            lbl.innerText = `${this.state.marathonStreak}`;
        }
        
        // อัพเดทหัวใจ
        UI.renderHearts(this.state.hearts, this.state.maxHearts);
    },

    gameOver(reason) {
        this.stopTimer();
        this.state.active = false;
        this.state.gameOverPending = false;
        
        const earned = Math.floor(this.state.score / 10);
        SaveManager.data.coins += earned;
        SaveManager.save();

        UI.elements.result.reason.innerText = reason;
        UI.elements.result.score.innerText = this.state.score;
        UI.elements.result.coins.innerHTML = `<i data-lucide="coins"></i> ${earned}`;
        
        if(window.lucide) lucide.createIcons();
        UI.switchScreen('result');
    },

    home() {
        this.stopTimer();
        this.state.active = false;
        this.state.gameOverPending = false;
        UI.switchScreen('menu');
    },

    checkTypo(a, b) {
        if (a === b) return true;
        if (Math.abs(a.length - b.length) > 2) return false;
        if (a.length < 4 || b.length < 4) return a === b;
        const matrix = [];
        for (let i = 0; i <= b.length; i++) matrix[i] = [i];
        for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
        for (let i = 1; i <= b.length; i++) {
            for (let j = 1; j <= a.length; j++) {
                if (b.charAt(i - 1) === a.charAt(j - 1)) matrix[i][j] = matrix[i - 1][j - 1];
                else matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1));
            }
        }
        return matrix[b.length][a.length] <= 2;
    }
};

// Global Hooks for HTML
window.UI = UI;
window.Game = Game;
window.Sound = Sound;
window.showTimeModal = () => UI.modal.open('timeModal');
window.closeTimeModal = () => UI.modal.close('timeModal');
window.startGame = (m, t) => Game.start(m, t);
window.checkAnswer = () => Game.check();
window.giveUp = () => Game.giveUp();
window.nextLevel = () => Game.next();
window.goHome = () => Game.home();
window.toggleSound = () => Sound.toggle();
window.showWordDetail = (word) => UI.showWordDetail(word);

// Start
Game.init();