import heapq

def dijkstra(graph,start):

    pq=[(0,start)]

    dist={
      node:float('inf')
      for node in graph
    }

    parent={
      node:None
      for node in graph
    }

    dist[start]=0

    while pq:

        cur_dist,node= heapq.heappop(pq)

        if cur_dist > dist[node]:
            continue


        for item in graph[node]:

            # robust edge parsing
            if isinstance(
                item,
                (list,tuple)
            ):

                if len(item)>=2:

                    neigh=item[0]
                    weight=item[1]

                else:
                    continue

            else:
                continue


            new_dist= cur_dist+weight


            if new_dist < dist[neigh]:

                dist[neigh]=new_dist

                parent[neigh]=node

                heapq.heappush(
                   pq,
                   (
                     dist[neigh],
                     neigh
                   )
                )

    return dist,parent