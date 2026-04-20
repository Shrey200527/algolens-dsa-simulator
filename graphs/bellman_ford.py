def bellman_ford(graph,start):

    dist={
      node:float('inf')
      for node in graph
    }

    dist[start]=0

    nodes=list(graph.keys())

    for _ in range(
      len(nodes)-1
    ):

        for u in graph:

            for item in graph[u]:

                if (
                  isinstance(
                   item,
                   (list,tuple)
                  )
                  and len(item)>=2
                ):

                    v=item[0]
                    w=item[1]

                    if (
                      dist[u] != float('inf')
                      and
                      dist[u]+w < dist[v]
                    ):

                        dist[v]=dist[u]+w

    return dist