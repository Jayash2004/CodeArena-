const problemsData = [
  {
    id: 1,
    title: "Reverse an Array",
    difficulty: "Easy",
    description: `You are given an array of integers. Your task is to reverse the array by changing the positions of its elements. The first element should move to the last position, the second to the second last, and so on. The values of the elements must remain unchanged; only their order should be reversed. The solution should work efficiently for arrays of any size.`,
    examples: [
      {
        input: "[1, 2, 3, 4, 5]",
        output: "[5, 4, 3, 2, 1]"
      },
      {
        input: "[10, 20, 30]",
        output: "[30, 20, 10]"
      }
    ]
  },

  {
    id: 2,
    title: "Check Palindrome",
    difficulty: "Easy",
    description: `Given a string or a number, your task is to check whether it is a palindrome or not. A palindrome is a sequence that reads the same forward and backward. The program should compare characters from both ends and determine if the original input remains unchanged when reversed.`,
    examples: [
      {
        input: "madam",
        output: "Palindrome"
      },
      {
        input: "hello",
        output: "Not Palindrome"
      }
    ]
  },

  {
    id: 3,
    title: "Two Sum Problem",
    difficulty: "Easy",
    description: `You are given an array of integers and a target value. Your task is to find two distinct elements in the array whose sum is equal to the given target. Return the indices or the values of those two elements. Assume that exactly one valid solution exists.`,
    examples: [
      {
        input: "Array = [2, 7, 11, 15], Target = 9",
        output: "[2, 7]"
      },
      {
        input: "Array = [3, 4, 5, 6], Target = 10",
        output: "[4, 6]"
      }
    ]
  },

  {
    id: 4,
    title: "Binary Search",
    difficulty: "Easy",
    description: `Given a sorted array of integers and a target element, implement Binary Search to find the index of the target. Binary Search works by repeatedly dividing the search space in half. If the target is not present, return an appropriate message or index indicating failure.`,
    examples: [
      {
        input: "Array = [1, 3, 5, 7, 9], Target = 5",
        output: "Index = 2"
      },
      {
        input: "Array = [10, 20, 30, 40], Target = 25",
        output: "Not Found"
      }
    ]
  },

  {
    id: 5,
    title: "Merge Two Sorted Arrays",
    difficulty: "Easy",
    description: `You are given two sorted arrays of integers. Your task is to merge them into a single sorted array while maintaining the overall sorted order. The final array should contain all elements from both input arrays without modifying their individual values.`,
    examples: [
      {
        input: "A = [1, 3, 5], B = [2, 4, 6]",
        output: "[1, 2, 3, 4, 5, 6]"
      },
      {
        input: "A = [10, 20], B = [30, 40]",
        output: "[10, 20, 30, 40]"
      }
    ]
  },

  {
    id: 6,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    description: `Given a string, find the length of the longest substring that contains no repeating characters. The substring must be continuous, and characters should not repeat within it. This problem tests efficient string traversal and the use of sliding window techniques.`,
    examples: [
      {
        input: "abcabcbb",
        output: "3"
      },
      {
        input: "bbbbb",
        output: "1"
      }
    ]
  },

  {
    id: 7,
    title: "Valid Parentheses",
    difficulty: "Easy",
    description: `Given a string containing parentheses such as (), {}, and [], determine whether the input string is valid. A string is valid if every opening bracket has a corresponding closing bracket in the correct order. The solution should ensure proper nesting.`,
    examples: [
      {
        input: "()[]{}",
        output: "Valid"
      },
      {
        input: "(]",
        output: "Invalid"
      }
    ]
  },

  {
    id: 8,
    title: "Find GCD of Two Numbers",
    difficulty: "Easy",
    description: `You are given two positive integers. Your task is to find their Greatest Common Divisor (GCD). The GCD is the largest number that divides both integers without leaving a remainder. Implement an efficient approach such as the Euclidean Algorithm.`,
    examples: [
      {
        input: "12, 18",
        output: "6"
      },
      {
        input: "7, 13",
        output: "1"
      }
    ]
  },

  {
    id: 9,
    title: "Kadane's Algorithm",
    difficulty: "Medium",
    description: `Given an array of integers (both positive and negative), find the maximum sum of any contiguous subarray. Using Kadane’s Algorithm, the solution should efficiently compute the maximum possible sum without checking all subarrays explicitly.`,
    examples: [
      {
        input: "[-2, 1, -3, 4, -1, 2, 1]",
        output: "6"
      },
      {
        input: "[5, -2, 3, 4]",
        output: "10"
      }
    ]
  },

  {
    id: 10,
    title: "Longest Common Subsequence",
    difficulty: "Medium",
    description: `Given two strings, your task is to find the length of their Longest Common Subsequence (LCS). A subsequence is a sequence that appears in the same order but not necessarily continuously. This problem is commonly solved using dynamic programming.`,
    examples: [
      {
        input: `"abcde", "ace"`,
        output: "3"
      },
      {
        input: `"abc", "def"`,
        output: "0"
      }
    ]
  },
   
  {
    id: 11,
    title: "Find Maximum in Array",
    difficulty: "Easy",
    description: `You are given an array of integers. Your task is to find the maximum element present in the array. Traverse the array efficiently and compare values to determine the largest number without using built-in maximum functions.`,
    examples: [
      {
        input: "[1, 3, 7, 2, 5]",
        output: "7"
      },
      {
        input: "[-10, -3, -50, -1]",
        output: "-1"
      }
    ]
  },

  {
    id: 12,
    title: "Count Vowels in String",
    difficulty: "Easy",
    description: `Given a string, your task is to count the number of vowels present in it. Vowels include both uppercase and lowercase characters: a, e, i, o, and u. The program should scan each character and return the total count.`,
    examples: [
      {
        input: "hello",
        output: "2"
      },
      {
        input: "Education",
        output: "5"
      }
    ]
  },

  {
    id: 13,
    title: "Factorial of Number",
    difficulty: "Easy",
    description: `Given a non-negative integer, calculate its factorial. The factorial is the product of all positive integers less than or equal to that number. Implement the solution using either iterative or recursive approaches.`,
    examples: [
      {
        input: "5",
        output: "120"
      },
      {
        input: "0",
        output: "1"
      }
    ]
  },

  {
    id: 14,
    title: "Fibonacci Sequence",
    difficulty: "Easy",
    description: `Given a number N, generate the first N terms of the Fibonacci sequence. In this sequence, each number is the sum of the previous two numbers, starting from 0 and 1.`,
    examples: [
      {
        input: "5",
        output: "0 1 1 2 3"
      },
      {
        input: "7",
        output: "0 1 1 2 3 5 8"
      }
    ]
  },

  {
    id: 15,
    title: "Reverse a String",
    difficulty: "Easy",
    description: `You are given a string. Your task is to reverse the string by rearranging its characters in opposite order. Do not use built-in reverse functions.`,
    examples: [
      {
        input: "hello",
        output: "olleh"
      },
      {
        input: "coding",
        output: "gnidoc"
      }
    ]
  },

  {
    id: 16,
    title: "Sum of Array Elements",
    difficulty: "Easy",
    description: `Given an array of integers, calculate the sum of all its elements. Traverse through the array and add each element. The solution should work for both positive and negative numbers.`,
    examples: [
      {
        input: "[1, 2, 3, 4]",
        output: "10"
      },
      {
        input: "[-1, 5, 6]",
        output: "10"
      }
    ]
  },

  {
    id: 17,
    title: "Check Prime Number",
    difficulty: "Easy",
    description: `Given a positive integer, determine whether it is a prime number or not. A prime number is divisible only by 1 and itself. Efficiently check divisibility up to the square root of the number.`,
    examples: [
      {
        input: "7",
        output: "Prime"
      },
      {
        input: "9",
        output: "Not Prime"
      }
    ]
  },

  {
    id: 18,
    title: "Rotate Array",
    difficulty: "Medium",
    description: `Given an array and a value K, rotate the array to the right by K positions. Rotation should shift elements circularly. Handle cases where K is greater than the array size.`,
    examples: [
      {
        input: "Array = [1, 2, 3, 4, 5], K = 2",
        output: "[4, 5, 1, 2, 3]"
      },
      {
        input: "Array = [10, 20, 30], K = 1",
        output: "[30, 10, 20]"
      }
    ]
  },

  {
    id: 19,
    title: "Remove Duplicates from Array",
    difficulty: "Easy",
    description: `Given an array of integers, remove all duplicate elements and return an array containing only unique values. The order of elements should be preserved.`,
    examples: [
      {
        input: "[1, 2, 2, 3, 4, 4]",
        output: "[1, 2, 3, 4]"
      },
      {
        input: "[5, 5, 5, 5]",
        output: "[5]"
      }
    ]
  },

  {
    id: 20,
    title: "Stack Implementation",
    difficulty: "Medium",
    description: `Implement a stack data structure using arrays or linked lists. Your stack should support basic operations such as push, pop, peek, and check whether the stack is empty. Follow the Last In First Out (LIFO) principle.`,
    examples: [
      { input: "Push(10), Push(20), Pop()", output: "20" },
      { input: "Push(5), Peek()", output: "5" }
    ]
  },
  {
    id: 21,
    title: "Queue Implementation",
    difficulty: "Medium",
    description: `Implement a queue data structure using arrays or linked lists. The queue should support operations such as enqueue, dequeue, peek, and check if the queue is empty. Follow the First In First Out (FIFO) principle.`,
    examples: [
      { input: "Enqueue(10), Enqueue(20), Dequeue()", output: "10" },
      { input: "Enqueue(5), Peek()", output: "5" }
    ]
  },
  {
    id: 22,
    title: "Minimum in Rotated Sorted Array",
    difficulty: "Medium",
    description: `Given a rotated sorted array of unique integers, find the minimum element in the array. The original array was sorted in ascending order before rotation. Implement an efficient solution with logarithmic time complexity.`,
    examples: [
      { input: "[4, 5, 6, 7, 0, 1, 2]", output: "0" },
      { input: "[3, 4, 5, 1, 2]", output: "1" }
    ]
  },
  {
    id: 23,
    title: "Balanced Brackets",
    difficulty: "Easy",
    description: `Given a string containing different types of brackets such as (), {}, and [], determine whether the brackets are balanced. A string is balanced if every opening bracket has a corresponding closing bracket in the correct order and nesting.`,
    examples: [
      { input: "{[()]}", output: "Balanced" },
      { input: "{[(])}", output: "Not Balanced" }
    ]
  },
  {
    id: 24,
    title: "Power of a Number",
    difficulty: "Easy",
    description: `Given two integers, a base number and an exponent, your task is to calculate the power of the number. The result should be obtained by multiplying the base by itself exponent times. Do not use built-in power functions.`,
    examples: [
      { input: "Base = 2, Exponent = 3", output: "8" },
      { input: "Base = 5, Exponent = 0", output: "1" }
    ]
  },
  {
    id: 25,
    title: "Longest Increasing Subsequence",
    difficulty: "Hard",
    description: `Given an array of integers, find the length of the Longest Increasing Subsequence (LIS). A subsequence is increasing if the elements are in strictly increasing order but not necessarily contiguous. Use dynamic programming or binary search.`,
    examples: [
      { input: "[10, 9, 2, 5, 3, 7, 101, 18]", output: "4" },
      { input: "[0, 1, 0, 3, 2, 3]", output: "4" }
    ]
  },
  {
    id: 26,
    title: "Matrix Transpose",
    difficulty: "Easy",
    description: `Given a matrix of integers, your task is to find its transpose. The transpose of a matrix is obtained by converting rows into columns and columns into rows. The dimensions should be adjusted accordingly.`,
    examples: [
      { input: "1 2 3 / 4 5 6", output: "1 4 / 2 5 / 3 6" },
      { input: "1 4 / 8 9", output: "1 8 / 4 9" }
    ]
  },
  {
    id: 27,
    title: "Find Second Largest",
    difficulty: "Easy",
    description: `Given an array of integers, find the second largest element. The array may contain duplicate values. Ensure the second largest value is distinct from the largest element and handle edge cases carefully.`,
    examples: [
      { input: "[10, 5, 20, 8]", output: "10" },
      { input: "[7, 7, 7, 3]", output: "3" }
    ]
  },
  {
    id: 28,
    title: "String Palindrome Check",
    difficulty: "Easy",
    description: `Determine whether a string is a palindrome. The comparison should be case-sensitive, and all characters must be checked in their original order without ignoring spaces or symbols.`,
    examples: [
      { input: "level", output: "Palindrome" },
      { input: "world", output: "Not Palindrome" }
    ]
  },
  {
    id: 29,
    title: "Sum of Digits",
    difficulty: "Easy",
    description: `Given a non-negative integer, calculate the sum of its digits. Extract each digit from the number, add them together, and return the final sum. Should work for numbers of any length.`,
    examples: [
      { input: "1234", output: "10" },
      { input: "908", output: "17" }
    ]
  },
  {
    id: 30,
    title: "Binary to Decimal Conversion",
    difficulty: "Easy",
    description: `Given a binary number as input, convert it into its decimal equivalent. Process each bit according to its positional value and compute the final decimal number.`,
    examples: [
      { input: "1010", output: "10" },
      { input: "1111", output: "15" }
    ]
  }
];

export default problemsData;
