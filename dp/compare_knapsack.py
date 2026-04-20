import time

from dp.knapsack import knapsack
from dp.greedy_knapsack import greedy_knapsack


def compare_knapsack(
 weights,
 values,
 capacity
):

    results={}


    t1=time.perf_counter()

    g=greedy_knapsack(
       weights,
       values,
       capacity
      )

    t2=time.perf_counter()

    results["Greedy"]={

      "profit":g,

      "time_ms":(t2-t1)*1000

    }


    t1=time.perf_counter()

    d=knapsack(
        capacity,
        weights,
        values,
        len(weights)
      )

    t2=time.perf_counter()

    results["Dynamic Programming"]={

      "profit":d,

      "time_ms":(t2-t1)*1000

    }


    winner=max(
      results,
      key=lambda x:
      results[x]["profit"]
    )


    return {

      "metrics":results,

      "winner":winner

    }