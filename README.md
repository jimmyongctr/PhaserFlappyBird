# Flappy Bird - Phaser 3 Edition

A complete Flappy Bird game built with the **Phaser 3** framework, designed for learning professional game development concepts.

## 🎓 What is Phaser?

Phaser is a fast, free, and fun open-source HTML5 game framework that provides:
- **Built-in Physics** (no manual calculations!)
- **Scene Management** (clean state separation)
- **Asset Management** (loading images, sounds)
- **Input Handling** (keyboard, mouse, touch, gamepad)
- **Animation Systems** (tweens, spritesheets)
- **Collision Detection** (automatic!)
- **Particle Effects** (built-in)
- **Camera Control** (follow, shake, flash)

## 🚀 Quick Start

### Option 1: Live Server (Recommended)
1. Open this folder in VS Code
2. Install **Live Server** extension
3. Right-click `index.html` → "Open with Live Server"
4. Play!

### Option 2: Direct Open
1. Double-click `index.html`
2. Or drag it into your browser

**No build step required!** Phaser loads via CDN.

## 📁 File Structure

```
flappy-bird-phaser/
├── index.html      # HTML container + Phaser CDN
├── game.js         # Complete game (Scenes, Physics, Input)
└── README.md       # This file
```

**That's it!** Phaser handles everything else.

## 🎮 How to Play

- **Spacebar** or **Click/Tap**: Make bird jump
- **Avoid pipes** and the ground
- **Score** by passing through pipes

## 📚 Learning Objectives

### 1. Scene Management
```javascript
// Phaser uses Scenes for different game states
class MenuScene extends Phaser.Scene { }
class PlayScene extends Phaser.Scene { }
```
- **BootScene**: Generates textures programmatically
- **MenuScene**: Start screen with UI
- **PlayScene**: Main game with physics

### 2. Physics Engine
```javascript
// Just enable physics - no manual calculations!
this.bird = this.physics.add.sprite(x, y, 'bird');
this.bird.setGravityY(300);
this.bird.setVelocityY(-200); // Jump!
```
Compare to vanilla JS where we had to:
- Manually calculate gravity every frame
- Manually update position
- Manually check boundaries

### 3. Collision Detection
```javascript
// One line for collision!
this.physics.add.collider(bird, ground, callback);
this.physics.add.overlap(bird, pipes, callback);
```
Compare to vanilla JS where we wrote AABB detection manually!

### 4. Input Handling
```javascript
// Automatic keyboard + mouse support
this.input.on('pointerdown', this.jump, this);
this.input.keyboard.on('keydown-SPACE', this.jump, this);
```

### 5. Animations & Tweens
```javascript
// Smooth animations without manual interpolation
this.tweens.add({
    targets: this.bird,
    angle: 45,
    duration: 300
});
```

### 6. Groups & Object Pooling
```javascript
// Manage multiple objects easily
this.pipes = this.physics.add.group();
this.pipes.create(x, y, 'pipe');
```

## 🔧 Configuration

Easy difficulty settings at the top of `game.js`:

```javascript
const CONFIG = {
    GRAVITY: 300,          // Lower = floatier
    JUMP_VELOCITY: -200,   // Higher negative = stronger jump
    PIPE_SPEED: 100,       // Lower = slower pipes
    PIPE_SPAWN_DELAY: 2500,// Higher = more time between pipes
    PIPE_GAP: 160          // Higher = bigger holes
};
```

## 🎯 Exercises for Learning

### Beginner
1. **Change Colors**: Modify the `0xFFD700` (gold) in BootScene to change bird color
2. **Adjust Difficulty**: Change CONFIG values
3. **Debug Mode**: In game config, set `debug: true` to see hitboxes

### Intermediate
1. **Add Sound**: Use `this.sound.play('jump')` (add to BootScene preload)
2. **Animations**: Make the bird flap wings using `this.anims.create()`
3. **High Score**: Display best score on menu screen

### Advanced
1. **Mobile Controls**: Add swipe detection
2. **Power-ups**: Add coins that give extra points
3. **Day/Night Cycle**: Change background color over time
4. **Multiple Levels**: Increase speed every 10 points

## 🆚 Phaser vs Vanilla JS

| Feature | Vanilla JS | Phaser 3 |
|---------|------------|----------|
| **Physics** | Manual calculations | Built-in Arcade Physics |
| **Collision** | Custom AABB code | One-line setup |
| **Rendering** | Canvas API calls | Automatic |
| **Animation** | Manual interpolation | Built-in tweens |
| **Input** | Event listeners | Unified input system |
| **Game Loop** | requestAnimationFrame | Built-in update() |
| **Asset Loading** | Manual | Preloader system |
| **Code Lines** | ~500 lines | ~200 lines |

## 📖 Phaser Resources

- **Official Site**: https://phaser.io
- **Documentation**: https://photonstorm.github.io/phaser3-docs/
- **Examples**: https://labs.phaser.io
- **Discord**: https://phaser.io/community/discord

## 🧪 Debug Features

Set `debug: true` in the physics config to see:
- Collision boxes (green outlines)
- Velocity vectors (yellow lines)
- Physics bodies

Great for understanding hit detection!

## 💡 Why Phaser?

1. **Industry Standard**: Used by thousands of professional games
2. **Performance**: Optimized WebGL rendering
3. **Cross-Platform**: Web, mobile, desktop (via Electron)
4. **No Build Tools**: Works with just a text editor
5. **Great Community**: Active forums and Discord

---

**Happy Game Development!** 🚀
