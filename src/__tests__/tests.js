import Magician from "../js/magician";
import Daemon from "../js/daemon";

test('Magician attack', () => {
    const magician = new Magician();
    expect(magician.attack).toBe(100);
});

test('Magician set attack', () => {
    const magician = new Magician();
    magician.attack = 150;
    expect(magician.attack).toBe(150);
});

test('Magician stoned', () => {
    const magician = new Magician();
    magician.stoned = true;
    expect(magician.stoned).toBe(true);
});

test('Magician attack with stoned and distance', () => {
    const magician = new Magician();
    magician.baseDistance = 2;
    magician.stoned = true;
    expect(magician.attack).toBe(85);
});

test('Daemon attack', () => {
    const daemon = new Daemon();
    expect(daemon.attack).toBe(100);
});

test('Daemon set attack', () => {
    const daemon = new Daemon();
    daemon.attack = 150;
    expect(daemon.attack).toBe(150);
});

test('Daemon stoned', () => {
    const daemon = new Daemon();
    daemon.stoned = true;
    expect(daemon.stoned).toBe(true);
});

test('Daemon attack with stoned and distance', () => {
    const daemon = new Daemon();
    daemon.baseDistance = 3;
    daemon.stoned = true;
    expect(daemon.attack).toBe(72.07518749639422);
});