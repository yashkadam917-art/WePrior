document.addEventListener('DOMContentLoaded', () => {
    
    // ---------------------------------------------------------------- //
    // 1. Interactive Mood Center (Emoji-Driven)
    // ---------------------------------------------------------------- //
    const moodEmojis = [
        { emoji: '🧠', name: 'Focused', colorClass: 'bg-blue-50/50', active: true },
        { emoji: '🚀', name: 'Productive', colorClass: 'bg-emerald-50/50' },
        { emoji: '⚡', name: 'Energetic', colorClass: 'bg-amber-50/50' },
        { emoji: '😴', name: 'Tired', colorClass: 'bg-slate-100/50' },
        { emoji: '😟', name: 'Stressed', colorClass: 'bg-red-50/50' },
        { emoji: '😌', name: 'Calm', colorClass: 'bg-teal-50/50' },
        { emoji: '💡', name: 'Creative', colorClass: 'bg-purple-50/50' },
        { emoji: '🎯', name: 'Determined', colorClass: 'bg-rose-50/50' },
        { emoji: '🔥', name: 'Burnout', colorClass: 'bg-orange-50/50' },
        { emoji: '🥱', name: 'Sleepy', colorClass: 'bg-zinc-100/50' },
        { emoji: '🤒', name: 'Sick', colorClass: 'bg-green-50/50' },
        { emoji: '🤔', name: 'Curious', colorClass: 'bg-cyan-50/50' },
        { emoji: '😎', name: 'Confident', colorClass: 'bg-indigo-50/50' },
        { emoji: '🤯', name: 'Overwhelmed', colorClass: 'bg-fuchsia-50/50' },
        { emoji: '🥳', name: 'Accomplished', colorClass: 'bg-yellow-50/50' },
        { emoji: '☔', name: 'Gloomy', colorClass: 'bg-sky-50/50' },
        { emoji: '🏃', name: 'Rushed', colorClass: 'bg-red-100/50' },
        { emoji: '😐', name: 'Indifferent', colorClass: 'bg-gray-100/50' },
        { emoji: '😊', name: 'Happy', colorClass: 'bg-yellow-100/50' },
        { emoji: '💪', name: 'Motivated', colorClass: 'bg-orange-100/50' }
    ];

    const moodScroller = document.getElementById('mood-scroller');
    const mainThemeBg = document.getElementById('main-theme-bg');
    let currentMood = 'Focused';
    let currentMoodEmoji = '🧠';

    moodEmojis.forEach((mood) => {
        const btn = document.createElement('button');
        btn.className = `flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white/60 hover:bg-white shadow-sm transition-all whitespace-nowrap text-sm font-semibold text-slate-600 ${mood.active ? 'ring-2 ring-brand-500 scale-105 shadow-md bg-white' : ''}`;
        btn.innerHTML = `<span class="text-xl">${mood.emoji}</span> <span>${mood.name}</span>`;
        
        btn.addEventListener('click', () => {
            // Reset others
            Array.from(moodScroller.children).forEach(b => {
                b.className = `flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white/60 hover:bg-white shadow-sm transition-all whitespace-nowrap text-sm font-semibold text-slate-600`;
            });
            // Activate this
            btn.className = `flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white shadow-md transition-all whitespace-nowrap text-sm font-semibold text-slate-800 ring-2 ring-brand-500 scale-105`;
            
            // Subtly shift background color
            mainThemeBg.className = `flex-1 h-full overflow-y-auto p-4 lg:p-6 flex flex-col gap-6 relative transition-colors duration-1000 ${mood.colorClass}`;
            
            currentMood = mood.name;
            currentMoodEmoji = mood.emoji;
            
            updateProductivityScore();
            logAiActivity(`Mood shifted to ${mood.name} ${mood.emoji}. Recalculating weights...`);
            fetchTasks(); // Refetch to simulate sorting based on mood
        });
        moodScroller.appendChild(btn);
    });

    // ---------------------------------------------------------------- //
    // 2. AI Activity Feed Terminal & Connective State
    // ---------------------------------------------------------------- //
    const aiFeed = document.getElementById('ai-feed');
    const activeLineGlow = document.getElementById('active-line-glow');
    
    function logAiActivity(message, isSuccess = false) {
        if(!aiFeed) return;
        const el = document.createElement('div');
        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
        el.className = isSuccess ? 'text-emerald-400 font-bold' : 'text-slate-300';
        el.innerHTML = `<span class="text-slate-500">[${time}]</span> <span class="text-brand-400">></span> ${message}`;
        aiFeed.appendChild(el);
        aiFeed.scrollTop = aiFeed.scrollHeight;
    }

    function triggerActiveThinking(durationMs) {
        if(!activeLineGlow) return;
        activeLineGlow.classList.remove('opacity-0');
        activeLineGlow.classList.add('opacity-100', 'animate-pulse');
        setTimeout(() => {
            activeLineGlow.classList.remove('opacity-100', 'animate-pulse');
            activeLineGlow.classList.add('opacity-0');
        }, durationMs);
    }

    // ---------------------------------------------------------------- //
    // 3. GitHub-style Focus Heatmap
    // ---------------------------------------------------------------- //
    const heatmapGrid = document.getElementById('heatmap-grid');
    function generateHeatmap() {
        if(!heatmapGrid) return;
        heatmapGrid.innerHTML = '';
        const weeks = window.innerWidth < 768 ? 15 : 24;
        const days = 7;
        for (let w = 0; w < weeks; w++) {
            const col = document.createElement('div');
            col.className = 'flex flex-col gap-1';
            for (let d = 0; d < days; d++) {
                const square = document.createElement('div');
                // Randomly generate activity. More dense towards the end.
                const intensity = Math.random();
                let colorClass = 'bg-slate-200/60'; // level 0 (glass-like)
                if (intensity > 0.9) colorClass = 'bg-brand-600 shadow-sm shadow-brand-500/50'; // glowing highly productive
                else if (intensity > 0.7) colorClass = 'bg-brand-400';
                else if (intensity > 0.4) colorClass = 'bg-brand-300';
                else if (intensity > 0.2) colorClass = 'bg-brand-100';
                
                square.className = `w-3 h-3 md:w-4 md:h-4 rounded-sm ${colorClass} transition-colors duration-300 hover:ring-2 ring-slate-400`;
                square.title = `Activity level: ${Math.floor(intensity * 10)}`;
                col.appendChild(square);
            }
            heatmapGrid.appendChild(col);
        }
    }
    generateHeatmap();
    window.addEventListener('resize', () => { generateHeatmap(); });

    // ---------------------------------------------------------------- //
    // 4. API & Unified Task Cards
    // ---------------------------------------------------------------- //
    const API_URL = 'http://localhost:8000';
    const taskList = document.getElementById('task-list');

    function getPriorityDetails(priority) {
        if (priority === 'High' || priority === 'CRITICAL') return { color: 'bg-red-100 text-red-700 border-red-200', text: 'HIGH PRIORITY' };
        if (priority === 'Medium') return { color: 'bg-amber-100 text-amber-700 border-amber-200', text: 'MEDIUM' };
        return { color: 'bg-emerald-100 text-emerald-700 border-emerald-200', text: 'LOW' };
    }

    function getTaskEmoji(title) {
        const t = title.toLowerCase();
        if (t.includes('code') || t.includes('api')) return '💻';
        if (t.includes('read') || t.includes('study') || t.includes('chapter')) return '📚';
        if (t.includes('email') || t.includes('pitch')) return '✉️';
        if (t.includes('call') || t.includes('meet')) return '📞';
        if (t.includes('fix') || t.includes('bug')) return '🐛';
        return '📝';
    }

    function renderTasks(tasksToRender) {
        if(!taskList) return;
        taskList.innerHTML = '';
        if (tasksToRender.length === 0) {
            taskList.innerHTML = `<div class="text-center text-slate-500 py-6">No tasks found.</div>`;
            return;
        }

        tasksToRender.forEach(task => {
            const priority = getPriorityDetails(task.calculated_priority);
            const taskEmoji = getTaskEmoji(task.title);
            
            const taskEl = document.createElement('div');
            taskEl.className = 'bg-white/90 backdrop-blur-md border border-slate-100 rounded-xl p-3 flex gap-4 shadow-sm hover:shadow-md transition-all cursor-pointer group animate-fade-in-up';
            
            taskEl.innerHTML = `
                <div class="mt-1 flex-shrink-0">
                    <div class="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-2xl shadow-inner border border-slate-100 group-hover:bg-brand-50 group-hover:scale-110 transition-all">
                        ${taskEmoji}
                    </div>
                </div>
                <div class="flex-1 min-w-0 py-1">
                    <h4 class="text-slate-800 font-bold text-[15px] mb-1.5 truncate group-hover:text-brand-600 transition-colors">${task.title}</h4>
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="${priority.color} text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded shadow-sm border">
                            ${priority.text}
                        </span>
                        <span class="bg-slate-100 text-slate-600 text-[11px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 border border-slate-200 shadow-sm">
                            ${task.moodIcon || '🧠'} ${task.mood || 'Focused'}
                        </span>
                        <span class="text-brand-600 bg-brand-50 text-[11px] uppercase tracking-wider flex items-center gap-1 font-bold px-2 py-0.5 rounded shadow-sm border border-brand-100 ml-auto mr-1 relative overflow-hidden group/time">
                            <i data-lucide="timer" class="w-3 h-3"></i> ${task.time || '1h 30m remaining'}
                        </span>
                    </div>
                </div>
            `;
            taskList.appendChild(taskEl);
        });
        if(window.lucide) lucide.createIcons();
    }

    const mockTasks = [
        { id: 1, title: 'Finalize Datathon Pitch Deck', calculated_priority: 'High', time: '45m countdown', mood: 'Focused', moodIcon: '🧠' },
        { id: 2, title: 'Fix OCR API endpoint latency', calculated_priority: 'High', time: '1h 15m remaining', mood: 'Determined', moodIcon: '🎯' },
        { id: 3, title: 'Read NLTK Documentation', calculated_priority: 'Medium', time: '2h 10m remaining', mood: 'Curious', moodIcon: '🤔' },
        { id: 4, title: 'Reply to Team Emails', calculated_priority: 'Low', time: '3h remaining', mood: 'Calm', moodIcon: '😌' },
    ];

    async function fetchTasks() {
        try {
            const response = await fetch(`${API_URL}/tasks`);
            if (response.ok) {
                const tasksList = await response.json();
                renderTasks(tasksList.length ? tasksList : mockTasks);
            } else {
                throw new Error("Backend offline");
            }
        } catch (error) {
            renderTasks(mockTasks);
        }
    }
    
    function showShimmer() {
        if(!taskList) return;
        taskList.innerHTML = `
            <div class="task-item skeleton border border-slate-100 rounded-xl p-8 bg-slate-50/50 animate-pulse"></div>
            <div class="task-item skeleton border border-slate-100 rounded-xl p-8 bg-slate-50/50 animate-pulse w-3/4"></div>
            <div class="task-item skeleton border border-slate-100 rounded-xl p-8 bg-slate-50/50 animate-pulse w-5/6"></div>
        `;
    }

    fetchTasks();

    // ---------------------------------------------------------------- //
    // 5. Connective AI Inputs & Dynamic Feedback
    // ---------------------------------------------------------------- //
    const inputField = document.getElementById('task-input');
    const btnAdd = document.getElementById('btn-add');
    const btnScan = document.getElementById('btn-scan');
    const btnVoice = document.getElementById('btn-voice');

    async function submitTask(title) {
        if(!title) return;
        
        logAiActivity(`NLP: Parsing text intent "${title}"...`);
        triggerActiveThinking(1500);
        showShimmer();

        setTimeout(async () => {
            try {
                const deadline = new Date(Date.now() + 86400000).toISOString();
                const response = await fetch(`${API_URL}/tasks/add?current_mood=${currentMood}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title: title, deadline: deadline, complexity: 3 })
                });

                if(response.ok) {
                    logAiActivity(`Success: Task committed to database.`, true);
                    inputField.value = '';
                    fetchTasks();
                } else {
                    throw new Error("Offline");
                }
            } catch (error) {
                logAiActivity(`Backend offline. Running local client prediction...`);
                mockTasks.unshift({
                    id: Date.now(),
                    title: title,
                    calculated_priority: 'High',
                    time: 'Just added',
                    mood: currentMood,
                    moodIcon: currentMoodEmoji
                });
                inputField.value = '';
                logAiActivity(`Success: Task injected locally.`, true);
                renderTasks(mockTasks);
            }
        }, 1500); // Fake delay for visualization
    }

    if(btnAdd && inputField) {
        btnAdd.addEventListener('click', () => submitTask(inputField.value.trim()));
        inputField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') submitTask(inputField.value.trim());
        });
    }

    if(btnScan) {
        btnScan.addEventListener('click', () => {
            logAiActivity(`Camera initialized. Uploading image to EasyOCR Engine...`);
            triggerActiveThinking(3000);
            showShimmer();
            
            setTimeout(() => {
                logAiActivity(`OCR parsed 1 schedule block. Integrating...`, true);
                mockTasks.unshift({
                    id: Date.now(),
                    title: 'Study Physics Chapter 4 (From Image)',
                    calculated_priority: 'High',
                    time: 'Scheduled: 2h remaining',
                    mood: currentMood,
                    moodIcon: currentMoodEmoji
                });
                renderTasks(mockTasks);
            }, 3000);
        });
    }

    if(btnVoice) {
        btnVoice.addEventListener('click', () => {
            logAiActivity(`Microphone active. Streaming to Whisper API...`);
            triggerActiveThinking(2500);
            showShimmer();
            
            setTimeout(() => {
                logAiActivity(`Whisper transcribed: "Remind me to call the team."`, true);
                mockTasks.unshift({
                    id: Date.now(),
                    title: 'Call the Datathon Team (From Audio)',
                    calculated_priority: 'Medium',
                    time: 'Due end of day',
                    mood: currentMood,
                    moodIcon: currentMoodEmoji
                });
                renderTasks(mockTasks);
            }, 2500);
        });
    }

    // ---------------------------------------------------------------- //
    // 6. Productivity Score Animation
    // ---------------------------------------------------------------- //
    const scoreEl = document.getElementById('prod-score');
    const circleEl = document.getElementById('score-circle');
    
    function updateProductivityScore() {
        if(!scoreEl) return;
        const newScore = Math.floor(Math.random() * (98 - 75 + 1) + 75);
        let startObj = { val: parseInt(scoreEl.innerText) || 80 };
        const duration = 1000;
        const start = performance.now();

        function animate(time) {
            let timeFraction = (time - start) / duration;
            if (timeFraction > 1) timeFraction = 1;
            const progress = timeFraction === 1 ? 1 : 1 - Math.pow(2, -10 * timeFraction);
            const currentVal = Math.floor(startObj.val + (newScore - startObj.val) * progress);
            scoreEl.innerText = currentVal;
            
            const offset = 175 - (175 * currentVal / 100);
            if(circleEl) circleEl.style.strokeDashoffset = offset;

            if(currentVal > 85) {
                if(circleEl) circleEl.setAttribute('class', 'stroke-emerald-500 transition-all');
                scoreEl.className = 'text-4xl font-display font-bold leading-none tracking-tight text-emerald-500';
            } else if (currentVal > 70) {
                if(circleEl) circleEl.setAttribute('class', 'stroke-amber-500 transition-all');
                scoreEl.className = 'text-4xl font-display font-bold leading-none tracking-tight text-amber-500';
            } else {
                if(circleEl) circleEl.setAttribute('class', 'stroke-red-500 transition-all');
                scoreEl.className = 'text-4xl font-display font-bold leading-none tracking-tight text-red-500';
            }

            if (timeFraction < 1) requestAnimationFrame(animate);
        }
        requestAnimationFrame(animate);
    }
});
