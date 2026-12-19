# Argus Panoptes

**See, understand and solve data structures and algorithms.**

**Site:** https://lxppyter.github.io/argus-panoptes/ · [Türkçe](README.md)

Argus Panoptes is a Turkish learning site that explains data structures, algorithms and problem-solving patterns from scratch. Every topic starts with a scenario, moves through step-by-step tables, shows the common mistakes and ends with questions and answers. Each solution is written side by side in four languages: TypeScript, Python, Go and Rust. The site content is in Turkish only.

*In Greek mythology, Argus Panoptes is the hundred-eyed giant who never misses a thing.*

## What is inside

| Section | Topics |
|---|---|
| **Data structures** (18) | Array, linked list, doubly linked list, stack, queue, hash table, LRU cache, binary tree, binary search tree, heap, trie, graph, union-find, AVL tree, skip list, segment tree, Fenwick tree, B-Tree |
| **Algorithms** (16) | Binary search; bubble, selection, merge, quick and heap sort; tree traversal, BFS and DFS, topological sort; dynamic programming; Dijkstra, Bellman-Ford, A*, Prim, Kruskal; KMP |
| **Patterns** (12) | Two pointers, sliding window, prefix sum, fast & slow pointers, binary search on answer, merge intervals, cyclic sort, top K elements, two heaps, greedy, backtracking, bit manipulation |

Every topic has a level tag (Junior, Mid, Senior), its complexity, a solution in four languages and practice problems.

## How the solutions are checked

Every solution is a standalone program that checks its own results. `npm run kod:dogrula` runs all 184 of them: the TypeScript files with Node, the Python, Go and Rust files in the official Docker images. None of those languages has to be installed.

## Tech stack

Next.js (static export), React, TypeScript, Tailwind CSS, Shiki. Hosted on GitHub Pages; GitHub Actions builds and publishes on every push to `main`.

## Running locally

```bash
npm install
npm run dev          # http://localhost:3000/argus-panoptes/
npm run build        # writes the static site to out/
npm test             # tests for the search helpers
npm run kod:dogrula  # runs every solution (needs Docker)
```

## License

Argus Panoptes is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): you may share and adapt it with attribution, not for commercial purposes, and adaptations must use the same license. See [LICENSE](LICENSE).
