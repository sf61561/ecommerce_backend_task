import { buildTree } from './build_tree.js';

export default class dfs {
    static async dfsIterative(roots) {
        const stack = [...roots].reverse().map(n => ({ node: n, depth: 0 }));
        const result = [];

        while (stack.length > 0) {
            const { node, depth } = stack.pop();
            result.push({ ...node, depth });
            for (let i = node.children.length - 1; i >= 0; i--) {
            stack.push({ node: node.children[i], depth: depth + 1 });
            }
        }

        return result;
    }
    static getresult = (categories) => {
        let tree = buildTree(categories);
        let result = dfs.dfsIterative(tree);
        return result;
    }
}
