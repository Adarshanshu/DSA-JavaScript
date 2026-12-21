// 92. Reverse Linked List II

// Given the head of a singly linked list and two integers left and right where left <= right, reverse the nodes of the list from position left to position right, and return the reversed list.

 

// Example 1:


// Input: head = [1,2,3,4,5], left = 2, right = 4
// Output: [1,4,3,2,5]


// Example 2:

// Input: head = [5], left = 1, right = 1
// Output: [5]


class ListNode{
    constructor(val,next=null){
        this.val = val;
        this.next = next;
    }
}


function Solution(head){
    let dummy = new ListNode(0);
    dummy.next = head;
    let beforeLeft = dummy;
    for(let i=1;i<left;i++){
        beforeLeft = beforeLeft.next;
    }
    let current = beforeLeft.next;

    for(let i=0;i<right-left;i++){
        let nextNode = current.next;
        current.next = nextNode.next;
        nextNode.next = beforeLeft.next;
        beforeLeft.next = nextNode;
    }
    return dummy.next;
}

let head = new ListNode(1);
head.next = new ListNode(2);
head.next.next = new ListNode(3);
head.next.next.next = new ListNode(4);
head.next.next.next.next = new ListNode(5);
let left = 2, right = 4;

console.log(Solution(head));