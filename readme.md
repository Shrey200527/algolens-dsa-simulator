# AlgoLens - Algorithm Decision Simulator

A DSA-based simulation platform that helps users understand **when to use which algorithm**, not just how algorithms work.

AlgoLens takes a problem as input, runs multiple candidate algorithms, compares performance, ranks them using advanced data structures, and recommends the most suitable algorithm with explanation.

---

## Features

- Shortest Path Algorithm Comparison
  - BFS
  - Dijkstra
  - A*
  - Bellman-Ford

- Optimization Problems
  - Greedy Knapsack
  - Dynamic Programming Knapsack

- String Dynamic Programming
  - Longest Common Subsequence (LCS)

- AVL-based Algorithm Ranking

- Decision Recommendation Engine

- Dynamic Graph Visualization

---

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS

### Backend
- Python
- Flask

### Data Structures and Algorithms
- Graphs
- Queues
- Heaps / Priority Queues
- AVL Trees
- Dynamic Programming
- Greedy Algorithms

---

## Project Structure

```bash
adsaa_cp/
│
├── app.py
│
├── graphs/
│   ├── bfs.py
│   ├── dijkstra.py
│   ├── astar.py
│   ├── bellman_ford.py
│   └── comparison.py
│
├── dp/
│   ├── knapsack.py
│   ├── greedy_knapsack.py
│   ├── compare_knapsack.py
│   └── lcs.py
│
├── trees/
│   ├── avl.py
│   └── ranker.py
│
└── frontend/
    └── algolens/
```

---

## Installation

## Backend

```bash
pip install flask flask-cors

python app.py
```

Backend runs at:

```bash
http://127.0.0.1:5000
```

---

## Frontend

```bash
cd frontend/algolens

npm install

npm run dev
```

Frontend runs at:

```bash
http://localhost:3000
```

---

## API Endpoints

### Compare Algorithms

```http
POST /compare
```

---

### Compare Knapsack

```http
POST /compare_knapsack
```

---

### LCS

```http
POST /lcs
```

---

## Demo Scenarios

### BFS Demo
Uniform weights.

---

### Dijkstra Demo
Weighted positive graph.

---

### A* Demo
Goal-directed graph.

---

### Bellman-Ford Demo
Negative edge graph.

---

## Core Novelty

Traditional visualizers show:

How algorithms work.

AlgoLens shows:

When to use which algorithm.

---

## Future Scope

- Prim / Kruskal
- Floyd-Warshall
- B+ Trees
- Fibonacci Heaps
- Branch and Bound
- Huffman Coding

---

## Authors

- Shreya Ranjan
- Shrushti Balode
- Shivam Dubey
- Piyush Singh
