/**
 * FLAPPY BIRD - PHASER 3 EDITION
 * 
 * Learning Objectives:
 * 1. Phaser 3 Framework Architecture
 * 2. Scene Management System
 * 3. Arcade Physics Engine
 * 4. Asset Management & Generation
 * 5. Input Handling (Keyboard & Pointer)
 * 6. Collision Detection & Overlap
 * 7. Particle Systems
 * 8. Camera & World Bounds
 * 9. Groups for Object Pooling
 * 10. Tween Animations
 * 
 * Phaser provides:
 * - Built-in physics (no manual gravity calculations!)
 * - Automatic rendering (no canvas drawing code!)
 * - Scene management (clean state separation)
 * - Input handling (keyboard, mouse, touch)
 * - Collision detection (built-in AABB)
 * - Particle systems (built-in effects)
 */

// ==========================================
// GAME CONFIGURATION
// ==========================================
const CONFIG = {
    GRAVITY: 300,         // Physics gravity (pixels/sec²)
    JUMP_VELOCITY: -200,  // Jump strength (negative = up)
    PIPE_SPEED: 100,      // Pipe scroll speed (pixels/sec)
    PIPE_SPAWN_DELAY: 2500, // Milliseconds between pipes (2.5 sec)
    PIPE_GAP: 160,        // Gap between top and bottom pipe
    GAME_WIDTH: 400,
    GAME_HEIGHT: 600
};

// ==========================================
// SCENE 1: BOOT SCENE
 * Handles initial setup and asset generation
 * In Phaser, we can create textures programmatically (no external images needed!)
 * ==========================================
 */
class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Create bird texture using graphics (procedural generation)
        const birdGraphics = this.make.graphics({ x: 0, y: 0, add: false });

        // Bird body (yellow circle)
        birdGraphics.fillStyle(0xFFD700, 1);
        birdGraphics.fillCircle(15, 15, 15);
        birdGraphics.lineStyle(2, 0xD4AF37, 1);
        birdGraphics.strokeCircle(15, 15, 15);

        // Eye (white)
        birdGraphics.fillStyle(0xFFFFFF, 1);
        birdGraphics.fillCircle(20, 10, 6);

        // Pupil (black)
        birdGraphics.fillStyle(0x000000, 1);
        birdGraphics.fillCircle(22, 10, 3);

        // Beak (orange triangle)
        birdGraphics.fillStyle(0xFF6B35, 1);
        birdGraphics.beginPath();
        birdGraphics.moveTo(25, 12);
        birdGraphics.lineTo(32, 16);
        birdGraphics.lineTo(25, 20);
        birdGraphics.closePath();
        birdGraphics.fill();

        // Wing
        birdGraphics.fillStyle(0xF4D03F, 1);
        birdGraphics.fillEllipse(10, 20, 12, 8);

        birdGraphics.generateTexture('bird', 34, 34);

        // Create pipe texture
        const pipeGraphics = this.make.graphics({ x: 0, y: 0, add: false });

        // Pipe body (green gradient effect with stripes)
        pipeGraphics.fillStyle(0x73BF2E, 1);
        pipeGraphics.fillRect(0, 0, 50, 600);

        // Highlight stripe
        pipeGraphics.fillStyle(0xA0DE6E, 0.5);
        pipeGraphics.fillRect(10, 0, 10, 600);
        pipeGraphics.fillRect(30, 0, 5, 600);

        // Pipe cap (darker)
        pipeGraphics.fillStyle(0x559C22, 1);
        pipeGraphics.fillRect(-2, 0, 54, 20);

        // Border
        pipeGraphics.lineStyle(2, 0x3D7A18, 1);
        pipeGraphics.strokeRect(0, 0, 50, 600);

        pipeGraphics.generateTexture('pipe', 50, 600);

        // Create ground texture
        const groundGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        groundGraphics.fillStyle(0xDED895, 1);
        groundGraphics.fillRect(0, 0, 400, 100);

        // Ground pattern
        groundGraphics.fillStyle(0xD4C982, 1);
        for (let i = 0; i < 400; i += 20) {
            groundGraphics.fillRect(i, 0, 10, 100);
        }

        // Top border
        groundGraphics.fillStyle(0xC9B376, 1);
        groundGraphics.fillRect(0, 0, 400, 4);

        groundGraphics.generateTexture('ground', 400, 100);

        // Cloud texture
        const cloudGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        cloudGraphics.fillStyle(0xFFFFFF, 0.8);
        cloudGraphics.fillCircle(20, 20, 20);
        cloudGraphics.fillCircle(35, 20, 25);
        cloudGraphics.fillCircle(55, 20, 20);
        cloudGraphics.fillCircle(35, 10, 20);
        cloudGraphics.generateTexture('cloud', 80, 50);
    }

    create() {
        // Transition to menu scene after assets are ready
        this.scene.start('MenuScene');
    }
}

// ==========================================
// SCENE 2: MENU SCENE
// Start screen with instructions
// ==========================================
class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        // Background color (sky blue)
        this.cameras.main.setBackgroundColor('#70C5CE');

        // Add decorative clouds
        this.addClouds();

        // Title text
        this.add.text(CONFIG.GAME_WIDTH / 2, 150, 'FLAPPY BIRD', {
            fontSize: '36px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            color: '#FFD700',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0.5);

        // Subtitle
        this.add.text(CONFIG.GAME_WIDTH / 2, 200, 'Phaser 3 Edition', {
            fontSize: '18px',
            fontFamily: 'Courier New',
            color: '#FFFFFF'
        }).setOrigin(0.5);

        // Instructions
        this.add.text(CONFIG.GAME_WIDTH / 2, 280, 'Press SPACE or Click to Jump', {
            fontSize: '16px',
            fontFamily: 'Courier New',
            color: '#FFFFFF',
            backgroundColor: '#000000',
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5);

        this.add.text(CONFIG.GAME_WIDTH / 2, 320, 'Avoid the pipes!', {
            fontSize: '14px',
            fontFamily: 'Courier New',
            color: '#FF6B6B'
        }).setOrigin(0.5);

        // Start button
        const startBtn = this.add.text(CONFIG.GAME_WIDTH / 2, 400, 'START GAME', {
            fontSize: '24px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            color: '#FFFFFF',
            backgroundColor: '#4ECDC4',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        // Button hover effects
        startBtn.on('pointerover', () => {
            startBtn.setScale(1.1);
            startBtn.setBackgroundColor('#45B7B8');
        });

        startBtn.on('pointerout', () => {
            startBtn.setScale(1);
            startBtn.setBackgroundColor('#4ECDC4');
        });

        startBtn.on('pointerdown', () => {
            this.startGame();
        });

        // Keyboard input
        this.input.keyboard.on('keydown-SPACE', () => {
            this.startGame();
        });

        this.input.on('pointerdown', () => {
            this.startGame();
        });

        // Animated bird preview
        const previewBird = this.add.image(CONFIG.GAME_WIDTH / 2, 480, 'bird');
        this.tweens.add({
            targets: previewBird,
            y: 460,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    addClouds() {
        // Create moving clouds for atmosphere
        for (let i = 0; i < 3; i++) {
            const cloud = this.add.image(
                Phaser.Math.Between(50, CONFIG.GAME_WIDTH - 50),
                Phaser.Math.Between(50, 150),
                'cloud'
            );
            cloud.setAlpha(0.6);
            cloud.setScale(Phaser.Math.FloatBetween(0.5, 1));

            // Slow drift animation
            this.tweens.add({
                targets: cloud,
                x: -100,
                duration: Phaser.Math.Between(15000, 25000),
                repeat: -1,
                onRepeat: () => {
                    cloud.x = CONFIG.GAME_WIDTH + 100;
                    cloud.y = Phaser.Math.Between(50, 150);
                }
            });
        }
    }

    startGame() {
        this.scene.start('PlayScene');
    }
}

// ==========================================
// SCENE 3: PLAY SCENE (Main Game)
// Core gameplay with physics
// ==========================================
class PlayScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PlayScene' });
    }

    init() {
        this.score = 0;
        this.isGameOver = false;
        this.canJump = true;
    }

    create() {
        // 1. SETUP WORLD & PHYSICS
        // Enable Arcade Physics (built-in physics engine)
        this.physics.world.setBounds(0, 0, CONFIG.GAME_WIDTH, CONFIG.GAME_HEIGHT);

        // Background
        this.add.rectangle(200, 300, 400, 600, 0x70C5CE);

        // 2. CREATE GROUPS
        // Groups help manage multiple similar objects (like pipes)
        this.pipes = this.physics.add.group();

        // 3. CREATE PLAYER (BIRD)
        // Physics sprite automatically handles velocity, gravity, collision
        this.bird = this.physics.add.sprite(50, CONFIG.GAME_HEIGHT / 2, 'bird');
        this.bird.setCollideWorldBounds(false); // We handle ground collision manually
        this.bird.setGravityY(CONFIG.GRAVITY);
        this.bird.setSize(24, 24); // Slightly smaller hitbox for fairness

        // 4. INPUT HANDLING
        // Phaser handles both keyboard and mouse/touch automatically
        this.input.on('pointerdown', this.jump, this);
        this.input.keyboard.on('keydown-SPACE', this.jump, this);

        // 5. SPAWN PIPES
        // Timer event to create pipes periodically
        this.pipeTimer = this.time.addEvent({
            delay: CONFIG.PIPE_SPAWN_DELAY,
            callback: this.spawnPipe,
            callbackScope: this,
            loop: true
        });

        // 6. SCORE DISPLAY
        this.scoreText = this.add.text(CONFIG.GAME_WIDTH / 2, 30, '0', {
            fontSize: '48px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            color: '#FFFFFF',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);

        // 7. GROUND
        this.ground = this.physics.add.staticGroup();
        const groundSprite = this.ground.create(200, CONFIG.GAME_HEIGHT - 50, 'ground');
        groundSprite.setDepth(10); // Ensure ground appears in front

        // 8. COLLISIONS
        // Check bird vs ground
        this.physics.add.collider(this.bird, this.ground, this.hitGround, null, this);

        // Check bird vs pipes (using overlap for more precise control)
        this.physics.add.overlap(this.bird, this.pipes, this.hitPipe, null, this);

        // 9. PARTICLES (for jump effect)
        this.createParticleEmitter();

        // Clouds for atmosphere
        this.addClouds();
    }

    update() {
        if (this.isGameOver) return;

        // Rotate bird based on velocity (visual feedback)
        // If falling, point down; if jumping, point up
        if (this.bird.body.velocity.y > 0) {
            this.bird.setAngle(Math.min(this.bird.angle + 2, 45)); // Fall down
        } else {
            this.bird.setAngle(Math.max(this.bird.angle - 4, -25)); // Jump up
        }

        // Remove pipes that have moved off-screen (left side)
        this.pipes.children.iterate((pipe) => {
            if (pipe && pipe.active && pipe.x < -50) {
                pipe.destroy(); // Clean up to save memory
            }
        });

        // Check if bird passed a pipe (scoring)
        // We check pipes with 'passed' flag
        this.pipes.children.iterate((pipe) => {
            if (pipe && pipe.active && !pipe.getData('passed') && pipe.x < this.bird.x) {
                // Only count bottom pipes to avoid double counting
                if (pipe.getData('type') === 'bottom') {
                    pipe.setData('passed', true);
                    this.score++;
                    this.scoreText.setText(this.score);

                    // Visual feedback - pulse the score
                    this.tweens.add({
                        targets: this.scoreText,
                        scale: 1.5,
                        duration: 100,
                        yoyo: true
                    });
                }
            }
        });

        // Check if bird fell off screen (safety check)
        if (this.bird.y > CONFIG.GAME_HEIGHT) {
            this.gameOver();
        }
    }

    jump() {
        if (this.isGameOver || !this.canJump) return;

        // Apply upward velocity (Phaser handles the physics!)
        this.bird.setVelocityY(CONFIG.JUMP_VELOCITY);

        // Reset rotation for smooth animation
        this.bird.setAngle(-25);

        // Emit particles at bird position
        this.emitParticles(this.bird.x, this.bird.y + 15);

        // Small squash animation
        this.tweens.add({
            targets: this.bird,
            scaleX: 0.8,
            scaleY: 1.2,
            duration: 100,
            yoyo: true
        });
    }

    spawnPipe() {
        if (this.isGameOver) return;

        // Random height for top pipe
        // Leave room for gap + ground
        const minHeight = 50;
        const maxHeight = CONFIG.GAME_HEIGHT - CONFIG.GROUND_HEIGHT - CONFIG.PIPE_GAP - minHeight;
        const topHeight = Phaser.Math.Between(minHeight, maxHeight);

        // Calculate bottom pipe position
        const bottomY = topHeight + CONFIG.PIPE_GAP + 300; // 300 is half pipe texture height

        // Create top pipe (upside down)
        const topPipe = this.pipes.create(CONFIG.GAME_WIDTH + 25, topHeight - 300, 'pipe');
        topPipe.setData('type', 'top');
        topPipe.setData('passed', false);
        topPipe.body.allowGravity = false; // Pipes don't fall
        topPipe.setVelocityX(-CONFIG.PIPE_SPEED);
        topPipe.setFlipY(true); // Flip for top pipe

        // Create bottom pipe
        const bottomPipe = this.pipes.create(CONFIG.GAME_WIDTH + 25, bottomY, 'pipe');
        bottomPipe.setData('type', 'bottom');
        bottomPipe.setData('passed', false);
        bottomPipe.body.allowGravity = false;
        bottomPipe.setVelocityX(-CONFIG.PIPE_SPEED);

        // Ensure pipes don't move vertically
        topPipe.body.immovable = true;
        bottomPipe.body.immovable = true;
    }

    hitGround() {
        if (this.isGameOver) return;
        this.gameOver();
    }

    hitPipe() {
        if (this.isGameOver) return;
        this.gameOver();
    }

    gameOver() {
        this.isGameOver = true;
        this.canJump = false;

        // Stop pipe generation
        if (this.pipeTimer) {
            this.pipeTimer.remove();
        }

        // Stop all pipes
        this.pipes.setVelocityX(0);

        // Bird falls to ground
        this.bird.setGravityY(500);

        // Flash effect
        this.cameras.main.flash(500, 255, 0, 0);

        // Shake effect
        this.cameras.main.shake(200, 0.01);

        // Show game over screen after short delay
        this.time.delayedCall(500, () => {
            this.showGameOver();
        });
    }

    showGameOver() {
        // Semi-transparent background
        const bg = this.add.rectangle(200, 300, 400, 600, 0x000000, 0.7);

        // Game Over text
        this.add.text(CONFIG.GAME_WIDTH / 2, 200, 'GAME OVER', {
            fontSize: '36px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            color: '#FF6B6B',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0.5);

        // Score
        this.add.text(CONFIG.GAME_WIDTH / 2, 270, `Score: ${this.score}`, {
            fontSize: '24px',
            fontFamily: 'Courier New',
            color: '#FFFFFF'
        }).setOrigin(0.5);

        // Best score (stored in browser)
        const bestScore = localStorage.getItem('flappyBest') || 0;
        if (this.score > bestScore) {
            localStorage.setItem('flappyBest', this.score);
        }
        const displayBest = Math.max(bestScore, this.score);

        this.add.text(CONFIG.GAME_WIDTH / 2, 310, `Best: ${displayBest}`, {
            fontSize: '20px',
            fontFamily: 'Courier New',
            color: '#FFD700'
        }).setOrigin(0.5);

        // Restart button
        const restartBtn = this.add.text(CONFIG.GAME_WIDTH / 2, 380, 'PLAY AGAIN', {
            fontSize: '24px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            color: '#FFFFFF',
            backgroundColor: '#4ECDC4',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        restartBtn.on('pointerover', () => {
            restartBtn.setScale(1.1);
            restartBtn.setBackgroundColor('#45B7B8');
        });

        restartBtn.on('pointerout', () => {
            restartBtn.setScale(1);
            restartBtn.setBackgroundColor('#4ECDC4');
        });

        restartBtn.on('pointerdown', () => {
            this.scene.restart(); // Restart this scene
        });

        // Keyboard restart
        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.restart();
        });
    }

    createParticleEmitter() {
        // Create particle texture (small circle)
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.fillStyle(0xFFD700, 1);
        graphics.fillCircle(4, 4, 4);
        graphics.generateTexture('particle', 8, 8);

        // Create emitter
        this.particles = this.add.particles(0, 0, 'particle', {
            speed: { min: 50, max: 150 },
            angle: { min: 180, max: 360 }, // Upward fan
            scale: { start: 1, end: 0 },
            alpha: { start: 1, end: 0 },
            gravityY: 300,
            lifespan: 600,
            quantity: 5,
            emitting: false
        });
    }

    emitParticles(x, y) {
        if (this.particles) {
            this.particles.emitParticleAt(x, y, 5);
        }
    }

    addClouds() {
        // Background clouds
        for (let i = 0; i < 3; i++) {
            const cloud = this.add.image(
                Phaser.Math.Between(0, CONFIG.GAME_WIDTH),
                Phaser.Math.Between(50, 200),
                'cloud'
            );
            cloud.setAlpha(0.4);
            cloud.setScale(Phaser.Math.FloatBetween(0.6, 1.2));
            cloud.setDepth(-1); // Behind everything

            // Very slow movement
            this.tweens.add({
                targets: cloud,
                x: -100,
                duration: Phaser.Math.Between(20000, 30000),
                repeat: -1,
                onRepeat: () => {
                    cloud.x = CONFIG.GAME_WIDTH + 100;
                }
            });
        }
    }
}

// ==========================================
// GAME INITIALIZATION
// ==========================================

const config = {
    type: Phaser.AUTO,           // WebGL with Canvas fallback
    width: CONFIG.GAME_WIDTH,
    height: CONFIG.GAME_HEIGHT,
    parent: 'game-container',    // HTML container ID
    backgroundColor: '#70C5CE',
    physics: {
        default: 'arcade',       // Enable Arcade Physics
        arcade: {
            gravity: { y: 0 },   // We'll set gravity per-object
            debug: false         // Set to true to see hitboxes (educational!)
        }
    },
    scene: [BootScene, MenuScene, PlayScene], // Scene order matters!
    scale: {
        mode: Phaser.Scale.FIT,  // Responsive scaling
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

// Create the game instance
const game = new Phaser.Game(config);

// Educational note: Phaser handles the game loop automatically!
// No need for requestAnimationFrame - Phaser calls update() for us 60 times/sec
