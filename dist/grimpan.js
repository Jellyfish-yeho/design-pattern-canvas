const GRIMPAN_CONSRUCTOR_SYMBOL = Symbol()
Symbol('abc') === Symbol('abc') //false

class Grimpan {
    static instance;
    constructor(canvas, symbol) {
        if(symbol !== GRIMPAN_CONSRUCTOR_SYMBOL){
            throw new Error("new를 통해 호출할 수 없습니다.")
        }
        if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
            throw new Error("canvas 엘리먼트를 입력하세요.");
        }
    }
    initialize() { }
    initializeMenu() { }
    static getInstance() {
        if (!this.instance) {
            this.instance = new Grimpan(document.querySelector("canvas"), GRIMPAN_CONSRUCTOR_SYMBOL);
        }
        return this.instance;
    }
}
export default Grimpan;
//# sourceMappingURL=grimpan.js.map