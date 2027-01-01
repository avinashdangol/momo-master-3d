import { describe, expect, it } from 'vitest';
import { GRAVITY, Pendulum, Physics, throwSpeed } from '../../src/physics/Physics.js';

const still = { x: 0, y: 0, z: 0 };
const run = (physics, seconds, fps = 60) => { for (let i = 0; i < seconds * fps; i++) physics.update(1 / fps); };

describe('physics', () => {
  it('a thrown piece arrives where it was aimed', () => {
    const physics = new Physics(() => -10);
    const from = { x: -2, y: 1.2, z: 0 }, to = { x: 1, y: 1.4, z: 0.5 };
    const body = physics.add({ position: from, velocity: throwSpeed(from, to, 0.6), radius: 0.05, life: 5 });
    run(physics, 0.6);
    for (const axis of ['x', 'y', 'z']) expect(Math.abs(body.position[axis] - to[axis])).toBeLessThan(0.05);
  });

  it('falling things bounce lower every time and come to rest on the floor', () => {
    const physics = new Physics(() => 1);
    const body = physics.add({ position: { x: 0, y: 2, z: 0 }, velocity: { x: 0.5, y: 0, z: 0 }, radius: 0.05, bounce: 0.5, life: 20 });
    let highest = 0;
    run(physics, 0.7);
    for (let i = 0; i < 60; i++) { run(physics, 1 / 60); highest = Math.max(highest, body.position.y); }
    expect(highest).toBeGreaterThan(1.1);
    expect(highest).toBeLessThan(1.6);
    run(physics, 8);
    expect(body.position.y).toBeCloseTo(1.05, 2);
    expect(Math.hypot(body.velocity.x, body.velocity.y, body.velocity.z)).toBeLessThan(0.01);
  });

  it('pieces stay in the bowl and do not sit inside each other', () => {
    const physics = new Physics(() => 1), bowl = { x: 0, y: 1.48, z: 0, radius: 0.46 };
    const bodies = Array.from({ length: 9 }, (_, i) => physics.add({
      position: { x: (i % 3) * 0.05, y: 1.5 + i * 0.03, z: i * 0.01 }, velocity: { x: 0.6, y: -1, z: 0.2 }, radius: 0.045, life: 30, bowl,
    }));
    run(physics, 5);
    bodies.forEach(({ position }, i) => {
      expect(Math.hypot(position.x, position.y - bowl.y, position.z)).toBeLessThan(bowl.radius - 0.03);
      expect(position.y).toBeLessThan(1.3);
      for (const other of bodies.slice(i + 1)) {
        expect(Math.hypot(position.x - other.position.x, position.y - other.position.y, position.z - other.position.z)).toBeGreaterThan(0.07);
      }
    });
  });

  it('gives the same result at 30 and 120 frames a second, and ends', () => {
    const [slow, fast] = [30, 120].map((fps) => {
      const physics = new Physics();
      const body = physics.add({ position: { x: 0, y: 1, z: 0 }, velocity: { x: 1, y: 1, z: 0 }, radius: 0.05, life: 2 });
      run(physics, 1.5, fps);
      const x = body.position.x;
      run(physics, 1, fps);
      expect(physics.busy).toBe(false);
      return x;
    });
    expect(slow).toBeCloseTo(fast, 1);
  });

  it('waits for its delay, and stands still while the game is paused', () => {
    const physics = new Physics();
    const body = physics.add({ position: { x: 0, y: 1, z: 0 }, velocity: still, radius: 0.05, delay: 0.5 });
    run(physics, 0.4);
    physics.update(0);
    expect(body.position.y).toBe(1);
  });
});

describe('hanging lamps', () => {
  it('swing at the speed of a real pendulum and calm down', () => {
    const lamp = new Pendulum(0.42);
    lamp.angle = 0.2;
    let crossings = 0, last = lamp.angle;
    for (let i = 0; i < 240; i++) {
      lamp.update(1 / 60);
      if (Math.sign(lamp.angle) !== Math.sign(last)) crossings++;
      last = lamp.angle;
    }
    expect(crossings / 2 / 4).toBeCloseTo(Math.sqrt(GRAVITY / 0.42) / (2 * Math.PI), 0);
    for (let i = 0; i < 1500; i++) lamp.update(1 / 60);
    expect(Math.abs(lamp.angle)).toBeLessThan(0.01);
  });

  it('move away from the wind but never turn over', () => {
    const lamp = new Pendulum(0.42);
    for (let i = 0; i < 120; i++) lamp.update(1 / 60, 5);
    expect(lamp.angle).toBeGreaterThan(0);
    expect(lamp.angle).toBeLessThan(1.5);
  });
});
