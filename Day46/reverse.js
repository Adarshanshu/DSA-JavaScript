// 206. Reverse Linked List

// Given the head of a singly linked list, reverse the list, and return the reversed list.

 

// Example 1:

// Input: head = [1,2,3,4,5]
// Output: [5,4,3,2,1]

class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function Solution(head){
    let prev = null;
    let current = head;

    while(current!==null){
        let nextNode = current.next;
        current.next = prev;
        prev = current;
        current = nextNode;
    }
    return prev;
}


let head = new ListNode(1);
head.next = new ListNode(2);
head.next.next = new ListNode(3);
head.next.next.next = new ListNode(4);
head.next.next.next.next = new ListNode(5);

console.log(Solution(head));
