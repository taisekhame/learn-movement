import { Lesson, Starter } from "./types";

export const mockLessons: Lesson[] = [
  {
    id: "hello-move",
    title: "Hello Move",
    description: "Your first steps in the Move language. Learn the basic syntax and structure of a Move module.",
    difficulty: "Beginner",
    duration: "15 min",
    content: `
# Hello Move

Welcome to your first Move lesson! In this tutorial, we'll write a simple "Hello World" style module.

## What is Move?

Move is a programmable platform for blockchains. It is safe, verifiable, and designed for smart contracts.

## The Module Structure

A Move module is defined with the \`module\` keyword.

\`\`\`move
module 0x1::HelloWorld {
    use std::string;
    use std::debug;

    public fun hello() {
        let msg = string::utf8(b"Hello, Move!");
        debug::print(&msg);
    }
}
\`\`\`

## Key Concepts

1. **Address**: Modules are published to an address (e.g., \`0x1\`).
2. **Functions**: \`public fun\` defines a function that can be called from outside.
3. **Strings**: Move has a standard library for string handling.

Try editing the code in the editor to the right!
    `
  },
  {
    id: "basic-coin",
    title: "Create a Coin",
    description: "Learn how to implement a basic fungible token (Coin) standard in Move.",
    difficulty: "Intermediate",
    duration: "30 min",
    content: `
# Create a Basic Coin

In this lesson, we will explore how to create a fungible token.

## The Coin Module

Move's resource model makes creating digital assets intuitive.

\`\`\`move
module 0x1::MyCoin {
    struct Coin has key, store {
        value: u64
    }

    public fun mint(amount: u64): Coin {
        Coin { value: amount }
    }

    public fun value(c: &Coin): u64 {
        c.value
    }

    public fun burn(c: Coin) {
        let Coin { value: _ } = c;
    }
}
\`\`\`

## Resources

Notice the \`has key, store\` capabilities. This defines how the struct can be used.
    `
  },
  {
    id: "nft-gallery",
    title: "NFT Gallery",
    description: "Build a simple NFT collection and gallery module.",
    difficulty: "Intermediate",
    duration: "45 min",
    content: "# NFT Gallery\n\nComing soon..."
  },
  {
    id: "defi-swap",
    title: "DeFi Swap",
    description: "Understand the mechanics of a simple automated market maker (AMM).",
    difficulty: "Advanced",
    duration: "60 min",
    content: "# DeFi Swap\n\nComing soon..."
  }
];

export const mockStarters: Starter[] = [
  {
    id: "basic-template",
    title: "Basic Move Template",
    description: "A minimal setup with a Hello World module and test scripts.",
    tags: ["Beginner", "Scaffold"]
  },
  {
    id: "erc20-token",
    title: "Fungible Token (ERC20-like)",
    description: "A complete implementation of a fungible token with mint, burn, and transfer.",
    tags: ["DeFi", "Token"]
  },
  {
    id: "simple-nft",
    title: "Simple NFT Collection",
    description: "Standard NFT implementation with metadata and minting logic.",
    tags: ["NFT", "Digital Assets"]
  },
  {
    id: "counter-app",
    title: "On-Chain Counter",
    description: "A simple dApp that increments a counter on-chain. Great for testing frontend integration.",
    tags: ["Fullstack", "React"]
  }
];
