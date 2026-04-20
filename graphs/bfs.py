from collections import deque

def bfs(graph, start):
    visited = set()
    q = deque([start])

    order = []

    while q:
        node = q.popleft()

        if node not in visited:
            visited.add(node)
            order.append(node)

            for item in graph[node]:

                if isinstance(item,(list,tuple)):
                    neigh=item[0]
                else:
                    neigh=item

                q.append(neigh)

    return order