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
    includes(value) {
        let q = new Queue();
        q.push(this.root);
        while (!q.empty()) {
            let node = q.pop();
            if (!node) {
                continue;
            }
            if (node.left) {
                if (node.left.value == value) {
                    return true;
                }
                q.push(node.left);
            }
            if (node.right) {
                if (node.right.value == value) {
                    return true;
                }
                q.push(node.right);
            }
        }
        return false;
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

const t = new Tree([6, 3, 8, 32, 6, 1, 6, 8, 4, 3, 5, 3, 2, 8, 9, 4, 5, 6]);
prettyPrint(t.root);
console.log(t.includes(13));
