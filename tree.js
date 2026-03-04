import { Queue } from "./queue.js";
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

export class Tree {
    constructor(arr) {
        this.root = buildTree(arr);
    }
    #hasItem(node, value) {
        if (!node) {
            return false;
        }
        if (node.value == value) {
            return true;
        } else if (node.value > value) {
            return this.#hasItem(node.left, value);
        } else {
            return this.#hasItem(node.right, value);
        }
    }
    includes(value) {
        return this.#hasItem(this.root, value);
    }
    insert(value) {
        let currentNode = this.root;
        while (currentNode) {
            if (currentNode.value > value) {
                if (!currentNode.left) {
                    currentNode.left = new Node(value);
                    return;
                }
                currentNode = currentNode.left;
            } else if (currentNode.value < value) {
                if (!currentNode.right) {
                    currentNode.right = new Node(value);
                    return;
                }
                currentNode = currentNode.right;
            }
        }
    }
    #getSuccessor(node) {
        node = node.right;
        while (node && node.right) {
            node = node.right;
        }
        return node;
    }
    #deleteNode(node, value) {
        if (!node) {
            return null;
        }
        if (node.value == value) {
            if (!node.left) {
                return node.right;
            }
            if (!node.right) {
                return node.left;
            }
            let successor = this.#getSuccessor(node);
            node.value = successor.value;
            node.right = this.#deleteNode(node.right, successor.value);
        }
        if (node.value > value) {
            node.left = this.#deleteNode(node.left, value);
        } else if (node.value < value) {
            node.right = this.#deleteNode(node.right, value);
        }
        return node;
    }
    remove(value) {
        this.#deleteNode(this.root, value);
    }
    levelOrderForEach(callback) {
        if (!callback) {
            throw new Error("no function given");
        }
        let q = new Queue();
        q.push(this.root);
        while (!q.empty()) {
            let node = q.pop();
            if (!node) {
                continue;
            }
            callback(node.value);
            q.push(node.left);
            q.push(node.right);
        }
    }
    #inOrderDFS(callback, node) {
        if (!node) {
            return;
        }
        this.#inOrderDFS(callback, node.left);
        callback(node.value);
        this.#inOrderDFS(callback, node.right);
    }
    inOrderForEach(callback) {
        if (!callback) {
            throw new Error("no function given");
        }
        this.#inOrderDFS(callback, this.root);
    }

    #preOrderDFS(callback, node) {
        if (!node) {
            return;
        }
        callback(node.value);
        this.#inOrderDFS(callback, node.left);
        this.#inOrderDFS(callback, node.right);
    }
    preOrderForEach(callback) {
        if (!callback) {
            throw new Error("no function given");
        }
        this.#preOrderDFS(callback, this.root);
    }
    #postOrderDFS(callback, node) {
        if (!node) {
            return;
        }
        this.#inOrderDFS(callback, node.left);
        this.#inOrderDFS(callback, node.right);
        callback(node.value);
    }
    postOrderForEach(callback) {
        if (!callback) {
            throw new Error("no function given");
        }
        this.#postOrderDFS(callback, this.root);
    }
    depth(value) {
        let node = this.root;
        let height = 0;
        while (node) {
            if (node.value > value) {
                node = node.left;
            } else if (node.value < value) {
                node = node.right;
            } else {
                return height;
            }
            height++;
        }
    }
    #heightOfNode(node) {
        if (!node) {
            return 0;
        }
        const leftHeight = this.#heightOfNode(node.left);
        const rightHeight = this.#heightOfNode(node.right);
        return Math.max(leftHeight, rightHeight) + 1;
    }
    height(value) {
        let node = this.root;
        while (node) {
            if (node.value > value) {
                node = node.left;
            } else if (node.value < value) {
                node = node.right;
            } else {
                return this.#heightOfNode(node);
            }
        }
    }
    #subTreeIsBalanced(node) {
        if (!node) {
            return true;
        }
        const leftHeight = this.#heightOfNode(node.left);
        const rightHeight = this.#heightOfNode(node.right);
        if (Math.abs(leftHeight - rightHeight) > 1) {
            return false;
        }
        return (
            this.#subTreeIsBalanced(node.left) &&
            this.#subTreeIsBalanced(node.right)
        );
    }
    isBalanced() {
        return this.#subTreeIsBalanced(this.root);
    }
    rebalance() {
        let newArr = [];
        this.inOrderForEach((value) => {
            newArr.push(value);
        });
        this.root = buildTree(newArr);
    }
}

function buildTreeRec(arr, start, end) {
    if (start > end) {
        return null;
    }
    const length = end - start;
    const middleIndex = start + Math.floor(length / 2);
    let rootNode = new Node(arr[middleIndex]);
    let leftNode = buildTreeRec(arr, start, middleIndex - 1);
    let rightNode = buildTreeRec(arr, middleIndex + 1, end);
    rootNode.left = leftNode;
    rootNode.right = rightNode;
    return rootNode;
}

function buildTree(arr) {
    arr = arr.filter((item, index) => arr.indexOf(item) === index);
    arr.sort((a, b) => a - b);
    return buildTreeRec(arr, 0, arr.length - 1);
}

function prettyPrint(node, prefix = "", isLeft = true) {
    if (node === null || node === undefined) {
        return;
    }

    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
}

function driverScript() {
    let randomArr = [];
    for (let i = 0; i < 10; i++) {
        randomArr.push(Math.floor(Math.random() * 100));
    }
    let t = new Tree(randomArr);
    prettyPrint(t.root);

    console.log("is tree balanced?", t.isBalanced());

    let order = [];
    const addNodes = (value) => {
        order.push(value);
    };
    t.levelOrderForEach(addNodes);
    console.log("level order: ", order);
    order = [];
    t.preOrderForEach(addNodes);
    console.log("pre order: ", order);
    order = [];
    t.postOrderForEach(addNodes);
    console.log("post order: ", order);
    order = [];
    t.inOrderForEach(addNodes);
    console.log("in order: ", order);

    t.insert(150);
    t.insert(125);
    t.insert(160);
    t.insert(250);
    console.log("new tree: ");
    prettyPrint(t.root);
    console.log("is unbalanced: ", t.isBalanced());
    t.rebalance();
    console.log("after rebalance: ", t.isBalanced());
    prettyPrint();
}
driverScript();
