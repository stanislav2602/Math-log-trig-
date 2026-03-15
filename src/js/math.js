export default class MathCharacter {
    constructor() {
        this.baseAttack = 100;
        this.baseDistance = 1;
    }

    get stoned() {
        return this.baseStoned;
    }

    set stoned(value) {
        this.baseStoned = value;
    }

    get attack() {
        let attack = this.baseAttack * (1 - (this.baseDistance - 1) * 0.1);
        if (this.baseStoned) {
            attack -= Math.log2(this.baseDistance) *5;
        }
        return attack;
    }

    set attack(value) {
        this.baseAttack = value;
    }
}