export class Queue {
    constructor() {
        this.arr = [];
        this.size = 0;
    }
    push(item) {
        this.arr[this.size] = item;
        this.size++;
    }
    pop() {
        const item = this.arr[this.size - 1];
        this.arr[this.size - 1] = null;
        this.size--;
        return item;
    }
    empty() {
        return this.size == 0;
    }
}
