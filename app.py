#venv\Scripts\activate
from flask import Flask, request, jsonify
from flask_cors import CORS

from graphs.dijkstra import dijkstra
from graphs.bfs import bfs
from graphs.astar import astar
from graphs.comparison import compare_algorithms

from dp.knapsack import knapsack
from dp.lcs import lcs
from dp.compare_knapsack import compare_knapsack
from decision_engine.recommender import recommend

app = Flask(__name__)

CORS(app)

@app.route('/compare',methods=['POST'])

def compare():

    data=request.json

    result=compare_algorithms(

        data['graph'],

        data['start'],

        data['goal']

    )

    return jsonify(result)
# -----------------------------------
# Home
# -----------------------------------

@app.route('/')

def home():

    return jsonify({
        "project":"AlgoLens Backend Running"
    })


# -----------------------------------
# Recommendation Engine
# -----------------------------------

@app.route('/recommend',methods=['POST'])

def get_recommendation():

    data=request.json

    result=recommend(
        data['problem_type'],
        data.get('weighted',False),
        data.get('negative',False)
    )

    return jsonify({
        "recommended_algorithm":result
    })


# -----------------------------------
# Dijkstra
# -----------------------------------

@app.route('/dijkstra',methods=['POST'])

def run_dijkstra():

    data=request.json

    graph=data['graph']

    start=data['start']

    dist,parent=dijkstra(
        graph,
        start
    )

    return jsonify({
        "distance":dist,
        "parent":parent
    })


# -----------------------------------
# BFS
# -----------------------------------

@app.route('/bfs',methods=['POST'])

def run_bfs():

    data=request.json

    graph=data['graph']

    start=data['start']

    result=bfs(
        graph,
        start
    )

    return jsonify({
        "traversal":result
    })


# -----------------------------------
# A*
# -----------------------------------

@app.route('/astar',methods=['POST'])

def run_astar():

    data=request.json

    graph=data['graph']

    start=data['start']

    goal=data['goal']

    result=astar(
        graph,
        start,
        goal
    )

    return jsonify({
        "cost":result
    })


# -----------------------------------
# Knapsack
# -----------------------------------

@app.route('/knapsack',methods=['POST'])

def run_knapsack():

    data=request.json

    result=knapsack(
        data['capacity'],
        data['weights'],
        data['values'],
        len(data['weights'])
    )

    return jsonify({
        "max_profit":result
    })


# -----------------------------------
# LCS
# -----------------------------------

@app.route('/lcs',methods=['POST'])

def run_lcs():

    data=request.json

    result=lcs(
        data['string1'],
        data['string2']
    )

    return jsonify({
        "lcs_length":result
    })

@app.route(
 '/compare_knapsack',
 methods=['POST']
)

def run_compare_knapsack():

    data=request.json

    result=compare_knapsack(

       data['weights'],

       data['values'],

       data['capacity']

      )

    return jsonify(
      result
    )
if __name__=="__main__":

    app.run(
        debug=True,
        port=5000
    )