const BASE_URL = "http://127.0.0.1:5000";

const handleResponse = async (res) => {
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  return res.json();
};

export const ping = () =>
  fetch(`${BASE_URL}/`).then(handleResponse);

export const compareAlgorithms = (payload) =>
  fetch(`${BASE_URL}/compare`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handleResponse);

export const getRecommendation = (payload) =>
  fetch(`${BASE_URL}/recommend`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handleResponse);

export const runDijkstra = (payload) =>
  fetch(`${BASE_URL}/dijkstra`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handleResponse);

export const runBFS = (payload) =>
  fetch(`${BASE_URL}/bfs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handleResponse);

export const runAstar = (payload) =>
  fetch(`${BASE_URL}/astar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handleResponse);

export const runKnapsack = (payload) =>
  fetch(`${BASE_URL}/knapsack`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handleResponse);

export const runLCS = (payload) =>
  fetch(`${BASE_URL}/lcs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handleResponse);