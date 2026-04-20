def greedy_knapsack(
 weights,
 values,
 capacity
):

    items=[]

    for i in range(
      len(weights)
    ):

        ratio=values[i]/weights[i]

        items.append(
          (
            ratio,
            weights[i],
            values[i]
          )
        )

    items.sort(
      reverse=True
    )

    total=0

    for _,w,v in items:

        if w<=capacity:

            capacity-=w

            total+=v

    return total