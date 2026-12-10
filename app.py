from flask import Flask, jsonify, request
import math, time
app = Flask(__name__, static_folder="static", static_url_path="")
started = time.monotonic()

@app.get("/")
def index():
    return app.send_static_file("index.html")

@app.get("/health")
def health():
    return jsonify(status="ok")

@app.get("/api/robot")
def robot():
    t = time.monotonic() - started
    return jsonify(source="simulated", x=3*math.cos(t/5), z=3*math.sin(t/5),
                   rotation=-t/5, battery=max(0,100-t/120),
                   joints=[20*math.sin(t*5+i*math.pi) for i in range(6)],
                   routes=[{"name":"Direct","distance":8,"energy":18,"risk":0.7},
                           {"name":"Detour","distance":11,"energy":12,"risk":0.2}])

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
