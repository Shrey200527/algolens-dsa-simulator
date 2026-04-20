import heapq


def heuristic(a,b):

    return 1


def astar(graph,start,goal):

    pq=[(0,start)]

    g={

      node:float('inf')

      for node in graph

    }

    g[start]=0


    while pq:

        _,node=heapq.heappop(pq)


        if node==goal:

            return g[goal]


        for item in graph[node]:

            # robust edge parsing
            if isinstance(
                item,
                (list,tuple)
            ):

                if len(item)>=2:

                    neigh=item[0]

                    w=item[1]

                else:
                    continue

            else:
                continue


            temp=g[node]+w


            if temp < g[neigh]:

                g[neigh]=temp

                f= temp + heuristic(
                    neigh,
                    goal
                  )

                heapq.heappush(
                    pq,
                    (
                      f,
                      neigh
                    )
                )

    return None