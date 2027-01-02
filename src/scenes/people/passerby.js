import { CHARACTERS, dressUp } from '../../data/characters.js';
import { wear } from '../../data/dresses.js';
import { Person } from '../Person.js';

/** Somebody who walks past in the distance: the same body and walk as a customer, always drawn in the simple way. */
export class Passerby {
  constructor({ who, accessory, shirt, speed, dress }, material) {
    const character = CHARACTERS.find(({ name }) => name === who);
    this.person = new Person({ type: { accessory }, look: wear(dressUp(character, (shirts) => shirts[shirt]), dress) });
    this.root = this.person.root;
    this.person.setSimple(true, material);
    this.person.plain.mesh.castShadow = false;
    // The detailed parts were only a model for the simple version.
    this.person.parts.forEach((part) => part.removeFromParent());
    this.time = speed * 7;
    this.stride = 0;
    this.pose = { walk: 1, mood: speed > 1.2 ? 'okay' : 'happy' };
  }

  update(delta, distance) {
    this.time += delta;
    this.stride += (distance * 4.6) / this.person.height;
    // Everybody glances at the stall now and then.
    const glance = Math.sin(this.time * 0.6) > 0.55 ? 0.7 * Math.sign(Math.sin(this.root.rotation.y)) * -1 : 0;
    this.person.pose({ ...this.pose, time: this.time, stride: this.stride, look: [glance, 0] });
  }
}
