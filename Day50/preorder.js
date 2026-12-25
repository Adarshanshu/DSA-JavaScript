// 144. Binary Tree Preorder Traversal

// Given the root of a binary tree, return the preorder traversal of its nodes' values.

 

// Example 1:

// Input: root = [1,null,2,3]

// Output: [1,2,3]



// Example 2:

// Input: root = [1,2,3,4,5,null,8,null,null,6,7,9]

// Output: [1,2,4,5,6,7,3,8,9]



// Example 3:

// Input: root = []

// Output: []



// Example 4:

// Input: root = [1]

// Output: [1]


class TreeNode{
    constructor(val){
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

function Solution(root){
    let result = [];
    function find(root){
        if(root===null){
            return
        }
        result.push(root.val);
        find(root.left);
        find(root.right)
    }
    find(root);
    return result;
}


let root = new TreeNode(1);

root.left = new TreeNode(2);
root.right = new TreeNode(3);

root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

root.right.left = new TreeNode(6);
root.right.right = new TreeNode(7);


console.log(Solution(root));