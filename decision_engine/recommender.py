def recommend(
 problem_type,
 weighted=False,
 negative=False
):

    # normalize input
    p=problem_type.lower()

    # ----------------
    # Shortest Path
    # ----------------

    if (
      p=="shortest path"
      or
      p=="shortest_path"
    ):

        if negative:

            return "Bellman-Ford"

        elif weighted:

            return "Dijkstra"

        else:

            return "BFS"



    # ----------------
    # Knapsack
    # ----------------

    if p=="knapsack":

        return "Dynamic Programming"



    # ----------------
    # LCS
    # ----------------

    if p=="lcs":

        return "Dynamic Programming"



    return "No Recommendation"