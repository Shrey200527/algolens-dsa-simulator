from trees.avl import insert,inorder


def rank_algorithms(results):

    # --------------------
    # IMPORTANT:
    # fresh tree every run
    # --------------------

    root=None


    # insert:
    # (time, algorithm)
    # into AVL

    for algo in results:

        runtime=results[algo][
            "time_ms"
          ]

        root=insert(
            root,
            (
             runtime,
             algo
            )
          )


    ordered=[]

    inorder(
      root,
      ordered
    )


    # ordered is:
    # [(time,"A*"),...]

    ranking=[

      item[1]

      for item in ordered

    ]


    return ranking