// Ocean Adventure - Interactive JavaScript

class OceanWorld {
    constructor() {
        this.isStarted = true; // Start immediately
        this.mouseX = 0;
        this.mouseY = 0;
        this.creatures = [];
        this.plants = [];
        this.audioContext = null;
        this.lastMouseSoundTime = 0; // For throttling mouse sounds
        this.sounds = {
            whale: { freq: 180, duration: 1000, type: 'sine' },
            dolphin: { freq: 880, duration: 400, type: 'sine' },
            fish: { freq: 523, duration: 300, type: 'triangle' }, // C note
            plant: { freq: 392, duration: 500, type: 'sine' }, // G note
            treasure: { freq: 659, duration: 600, type: 'square' }, // E note
            key: { freq: 440, duration: 200, type: 'sine' }, // A note
            water: { freq: 220, duration: 150, type: 'sine' },
            octopus: { freq: 294, duration: 700, type: 'triangle' }, // D note
            seahorse: { freq: 784, duration: 450, type: 'sine' }, // G note higher
            tree: { freq: 349, duration: 600, type: 'sine' }, // F note
            ship: { freq: 146, duration: 1500, type: 'sawtooth' } // Lower, friendlier horn
        };
        
        this.init();
    }

    init() {
        this.setupAudio();
        this.setupElements();
        this.setupEventListeners();
        this.createCustomCursor();
        this.startShipHorn();
        this.showSoundIndicator('🌊 Welcome! Click anywhere to activate sounds! Move mouse to see cursor! 🐬');
    }

    setupAudio() {
        try {
            // Create audio context
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Resume audio context on first user interaction
            const resumeAudio = () => {
                if (this.audioContext.state === 'suspended') {
                    this.audioContext.resume().then(() => {
                        console.log('Audio context resumed');
                        this.showSoundIndicator('🔊 Audio activated! Sounds are now working! 🎵');
                    });
                }
            };
            
            // Add multiple event listeners to ensure audio activation
            document.addEventListener('click', resumeAudio, { once: true });
            document.addEventListener('keydown', resumeAudio, { once: true });
            document.addEventListener('mousemove', resumeAudio, { once: true });
            
        } catch (e) {
            console.log('Audio not supported:', e);
            this.showSoundIndicator('🔇 Audio not supported in this browser');
        }
    }

    playActualSound(soundType) {
        if (!this.audioContext) {
            console.log('No audio context available');
            return;
        }
        
        if (this.audioContext.state === 'suspended') {
            console.log('Audio context suspended, trying to resume...');
            this.audioContext.resume();
            return;
        }
        
        try {
            // Special musical patterns for kids
            if (soundType === 'dolphin') {
                this.playDolphinMelody();
                return;
            } else if (soundType === 'ship') {
                this.playShipHornMelody();
                return;
            } else if (soundType === 'whale') {
                this.playWhaleSong();
                return;
            }
            
            const sound = this.sounds[soundType] || this.sounds.key;
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(sound.freq, this.audioContext.currentTime);
            oscillator.type = sound.type;
            
            // Adjust volume based on sound type
            let volume = 0.25; // Increased base volume for kids
            if (soundType === 'water') volume = 0.08; // Quieter for water sounds
            if (soundType === 'treasure') volume = 0.3; // Exciting treasure sound
            
            gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + sound.duration / 1000);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + sound.duration / 1000);
            
            console.log(`Playing ${soundType} sound at ${sound.freq}Hz`);
        } catch (e) {
            console.log('Error playing sound:', e);
        }
    }

    // Playful dolphin melody - ascending notes
    playDolphinMelody() {
        const notes = [659, 784, 880]; // E, G, A notes
        notes.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(this.audioContext.destination);
                
                oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.2);
                
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.2);
            }, index * 150);
        });
    }

    // Friendly ship horn - cheerful melody for kids
    playShipHornMelody() {
        // Happy "La-La-La" melody - C-E-G-C (major chord progression)
        const notes = [
            { freq: 523, duration: 0.3 }, // C note
            { freq: 659, duration: 0.3 }, // E note  
            { freq: 784, duration: 0.4 }, // G note
            { freq: 523, duration: 0.5 }  // C note (higher)
        ];
        
        notes.forEach((note, index) => {
            setTimeout(() => {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(this.audioContext.destination);
                
                oscillator.frequency.setValueAtTime(note.freq, this.audioContext.currentTime);
                oscillator.type = 'triangle'; // Softer, more pleasant sound
                
                // Envelope for musical sound
                gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                gainNode.gain.linearRampToValueAtTime(0.25, this.audioContext.currentTime + 0.05);
                gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + note.duration);
                
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + note.duration);
            }, index * 250); // 250ms between each note
        });
        
        // Add a fun "whistle" sound at the end
        setTimeout(() => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            // Sliding whistle effect
            oscillator.frequency.setValueAtTime(1047, this.audioContext.currentTime); // High C
            oscillator.frequency.exponentialRampToValueAtTime(523, this.audioContext.currentTime + 0.6); // Slide down to middle C
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.6);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.6);
        }, 1000); // After the main melody
    }

    // Gentle whale song - descending melody
    playWhaleSong() {
        const notes = [220, 196, 175, 165]; // Descending whale-like tones
        notes.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(this.audioContext.destination);
                
                oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.25, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.4);
                
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.4);
            }, index * 250);
        });
    }

    playGentleWaterSound() {
        if (!this.audioContext) return;
        
        // Create a very gentle water ripple sound
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        // Vary the frequency slightly for more natural water sounds
        const baseFreq = 120 + Math.random() * 60; // 120-180 Hz
        oscillator.frequency.setValueAtTime(baseFreq, this.audioContext.currentTime);
        oscillator.type = 'sine';
        
        // Very quiet and short for gentle background effect
        gainNode.gain.setValueAtTime(0.02, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.1);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }

    setupElements() {
        // Get all interactive elements
        this.creatures = [
            { element: document.getElementById('whale'), type: 'whale', baseX: 10, baseY: 5 },
            { element: document.getElementById('dolphin1'), type: 'dolphin', baseX: 40, baseY: 5 },
            { element: document.getElementById('dolphin2'), type: 'dolphin', baseX: 70, baseY: 5 },
            { element: document.getElementById('dolphin3'), type: 'dolphin', baseX: 10, baseY: 30 },
            { element: document.getElementById('fish1'), type: 'fish', baseX: 40, baseY: 30 },
            { element: document.getElementById('fish2'), type: 'fish', baseX: 70, baseY: 30 },
            { element: document.getElementById('fish3'), type: 'fish', baseX: 10, baseY: 55 },
            { element: document.getElementById('fish4'), type: 'fish', baseX: 40, baseY: 55 },
            { element: document.getElementById('fish5'), type: 'fish', baseX: 70, baseY: 55 },
            { element: document.getElementById('fish6'), type: 'fish', baseX: 10, baseY: 80 },
            { element: document.getElementById('fish7'), type: 'fish', baseX: 40, baseY: 80 },
            { element: document.getElementById('octopus1'), type: 'octopus', baseX: 70, baseY: 80 },
            { element: document.getElementById('octopus2'), type: 'octopus', baseX: 85, baseY: 30 },
            { element: document.getElementById('seahorse1'), type: 'seahorse', baseX: 85, baseY: 5 },
            { element: document.getElementById('seahorse2'), type: 'seahorse', baseX: 85, baseY: 55 }
        ];

        this.plants = [
            { element: document.getElementById('plant1'), type: 'plant', baseX: 2 },
            { element: document.getElementById('plant2'), type: 'plant', baseX: 20 },
            { element: document.getElementById('plant3'), type: 'plant', baseX: 38 },
            { element: document.getElementById('plant4'), type: 'plant', baseX: 56 },
            { element: document.getElementById('plant5'), type: 'plant', baseX: 74 },
            { element: document.getElementById('plant6'), type: 'plant', baseX: 92 }
        ];

        this.trees = [
            { element: document.getElementById('tree1'), type: 'tree', baseX: 15 },
            { element: document.getElementById('tree2'), type: 'tree', baseX: 50 },
            { element: document.getElementById('tree3'), type: 'tree', baseX: 82 }
        ];

        this.ship = document.getElementById('ship');

        this.interactiveElements = [
            { element: document.getElementById('treasure'), type: 'treasure' },
            { element: document.getElementById('starfish'), type: 'starfish' },
            { element: document.getElementById('shell'), type: 'shell' }
        ];
    }

    setupEventListeners() {
        // Mouse movement
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            this.updateCustomCursor(e.clientX, e.clientY);
            this.handleMouseMovement(e);
        });

        // Keyboard events
        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e);
        });

        // Enable audio context on first user interaction
        document.addEventListener('click', (e) => {
            if (this.audioContext && this.audioContext.state === 'suspended') {
                this.audioContext.resume();
            }
            // Play click sound for any click
            this.playSound('key');
            console.log('Click detected at:', e.clientX, e.clientY);
        });

        // Add click sound for any click on the ocean background
        document.querySelector('.ocean-background').addEventListener('click', (e) => {
            this.playSound('water');
            this.showSoundIndicator('🌊 Ocean splash! 💧');
        });

        // Creature clicks
        this.creatures.forEach(creature => {
            creature.element.addEventListener('click', () => {
                this.animateCreature(creature);
                this.playSound(creature.type);
            });
        });

        // Plant clicks
        this.plants.forEach(plant => {
            plant.element.addEventListener('click', () => {
                this.animatePlant(plant);
                this.playSound('plant');
            });
        });

        // Tree clicks
        this.trees.forEach(tree => {
            tree.element.addEventListener('click', () => {
                this.animateTree(tree);
                this.playSound('tree');
            });
        });

        // Ship click
        if (this.ship) {
            this.ship.addEventListener('click', () => {
                this.animateShip();
                this.playShipHorn();
            });
        }

        // Interactive element clicks
        this.interactiveElements.forEach(item => {
            item.element.addEventListener('click', () => {
                this.animateInteractiveElement(item);
                this.playSound(item.type);
            });
        });

        // Navigation buttons
        document.getElementById('homeBtn').addEventListener('click', () => {
            this.showSoundIndicator('🏠 Welcome home, little explorer!');
            this.playSound('key');
        });

        document.getElementById('gamesBtn').addEventListener('click', () => {
            this.startMiniGame();
        });

        document.getElementById('soundBtn').addEventListener('click', () => {
            this.toggleSounds();
        });

        document.getElementById('colorsBtn').addEventListener('click', () => {
            this.changeOceanColors();
        });
    }

    createCustomCursor() {
        // Remove any existing cursor
        const existingCursor = document.getElementById('customCursor');
        if (existingCursor) {
            existingCursor.remove();
        }
        
        const cursor = document.createElement('div');
        cursor.id = 'customCursor';
        cursor.innerHTML = '🐬';
        cursor.style.cssText = `
            position: fixed;
            pointer-events: none;
            z-index: 9999;
            font-size: 32px;
            transform: translate(-50%, -50%);
            transition: all 0.1s ease;
            user-select: none;
            left: 50%;
            top: 50%;
        `;
        document.body.appendChild(cursor);
        
        console.log('Custom cursor created');
    }

    updateCustomCursor(x, y) {
        const cursor = document.getElementById('customCursor');
        if (cursor) {
            cursor.style.left = x + 'px';
            cursor.style.top = y + 'px';
            cursor.style.display = 'block';
        }
    }

    handleMouseMovement(e) {
        const sensitivity = 0.1;
        const maxMovement = 50;

        // Play gentle water sounds on mouse movement (throttled)
        if (!this.lastMouseSoundTime || Date.now() - this.lastMouseSoundTime > 100) {
            this.playGentleWaterSound();
            this.lastMouseSoundTime = Date.now();
        }

        // Move creatures based on mouse position
        this.creatures.forEach(creature => {
            const rect = creature.element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (e.clientX - centerX) * sensitivity;
            const deltaY = (e.clientY - centerY) * sensitivity;
            
            const moveX = Math.max(-maxMovement, Math.min(maxMovement, deltaX));
            const moveY = Math.max(-maxMovement, Math.min(maxMovement, deltaY));
            
            creature.element.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });

        // Sway plants based on mouse movement
        this.plants.forEach(plant => {
            const rect = plant.element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const deltaX = (e.clientX - centerX) * 0.02;
            const rotation = Math.max(-15, Math.min(15, deltaX));
            
            plant.element.querySelector('.plant-stem').style.transform = `rotate(${rotation}deg)`;
        });
    }

    handleKeyPress(e) {
        const key = e.key.toLowerCase();
        
        // Different keys trigger different effects
        switch(key) {
            case 'w':
            case 'arrowup':
                this.animateAllCreatures('jump');
                this.playSound('dolphin');
                break;
            case 's':
            case 'arrowdown':
                this.animateAllPlants();
                this.playSound('plant');
                break;
            case 'a':
            case 'arrowleft':
                this.moveCreaturesLeft();
                this.playSound('fish');
                break;
            case 'd':
            case 'arrowright':
                this.moveCreaturesRight();
                this.playSound('fish');
                break;
            case ' ':
                this.createBubbleEffect();
                this.playSound('whale');
                break;
            case 'enter':
                this.treasureEffect();
                this.playSound('treasure');
                break;
            default:
                // Any other key creates a random effect
                this.randomEffect();
                this.playSound('key');
        }
        
        this.showSoundIndicator(`Key pressed: ${key.toUpperCase()} 🎹`);
    }

    animateCreature(creature) {
        creature.element.classList.add('creature-excited');
        setTimeout(() => {
            creature.element.classList.remove('creature-excited');
        }, 500);
    }

    animatePlant(plant) {
        plant.element.classList.add('plant-dance');
        setTimeout(() => {
            plant.element.classList.remove('plant-dance');
        }, 1000);
    }

    animateInteractiveElement(item) {
        const element = item.element;
        const originalTransform = element.style.transform;
        
        element.style.transform = 'scale(1.5) rotate(360deg)';
        element.style.transition = 'transform 0.5s ease';
        
        setTimeout(() => {
            element.style.transform = originalTransform;
        }, 500);
    }

    animateAllCreatures(type) {
        this.creatures.forEach(creature => {
            if (type === 'jump') {
                creature.element.style.transform = 'translateY(-30px)';
                setTimeout(() => {
                    creature.element.style.transform = 'translateY(0)';
                }, 300);
            } else {
                this.animateCreature(creature);
            }
        });
    }

    animateAllPlants() {
        this.plants.forEach(plant => {
            this.animatePlant(plant);
        });
    }

    moveCreaturesLeft() {
        this.creatures.forEach(creature => {
            creature.element.style.transform = 'translateX(-20px)';
            setTimeout(() => {
                creature.element.style.transform = 'translateX(0)';
            }, 300);
        });
    }

    moveCreaturesRight() {
        this.creatures.forEach(creature => {
            creature.element.style.transform = 'translateX(20px)';
            setTimeout(() => {
                creature.element.style.transform = 'translateX(0)';
            }, 300);
        });
    }

    createBubbleEffect() {
        const bubbleContainer = document.querySelector('.bubbles');
        
        for (let i = 0; i < 5; i++) {
            const bubble = document.createElement('div');
            bubble.className = 'bubble';
            bubble.style.left = Math.random() * 100 + '%';
            bubble.style.width = (Math.random() * 20 + 10) + 'px';
            bubble.style.height = bubble.style.width;
            bubble.style.animationDuration = (Math.random() * 3 + 4) + 's';
            
            bubbleContainer.appendChild(bubble);
            
            setTimeout(() => {
                bubble.remove();
            }, 8000);
        }
    }

    treasureEffect() {
        const treasure = document.getElementById('treasure');
        treasure.style.filter = 'brightness(2) drop-shadow(0 0 30px gold)';
        
        setTimeout(() => {
            treasure.style.filter = '';
        }, 1000);
    }

    randomEffect() {
        const effects = [
            () => this.animateAllCreatures(),
            () => this.animateAllPlants(),
            () => this.createBubbleEffect(),
            () => this.treasureEffect()
        ];
        
        const randomEffect = effects[Math.floor(Math.random() * effects.length)];
        randomEffect();
    }

    playSound(type) {
        // Play actual sound
        this.playActualSound(type);
        
        // Visual sound feedback
        const soundTexts = {
            whale: '🐋 Whooooo! Beautiful whale song! 🎵',
            dolphin: '🐬 Eee-eee-eee! Happy dolphin sounds! 🎶',
            fish: '🐠 Blub-blub! Fishy bubbles! 💙',
            plant: '🌿 Swish-swoosh! Dancing sea plants! 🌊',
            treasure: '💎 DING-DING! Shiny treasure! ✨',
            key: '🎵 Ding! Musical magic! 🎹',
            octopus: '🐙 Bloop-bloop! Friendly octopus! 💜',
            seahorse: '🦄 Trill-trill! Magical seahorse! 🌟',
            tree: '🌳 Whoosh! Coral tree dancing! 🌺',
            ship: '🚢 ♪ La-La-La-Laaa! ♪ Happy ship song! 🎵⛵',
            water: '🌊 Splash-splash! Ocean waves! 💧'
        };
        
        const soundText = soundTexts[type] || soundTexts.key;
        this.showSoundIndicator(soundText);
    }

    showSoundIndicator(text) {
        const indicator = document.getElementById('soundIndicator');
        const soundText = document.getElementById('soundText');
        
        soundText.textContent = text;
        indicator.style.transform = 'translateX(-50%) scale(1.1)';
        indicator.style.background = 'rgba(255, 255, 255, 1)';
        
        setTimeout(() => {
            indicator.style.transform = 'translateX(-50%) scale(1)';
            indicator.style.background = 'rgba(255, 255, 255, 0.9)';
        }, 300);
        
        setTimeout(() => {
            soundText.textContent = 'Press any key for sounds! 🎵';
        }, 2000);
    }

    startMiniGame() {
        this.showSoundIndicator('🎮 Mini Game: Catch the fish! Move your mouse!');
        this.playSound('key');
        
        // Make fish move faster for 10 seconds
        this.creatures.forEach(creature => {
            if (creature.type === 'fish') {
                creature.element.style.animationDuration = '2s';
            }
        });
        
        setTimeout(() => {
            this.creatures.forEach(creature => {
                if (creature.type === 'fish') {
                    creature.element.style.animationDuration = '6s';
                }
            });
            this.showSoundIndicator('🎮 Game over! Great job! 🏆');
            this.playSound('treasure');
        }, 10000);
    }

    toggleSounds() {
        if (this.audioContext) {
            this.showSoundIndicator('🔊 Testing all sounds! Listen! 🎵');
            this.testAllSounds();
        } else {
            this.showSoundIndicator('🔇 Audio not available in this browser');
        }
    }

    // Test all sounds in sequence
    testAllSounds() {
        const soundTypes = ['whale', 'dolphin', 'fish', 'octopus', 'seahorse', 'plant', 'tree', 'ship', 'treasure'];
        let delay = 0;
        
        soundTypes.forEach((soundType) => {
            setTimeout(() => {
                this.playSound(soundType);
            }, delay);
            delay += 800; // 800ms between each sound
        });
    }

    changeOceanColors() {
        const colors = [
            'linear-gradient(180deg, #87CEEB 0%, #4682B4 50%, #191970 100%)',
            'linear-gradient(180deg, #FFB6C1 0%, #FF69B4 50%, #8B008B 100%)',
            'linear-gradient(180deg, #98FB98 0%, #32CD32 50%, #006400 100%)',
            'linear-gradient(180deg, #F0E68C 0%, #FFD700 50%, #B8860B 100%)'
        ];
        
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        document.querySelector('.ocean-world').style.background = randomColor;
        
        this.showSoundIndicator('🎨 Ocean colors changed! Beautiful! ✨');
        this.playSound('treasure');
        
        // Reset to original after 5 seconds
        setTimeout(() => {
            document.querySelector('.ocean-world').style.background = 
                'linear-gradient(180deg, #87CEEB 0%, #4682B4 30%, #2F4F4F 70%, #191970 100%)';
        }, 5000);
    }

    // Tree animation method
    animateTree(tree) {
        tree.element.classList.add('tree-dance');
        setTimeout(() => {
            tree.element.classList.remove('tree-dance');
        }, 1000);
    }

    // Ship animation method
    animateShip() {
        if (!this.ship) return;
        
        const ship = this.ship;
        ship.style.transform = 'scale(1.2) rotate(5deg)';
        setTimeout(() => {
            ship.style.transform = '';
        }, 500);
    }

    // Ship horn method
    playShipHorn() {
        if (!this.ship) return;
        
        const ship = this.ship;
        
        // Visual horn effect
        ship.classList.add('ship-horn-active');
        setTimeout(() => {
            ship.classList.remove('ship-horn-active');
        }, 1000);
        
        // Play horn sound
        this.playSound('ship');
        this.showSoundIndicator('🚢 ♪ La-La-La-Laaa! ♪ Happy ship sailing by! 🎵⛵');
    }

    // Start automatic ship horn every 8 seconds
    startShipHorn() {
        // First horn after 3 seconds to avoid immediate blast
        setTimeout(() => {
            this.playShipHorn();
        }, 3000);
        
        // Then every 8 seconds
        setInterval(() => {
            this.playShipHorn();
        }, 8000);
    }
}

// Initialize the ocean world when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new OceanWorld();
});

// Add some extra interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Add sparkle effect on mouse click
    document.addEventListener('click', (e) => {
        createSparkle(e.clientX, e.clientY);
    });
    
    function createSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: 20px;
            pointer-events: none;
            z-index: 1000;
            animation: sparkle-fade 1s ease-out forwards;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
    
    // Add sparkle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkle-fade {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            50% {
                transform: translate(-50%, -50%) scale(1.2);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});