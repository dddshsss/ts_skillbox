class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }

    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }

    size(): number {
        return this.items.length;
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }
}

class HanoiTower<T = number> {
    private rods: Record<string, Stack<T>>;

    constructor(
        private fromRod: string = "First",
        private toRod: string = "Second",
        private auxRod: string = "Third"
    ) {
        this.rods = {
            [fromRod]: new Stack<T>(),
            [toRod]: new Stack<T>(),
            [auxRod]: new Stack<T>(),
        };
    }

    addDisks(disks: T[]): void {
        disks.forEach(disk => this.rods[this.fromRod].push(disk));
    }

    solve(): void {
        const totalDisks = this.rods[this.fromRod].size();
        this.move(totalDisks, this.fromRod, this.toRod, this.auxRod);
    }

    private move(n: number, from: string, to: string, aux: string): void {
        if (n === 0) return;

        this.move(n - 1, from, aux, to);

        const disk = this.rods[from].pop()!;
        this.rods[to].push(disk);
        console.log(`Переместить диск ${disk} с ${from} на ${to}`);

        this.move(n - 1, aux, to, from);
    }
}

// Примеры использования
const hanoiNumber = new HanoiTower();
hanoiNumber.addDisks([3, 2, 1]);
hanoiNumber.solve();

const hanoiString = new HanoiTower('A', 'C', 'B');
hanoiString.addDisks(["C", "B", "A"]);
hanoiString.solve();
