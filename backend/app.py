from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

latest_data = {
    "heart_rate": 0,
    "stress": 0,
    "spo2": 0
}


@app.route("/update", methods=["POST"])
def update_data():

    global latest_data

    latest_data = request.json

    return jsonify({
        "message": "Data received successfully"
    })


@app.route("/analysis", methods=["GET"])
def analysis():

    hr = latest_data["heart_rate"]
    stress = latest_data["stress"]
    spo2 = latest_data["spo2"]

    mental_fatigue = round(
        (stress * 0.75) + ((hr - 60) * 0.35),
        2
    )

    physical_fatigue = round(
        ((100 - spo2) * 7) + ((hr - 60) * 0.45),
        2
    )

    burnout_risk = "Low"

    if mental_fatigue > 80:
        burnout_risk = "High"

    elif mental_fatigue > 55:
        burnout_risk = "Moderate"

    return jsonify({
        "heart_rate": hr,
        "stress": stress,
        "spo2": spo2,
        "mental_fatigue": mental_fatigue,
        "physical_fatigue": physical_fatigue,
        "burnout_risk": burnout_risk
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
