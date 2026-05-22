/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GameSettings, HighScoreEntry } from '../types';
import { audioSynth } from '../utils/audio';

interface GameCanvasProps {
  settings: GameSettings;
  onScoreChange: (player: number, cpu: number) => void;
  isSidebarOpen: boolean;
}

// Retro Game Physical Constants
const TABLE_WIDTH = 44;
const TABLE_HEIGHT = 28;
const TABLE_DEPTH = 85;
const BALL_RADIUS = 0.9;
const PADDLE_RADIUS = 3.6;
const BASE_Z_SPEED = 0.72;

interface Particle {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  life: number; // 0 to 1
  decay: number;
}

export default function GameCanvas({
  settings,
  onScoreChange,
  isSidebarOpen
}: GameCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playStateRef = useRef({
    playerScore: 0,
    cpuScore: 0,
    gameRunning: false,
    isPaused: false,
    ballSpeed: new THREE.Vector3(0, 0, 0),
    mousePos: new THREE.Vector2(0, 0),
    cameraShakeIntensity: 0,
  });

  const [scores, setScores] = useState({ player: 0, cpu: 0 });
  const [gameState, setGameState] = useState<'splash' | 'playing' | 'gameover'>('splash');
  const [winnerText, setWinnerText] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [hasSavedScore, setHasSavedScore] = useState(false);

  // Refs for hot swapping inside standard Three.js render ticks
  const settingsRef = useRef(settings);
  useEffect(() => {
    settingsRef.current = settings;
    audioSynth.setMuted(!settings.soundEnabled);
  }, [settings]);

  // Three.js References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const ballRef = useRef<THREE.Mesh | null>(null);
  const playerPaddleRef = useRef<THREE.Group | null>(null);
  const aiPaddleRef = useRef<THREE.Group | null>(null);
  const tableRef = useRef<THREE.Mesh | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameId = useRef<number | null>(null);

  // Score reset
  const resetGameSession = () => {
    playStateRef.current.playerScore = 0;
    playStateRef.current.cpuScore = 0;
    setScores({ player: 0, cpu: 0 });
    onScoreChange(0, 0);
    setHasSavedScore(false);
    setPlayerName('');
    setGameState('playing');
    playStateRef.current.gameRunning = true;
    playStateRef.current.isPaused = false;
    resetBallPosition(1); // Serve to player
  };

  const resetBallPosition = (serveDir: number) => {
    if (!ballRef.current) return;
    ballRef.current.position.set(0, TABLE_HEIGHT / 2, 0);

    // Randomize speeds
    let zSpeed = serveDir * BASE_Z_SPEED;
    if (settingsRef.current.difficulty === 'hard') zSpeed *= 1.2;
    if (settingsRef.current.difficulty === 'nightmare') zSpeed *= 1.35;

    playStateRef.current.ballSpeed.set(
      (Math.random() - 0.5) * 0.35,
      (Math.random() - 0.5) * 0.22,
      zSpeed
    );
  };

  // Sound Synth Module Proxy and helper
  const playRetroSound = (theme: 'bounce' | 'playerHit' | 'cpuHit' | 'playerScore' | 'cpuScore' | 'victory' | 'failure') => {
    if (!settingsRef.current.soundEnabled) return;
    switch (theme) {
      case 'bounce': audioSynth.playBounce(); break;
      case 'playerHit': audioSynth.playPlayerHit(); break;
      case 'cpuHit': audioSynth.playCpuHit(); break;
      case 'playerScore': audioSynth.playPlayerScore(); break;
      case 'cpuScore': audioSynth.playCpuScore(); break;
      case 'victory': audioSynth.playVictory(); break;
      case 'failure': audioSynth.playFailure(); break;
    }
  };

  // Spark Particle Burst Generator
  const triggerParticleBurst = (pos: THREE.Vector3, color: number = 0xffffff, count: number = 10) => {
    if (!sceneRef.current) return;

    for (let i = 0; i < count; i++) {
      // Small pixel cubes
      const geom = new THREE.BoxGeometry(0.35, 0.35, 0.35);
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 });
      const mesh = new THREE.Mesh(geom, mat);
      
      mesh.position.copy(pos);
      sceneRef.current.add(mesh);

      const velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.3) * 0.7,
        (Math.random() - 0.5) * 0.8
      );

      particlesRef.current.push({
        mesh,
        velocity,
        life: 1.0,
        decay: 0.02 + Math.random() * 0.035
      });
    }
  };

  // Trigger Score Action
  const triggerScoreOffset = (winner: 'player' | 'cpu') => {
    const playState = playStateRef.current;
    playState.isPaused = true;
    playState.cameraShakeIntensity = 0.8; // intense impact camera shake

    // Trigger visual explosions around the boundaries
    if (ballRef.current) {
      triggerParticleBurst(ballRef.current.position, winner === 'player' ? 0x72ff70 : 0xff3b30, 28);
    }

    if (winner === 'player') {
      playState.playerScore++;
      setScores((prev) => ({ ...prev, player: playState.playerScore }));
      onScoreChange(playState.playerScore, playState.cpuScore);
      playRetroSound('playerScore');
    } else {
      playState.cpuScore++;
      setScores((prev) => ({ ...prev, cpu: playState.cpuScore }));
      onScoreChange(playState.playerScore, playState.cpuScore);
      playRetroSound('cpuScore');
    }

    // Check match termination criteria
    if (playState.playerScore >= settingsRef.current.winningScore) {
      setTimeout(() => {
        setGameState('gameover');
        setWinnerText('VICTORY // OS_UPLOAD');
        playState.gameRunning = false;
        playRetroSound('victory');
      }, 700);
      return;
    } else if (playState.cpuScore >= settingsRef.current.winningScore) {
      setTimeout(() => {
        setGameState('gameover');
        setWinnerText('SYSTEM CORE FAILURE');
        playState.gameRunning = false;
        playRetroSound('failure');
      }, 700);
      return;
    }

    // Standard pause transition
    setTimeout(() => {
      playState.isPaused = false;
      resetBallPosition(winner === 'player' ? -1 : 1);
    }, 1300);
  };

  // Input listeners
  const handlePointerMove = (clientX: number, clientY: number) => {
    if (!containerRef.current || !playStateRef.current.gameRunning || playStateRef.current.isPaused) return;

    const rect = containerRef.current.getBoundingClientRect();
    const normalizedX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const normalizedY = -((clientY - rect.top) / rect.height) * 2 + 1;

    // Apply sensitivity scaling setting
    const scaleFactor = settingsRef.current.mouseSensitivity;
    
    playStateRef.current.mousePos.set(
      normalizedX * (TABLE_WIDTH / 1.5) * scaleFactor,
      Math.max(BALL_RADIUS + 1, (normalizedY * (TABLE_HEIGHT / 1.5) + (TABLE_HEIGHT / 2)) * scaleFactor)
    );
  };

  useEffect(() => {
    // Coordinate user window listeners
    const onMouseMove = (e: MouseEvent) => {
      handlePointerMove(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  // Three.js Core Initializer
  useEffect(() => {
    if (!containerRef.current) return;

    // Dimensions
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0e0e0e);
    sceneRef.current = scene;

    // 2. Camera perspective view
    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 1000);
    // Position directly behind player back
    camera.position.set(0, 7.5, (TABLE_DEPTH / 2) + 14);
    camera.lookAt(0, TABLE_HEIGHT / 3, -TABLE_DEPTH / 12);
    cameraRef.current = camera;

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    renderer.setSize(width, height);
    rendererRef.current = renderer;

    // Empty previous canvases
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(renderer.domElement);

    // 4. Ambient and Point Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.22);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1.1, 280);
    pointLight.position.set(0, TABLE_HEIGHT + 15, -10);
    scene.add(pointLight);

    // 5. Game Board Arena Table
    const tableGeom = new THREE.BoxGeometry(TABLE_WIDTH, 1, TABLE_DEPTH);
    const tableMat = new THREE.MeshPhongMaterial({
      color: 0x141414,
      emissive: 0x050505,
      shininess: 3,
    });
    const table = new THREE.Mesh(tableGeom, tableMat);
    table.position.y = -0.5;
    scene.add(table);
    tableRef.current = table;

    // Table wireframe border guides
    const edges = new THREE.EdgesGeometry(tableGeom);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 }));
    line.position.y = -0.5;
    scene.add(line);

    // High fidelity green outline borders to denote boundary lines
    const wallGeom = new THREE.BoxGeometry(0.3, TABLE_HEIGHT, TABLE_DEPTH);
    const wallMat = new THREE.MeshBasicMaterial({ color: 0x222222, transparent: true, opacity: 0.35 });
    
    const leftWall = new THREE.Mesh(wallGeom, wallMat);
    leftWall.position.set(-TABLE_WIDTH / 2, TABLE_HEIGHT / 2, 0);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(wallGeom, wallMat);
    rightWall.position.set(TABLE_WIDTH / 2, TABLE_HEIGHT / 2, 0);
    scene.add(rightWall);

    const wallEdgesL = new THREE.LineSegments(new THREE.EdgesGeometry(wallGeom), new THREE.LineBasicMaterial({ color: 0x444444 }));
    wallEdgesL.position.copy(leftWall.position);
    scene.add(wallEdgesL);

    const wallEdgesR = new THREE.LineSegments(new THREE.EdgesGeometry(wallGeom), new THREE.LineBasicMaterial({ color: 0x444444 }));
    wallEdgesR.position.copy(rightWall.position);
    scene.add(wallEdgesR);

    // Middle net guide
    const netGeom = new THREE.BoxGeometry(TABLE_WIDTH, TABLE_HEIGHT, 0.3);
    const netMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const net = new THREE.Mesh(netGeom, netMat);
    net.position.set(0, TABLE_HEIGHT / 2, 0);
    scene.add(net);

    // 6. Vector Ball (glowing box representation for authentic 8-bit crispness)
    const ballGeom = new THREE.BoxGeometry(BALL_RADIUS * 2, BALL_RADIUS * 2, BALL_RADIUS * 2);
    const ballMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const ball = new THREE.Mesh(ballGeom, ballMat);
    scene.add(ball);
    ballRef.current = ball;

    // 7. Table Tennis Rackets (Paddles)
    const bladeGeom = new THREE.CircleGeometry(PADDLE_RADIUS, 24);
    const playerFaceMat = new THREE.MeshBasicMaterial({
      color: 0xcc1100, // retro orange-red rubber face for player
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.82
    });
    const cpuFaceMat = new THREE.MeshBasicMaterial({
      color: 0x242424, // dark/black textured carbon composite sheet face for AI
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    });

    // Outer crisp vector rim
    const rimGeom = new THREE.RingGeometry(PADDLE_RADIUS - 0.35, PADDLE_RADIUS, 24);
    const rimMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.95
    });

    // Handle extending downwards
    const handleWidth = 0.95;
    const handleHeight = 3.6;
    const handleGeom = new THREE.PlaneGeometry(handleWidth, handleHeight);
    const handleMat = new THREE.MeshBasicMaterial({
      color: 0xd4a373, // elegant retro wood finish color
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9
    });

    // Grip trim
    const trimGeom = new THREE.PlaneGeometry(handleWidth + 0.15, 0.4);
    const trimMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide
    });

    // Build Player racket Group
    const playerPaddle = new THREE.Group();
    const playerBlade = new THREE.Mesh(bladeGeom, playerFaceMat);
    const playerRim = new THREE.Mesh(rimGeom, rimMat);
    const playerHandle = new THREE.Mesh(handleGeom, handleMat);
    playerHandle.position.y = -(PADDLE_RADIUS) - (handleHeight / 2) + 0.65;
    const playerTrim = new THREE.Mesh(trimGeom, trimMat);
    playerTrim.position.y = playerHandle.position.y + 1.1;

    playerPaddle.add(playerBlade);
    playerPaddle.add(playerRim);
    playerPaddle.add(playerHandle);
    playerPaddle.add(playerTrim);
    
    // Position the Group in 3D Space
    playerPaddle.position.set(0, TABLE_HEIGHT / 2, (TABLE_DEPTH / 2) - 2);
    scene.add(playerPaddle);
    playerPaddleRef.current = playerPaddle;

    // Build AI/CPU racket Group
    const aiPaddle = new THREE.Group();
    const aiBlade = new THREE.Mesh(bladeGeom, cpuFaceMat);
    const aiRim = new THREE.Mesh(rimGeom, rimMat);
    const aiHandle = new THREE.Mesh(handleGeom, handleMat);
    aiHandle.position.y = -(PADDLE_RADIUS) - (handleHeight / 2) + 0.65;
    const aiTrim = new THREE.Mesh(trimGeom, trimMat);
    aiTrim.position.y = aiHandle.position.y + 1.1;

    aiPaddle.add(aiBlade);
    aiPaddle.add(aiRim);
    aiPaddle.add(aiHandle);
    aiPaddle.add(aiTrim);

    aiPaddle.position.set(0, TABLE_HEIGHT / 2, -(TABLE_DEPTH / 2) + 2);
    scene.add(aiPaddle);
    aiPaddleRef.current = aiPaddle;

    // Init positions
    resetBallPosition(1);

    // Resize Observer for container
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries[0] || !cameraRef.current || !rendererRef.current) return;
      const { width: w, height: h } = entries[0].contentRect;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    });
    resizeObserver.observe(containerRef.current);

    // 8. Ticking Game Frame Loops
    const tick = () => {
      const playState = playStateRef.current;

      // Handle Camera shake impacts
      if (playState.cameraShakeIntensity > 0.01 && cameraRef.current) {
        cameraRef.current.position.x = (Math.random() - 0.5) * playState.cameraShakeIntensity;
        cameraRef.current.position.y = 7.5 + (Math.random() - 0.5) * playState.cameraShakeIntensity;
        cameraRef.current.position.z = (TABLE_DEPTH / 2) + 14 + (Math.random() - 0.5) * playState.cameraShakeIntensity;
        playState.cameraShakeIntensity *= 0.9; // decay
      } else if (cameraRef.current) {
        // Reset base position
        cameraRef.current.position.set(0, 7.5, (TABLE_DEPTH / 2) + 14);
      }

      // Handle particle processing inside frame tick
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.mesh.position.add(p.velocity);
        p.velocity.y -= 0.012; // slow drift downwards
        p.life -= p.decay;
        
        if (p.mesh.material instanceof THREE.Material) {
          p.mesh.material.opacity = p.life;
        }

        // Scale decay down
        p.mesh.scale.setScalar(p.life);

        if (p.life <= 0) {
          scene.remove(p.mesh);
          p.mesh.geometry.dispose();
          if (Array.isArray(p.mesh.material)) {
            p.mesh.material.forEach((m) => m.dispose());
          } else {
            p.mesh.material.dispose();
          }
          particles.splice(i, 1);
        }
      }

      // Action updates when playing
      const currentDiff = settingsRef.current.difficulty;
      if (playState.gameRunning && !playState.isPaused && ballRef.current && playerPaddleRef.current && aiPaddleRef.current) {
        const ball = ballRef.current;
        const playerPaddle = playerPaddleRef.current;
        const aiPaddle = aiPaddleRef.current;

        // A. Smooth ease player paddle translation toward current mouse coords
        playerPaddle.position.x += (playState.mousePos.x - playerPaddle.position.x) * 0.26;
        playerPaddle.position.y += (playState.mousePos.y - playerPaddle.position.y) * 0.26;

        // Lock to reasonable bounds inside wall tunnels
        playerPaddle.position.x = Math.max(-TABLE_WIDTH / 2 + PADDLE_RADIUS, Math.min(TABLE_WIDTH / 2 - PADDLE_RADIUS, playerPaddle.position.x));
        playerPaddle.position.y = Math.max(PADDLE_RADIUS, Math.min(TABLE_HEIGHT - PADDLE_RADIUS, playerPaddle.position.y));

        // B. CPU computer tracking coordination
        const targetX = ball.position.x;
        const targetY = ball.position.y;
        
        let aiCatchRate = 0.06; // Easy default
        if (currentDiff === 'medium') aiCatchRate = 0.09;
        if (currentDiff === 'hard') aiCatchRate = 0.14;
        if (currentDiff === 'nightmare') aiCatchRate = 0.23; // Extreme response

        aiPaddle.position.x += (targetX - aiPaddle.position.x) * aiCatchRate;
        aiPaddle.position.y += (targetY - aiPaddle.position.y) * aiCatchRate;

        // Lock CPU paddle bounds
        aiPaddle.position.x = Math.max(-TABLE_WIDTH / 2 + PADDLE_RADIUS, Math.min(TABLE_WIDTH / 2 - PADDLE_RADIUS, aiPaddle.position.x));
        aiPaddle.position.y = Math.max(PADDLE_RADIUS, Math.min(TABLE_HEIGHT - PADDLE_RADIUS, aiPaddle.position.y));

        // C. Vector Ball translation steps
        ball.position.add(playState.ballSpeed);

        // Fallback Clamping to absolutely prevent escaping side boundaries
        ball.position.x = Math.max(-TABLE_WIDTH / 2, Math.min(TABLE_WIDTH / 2, ball.position.x));
        ball.position.y = Math.max(0, Math.min(TABLE_HEIGHT, ball.position.y));

        // Tunnel boundary ceiling/floor collisions
        if (ball.position.y > TABLE_HEIGHT - BALL_RADIUS) {
          ball.position.y = TABLE_HEIGHT - BALL_RADIUS;
          playState.ballSpeed.y *= -1.0;
          playRetroSound('bounce');
          triggerParticleBurst(ball.position, 0xffffff, 4);
        } else if (ball.position.y < BALL_RADIUS) {
          ball.position.y = BALL_RADIUS;
          playState.ballSpeed.y *= -1.0;
          playRetroSound('bounce');
          triggerParticleBurst(ball.position, 0xffffff, 4);
        }

        // Side tunnels walls collisions
        if (Math.abs(ball.position.x) > (TABLE_WIDTH / 2) - BALL_RADIUS) {
          ball.position.x = Math.sign(ball.position.x) * ((TABLE_WIDTH / 2) - BALL_RADIUS);
          playState.ballSpeed.x *= -1.0;
          playRetroSound('bounce');
          triggerParticleBurst(ball.position, 0xffffff, 4);
        }

        // D. Paddle striking calculations
        const ballZ = ball.position.z;

        // Player Striking zone check
        const playerZHitZone = (TABLE_DEPTH / 2) - 2;
        if (ballZ >= playerZHitZone - BALL_RADIUS && ballZ <= playerZHitZone + BALL_RADIUS && playState.ballSpeed.z > 0) {
          const dx = ball.position.x - playerPaddle.position.x;
          const dy = ball.position.y - playerPaddle.position.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Hit!
          if (distance <= PADDLE_RADIUS + BALL_RADIUS + 0.3) {
            // Rebound ball speed
            playState.ballSpeed.z = -Math.abs(playState.ballSpeed.z) - 0.012; // slowly accelerate rather than fast
            
            // Add momentum/angles based on hit vectors
            playState.ballSpeed.x += dx * 0.12;
            playState.ballSpeed.y += dy * 0.12;

            playRetroSound('playerHit');
            triggerParticleBurst(ball.position, 0x72ff70, 12);
            playState.cameraShakeIntensity = 0.25; // camera hit kick
          }
        }

        // CPU Striking zone check
        const cpuZHitZone = -(TABLE_DEPTH / 2) + 2;
        if (ballZ <= cpuZHitZone + BALL_RADIUS && ballZ >= cpuZHitZone - BALL_RADIUS && playState.ballSpeed.z < 0) {
          const dx = ball.position.x - aiPaddle.position.x;
          const dy = ball.position.y - aiPaddle.position.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Hit!
          if (distance <= PADDLE_RADIUS + BALL_RADIUS + 0.3) {
            playState.ballSpeed.z = Math.abs(playState.ballSpeed.z) + 0.012;

            playState.ballSpeed.x += dx * 0.12;
            playState.ballSpeed.y += dy * 0.12;

            playRetroSound('cpuHit');
            triggerParticleBurst(ball.position, 0xff3b30, 12);
            playState.cameraShakeIntensity = 0.25;
          }
        }

        // E. Scoring checks (Immediate trigger once ball passes paddle plane)
        const scoreGateBoundary = (TABLE_DEPTH / 2) - 1.0;
        if (ball.position.z > scoreGateBoundary) {
          // Ball went past player: CPU points
          triggerScoreOffset('cpu');
        } else if (ball.position.z < -scoreGateBoundary) {
          // Ball went past CPU: Player points
          triggerScoreOffset('player');
        }

        // F. Dynamic perspective tracking camera option
        if (settingsRef.current.dynamicCamera && cameraRef.current) {
          // Camera subtly sways following ball position to increase 3D parallax
          const targetCamX = ball.position.x * 0.14;
          const targetCamY = 7.5 + (ball.position.y * 0.06);
          cameraRef.current.position.x += (targetCamX - cameraRef.current.position.x) * 0.04;
          cameraRef.current.position.y += (targetCamY - cameraRef.current.position.y) * 0.04;
          cameraRef.current.lookAt(ball.position.x * 0.34, TABLE_HEIGHT / 3.2, ball.position.z * 0.1);
        }
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }

      animationFrameId.current = requestAnimationFrame(tick);
    };

    tick();

    // Cleanup loop inputs
    return () => {
      resizeObserver.disconnect();
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }

      // Dispose scenes
      tableGeom.dispose();
      tableMat.dispose();
      wallGeom.dispose();
      wallMat.dispose();
      netGeom.dispose();
      netMat.dispose();
      ballGeom.dispose();
      ballMat.dispose();
      bladeGeom.dispose();
      playerFaceMat.dispose();
      cpuFaceMat.dispose();
      rimGeom.dispose();
      rimMat.dispose();
      handleGeom.dispose();
      handleMat.dispose();
      trimGeom.dispose();
      trimMat.dispose();

      // Clear particles
      particlesRef.current.forEach((p) => {
        scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        if (Array.isArray(p.mesh.material)) {
          p.mesh.material.forEach((m) => m.dispose());
        } else {
          p.mesh.material.dispose();
        }
      });
      particlesRef.current = [];

      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.dispose();
      }
    };
  }, []);

  // Save leader score registers
  const saveLeaderboardEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;

    const newEntry: HighScoreEntry = {
      id: Math.random().toString(),
      name: playerName.trim().toUpperCase(),
      playerScore: scores.player,
      cpuScore: scores.cpu,
      difficulty: settings.difficulty,
      date: new Date().toISOString().split('T')[0],
    };

    const raw = localStorage.getItem('pong3d_highscores');
    let scoresList: HighScoreEntry[] = [];
    if (raw) {
      try {
        scoresList = JSON.parse(raw);
      } catch (e) {
        scoresList = [];
      }
    }

    scoresList.push(newEntry);
    localStorage.setItem('pong3d_highscores', JSON.stringify(scoresList));
    setHasSavedScore(true);
  };

  return (
    <div className={`relative w-full max-w-[900px] aspect-[16/10] bg-black pixel-border overflow-hidden m-4 select-none ${settings.crtEnabled ? 'flicker-effect' : ''}`} id="game-viewport">
      
      {/* Three.js Canvas mounting point */}
      <div ref={containerRef} className="w-full h-full" id="canvas-container" />

      {/* Grid overlay for vintage visual density */}
      {settings.crtEnabled && (
        <>
          <div className="crt-overlay" />
          <div className="scanline-effect" />
        </>
      )}

      {/* Screen Game overlays */}

      {/* 1. Splash / Start Menu */}
      {gameState === 'splash' && (
        <div className="absolute inset-0 bg-black/85 z-20 flex flex-col items-center justify-center p-6 text-center" id="start-screen">
          <span className="font-courier text-[11px] text-secondary-fixed tracking-[0.3em] font-bold uppercase mb-2 animate-pulse">
            GL_ENGINE LOADED // SYSTEM READY
          </span>
          <h2 className="font-space text-4xl md:text-6xl font-black text-primary-retro mb-4 tracking-[0.2em] phosphor-active">
            PONG 3D
          </h2>
          <p className="max-w-md text-[11px] text-outline-retro leading-relaxed mb-8 font-mono">
            A real-time third-perspective vector simulation. Control your circular paddle by moving your pointer target. Bounce the ball past AI processors.
          </p>

          <button
            onClick={resetGameSession}
            className="w-full max-w-xs bg-transparent border-2 border-primary-retro text-primary-retro px-6 py-4 font-space font-bold hover:bg-primary-retro hover:text-background-retro transition-all cursor-pointer active:translate-x-[2px] active:translate-y-[2px]"
            id="start-btn"
          >
            INITIATE POV MATCH
          </button>
          <p className="mt-4 font-courier text-[10px] text-outline-retro tracking-widest uppercase">
            CONTROL MATRIX: MOUSE MOTION
          </p>
        </div>
      )}

      {/* 2. GAME OVER OVERLAY */}
      {gameState === 'gameover' && (
        <div className="absolute inset-0 bg-black/92 z-20 flex flex-col items-center justify-center p-6 text-center" id="game-over-screen">
          <span className="font-courier text-xs text-outline-retro tracking-widest uppercase mb-1">
            SESSION COMPLETED
          </span>
          <h2 className={`font-space text-3xl md:text-5xl font-black mb-6 tracking-normal uppercase ${scores.player >= settings.winningScore ? 'text-secondary-fixed phosphor-active' : 'text-tertiary-retro'}`} id="winner-text">
            {winnerText}
          </h2>

          <div className="bg-surface-container-lowest border border-surface-container-high p-4 w-full max-w-xs mb-6 font-mono text-xs space-y-1 text-left">
            <div className="flex justify-between">
              <span>ACCELERATION:</span>
              <span className="uppercase font-bold text-secondary-fixed">{settings.difficulty}</span>
            </div>
            <div className="flex justify-between border-t border-surface-container-highest pt-1 mt-1 font-bold">
              <span>FINAL RESOLVE:</span>
              <span>
                <span className="text-secondary-fixed">{scores.player}</span> - <span className="text-tertiary-retro">{scores.cpu}</span>
              </span>
            </div>
          </div>

          {!hasSavedScore ? (
            <form onSubmit={saveLeaderboardEntry} className="w-full max-w-xs space-y-3 mb-6">
              <span className="block text-[10px] text-outline-retro uppercase font-bold text-left">
                REGISTER MATCH ON LEADERS REGISTRY
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="ENTER TAG (E.G. PIL)"
                  maxLength={10}
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="flex-1 bg-surface-container text-primary-retro border border-primary-retro px-3 py-2 text-xs font-mono rounded-none uppercase focus:outline-none focus:border-secondary-fixed"
                  required
                />
                <button
                  type="submit"
                  className="px-4 bg-primary-retro text-background-retro text-xs font-bold uppercase hover:bg-secondary-fixed-dim"
                >
                  SAVE
                </button>
              </div>
            </form>
          ) : (
            <p className="text-xs text-secondary-fixed font-bold mb-6 uppercase tracking-wider">
              ✓ RECORD REGISTERED SUCCESSFULLY
            </p>
          )}

          <div className="flex gap-3 justify-center w-full max-w-xs">
            <button
              onClick={() => setGameState('splash')}
              className="flex-1 border border-surface-container-highest text-outline-retro hover:border-primary-retro hover:text-primary-retro py-3 text-xs font-bold uppercase transition-all"
            >
              Main Menu
            </button>
            <button
              onClick={resetGameSession}
              className="flex-1 bg-primary-retro text-background-retro hover:bg-secondary-fixed-dim py-3 text-xs font-bold uppercase transition-all"
              id="restart-btn"
            >
              REBOOT MATCH
            </button>
          </div>
        </div>
      )}

      {/* 3. Live HUD score display */}
      {gameState === 'playing' && (
        <div className="absolute top-6 inset-x-0 flex justify-around pointer-events-none z-10 font-space" id="score-hud">
          <div className="flex flex-col items-center">
            <span className="font-courier text-[9px] text-outline-retro tracking-widest uppercase mb-0.5">PLAYER</span>
            <div className={`text-4xl md:text-6xl font-black text-primary-retro opacity-45 transition-all select-none ${playStateRef.current.isPaused ? 'score-active opacity-100' : ''}`} id="p1-score-display">
              {scores.player}
            </div>
          </div>
          
          <div className="flex flex-col items-center justify-center">
            <div className="px-2 py-0.5 border border-surface-container text-[8px] text-outline-retro bg-black/60 font-mono">
              TARGET: {settings.winningScore}
            </div>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-courier text-[9px] text-outline-retro tracking-widest uppercase mb-0.5">CPU PROCESSOR</span>
            <div className={`text-4xl md:text-6xl font-black text-primary-retro opacity-45 transition-all select-none ${playStateRef.current.isPaused ? 'score-active opacity-100' : ''}`} id="ai-score-display">
              {scores.cpu}
            </div>
          </div>
        </div>
      )}

      {/* Sound active status watermark */}
      <div className="absolute bottom-4 left-4 pointer-events-none text-[8px] text-outline-retro/50 font-mono space-y-0.5">
        <div>AUDIO: {settings.soundEnabled ? 'SINE_OSC // OK' : 'MUTED'}</div>
        <div>FIELD_BOUNDS: {TABLE_WIDTH}x{TABLE_HEIGHT}</div>
      </div>
    </div>
  );
}
