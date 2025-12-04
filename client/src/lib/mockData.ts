import { Lesson, Starter } from "./types";

export const mockLessons: Lesson[] = [
  {
    id: "intro-movement",
    title: "Introduction to Movement",
    description: "What is Movement and why build on it?",
    difficulty: "Beginner",
    duration: "5 min",
    category: "Getting Started",
    content: `
# Introduction to Movement

Movement is a network of Move-based blockchains capable of high throughput and native composability.

## Why Move?

Move is designed for:
- **Safety**: Resource safety is enforced at the bytecode level.
- **Performance**: Parallel execution via Block-STM.
- **Developer Experience**: First-class assets and distinct types.

In this course, we will take you from zero to deploying your first smart contract on Movement.
    `
  },
  {
    id: "hello-move",
    title: "Hello Move",
    description: "Your first steps in the Move language. Learn the basic syntax.",
    difficulty: "Beginner",
    duration: "15 min",
    category: "Basics",
    content: `
# Hello Move

Welcome to your first Move lesson! In this tutorial, we'll write a simple "Hello World" style module.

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
    `
  },
  {
    id: "basic-coin",
    title: "Create a Coin",
    description: "Learn how to implement a basic fungible token.",
    difficulty: "Intermediate",
    duration: "30 min",
    category: "Basics",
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
}
\`\`\`
    `
  },
  {
    id: "nft-gallery",
    title: "NFT Gallery",
    description: "Build a simple NFT collection and gallery module.",
    difficulty: "Intermediate",
    duration: "45 min",
    category: "Advanced",
    content: "# NFT Gallery\n\nComing soon..."
  },
  {
    id: "defi-swap",
    title: "DeFi Swap",
    description: "Understand the mechanics of a simple AMM.",
    difficulty: "Advanced",
    duration: "60 min",
    category: "Advanced",
    content: "# DeFi Swap\n\nComing soon..."
  }
];

export const mockStarters: Starter[] = [
  {
    id: "hello-blockchain",
    title: "Hello Blockchain Starter",
    description: "A hello world Move Module template you can fork to easily build, compile, and deploy Move Modules on the Movement Network Testnet.",
    tags: ["Move", "Starter", "CLI"]
  },
  {
    id: "movement-pixel-canvas",
    title: "Movement Pixel Canvas",
    description: "A collaborative on-chain canvas where anyone can place colored pixels to create shared artwork on Movement blockchain.",
    tags: ["Move", "Game", "React"]
  },
  {
    id: "move-slayers",
    title: "Move Slayers",
    description: "A complete RPG game template for the Movement Network, featuring heroes, enemies, inventory, combat, and leveling systems.",
    tags: ["Move", "Game", "RPG"]
  },
  {
    id: "movement-uniswap-v2",
    title: "Movement Uniswap V2",
    description: "A complete, production-ready Automated Market Maker (AMM) implementation built for Movement.",
    tags: ["Move", "DeFi", "AMM"]
  },
  {
    id: "document-management",
    title: "Document Management Module",
    description: "Decentralized document management system enabling secure document upload, sharing, and digital signing.",
    tags: ["Move", "Smart Contract"]
  },
  {
    id: "vesting-contract",
    title: "Vesting Contract",
    description: "Decentralized token vesting contract enabling time-locked token distribution with cliff periods.",
    tags: ["Move", "Vesting", "Token"]
  }
];
