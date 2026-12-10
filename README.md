# ThreeJS Python IoT Lab
A browser-based Three.js demonstration driven by a Python Flask API. No hardware required.

## Windows / VS Code
Open a terminal in the repository folder:
```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```
Open http://127.0.0.1:5000. Internet access is needed for the pinned Three.js CDN imports. Use a WebGL2-capable browser. Drag to orbit and scroll to zoom.

## Labs
1. Inspect the materials and lighting in static/main.js.
2. Open /api/robot and inspect JSON.
3. Change the simulated trajectory in app.py.
4. Replace simulated values with validated Raspberry Pi telemetry; distinguish commanded from measured position.
5. Compare measured energy (integrate voltage times current over time) and journey duration for routes.
6. Add WebSocket or SSE streaming, then test disconnections.
7. Optional: add an authenticated, read-only MCP telemetry tool and Ollama decision logging. Keep physical safety controls independent of AI.
8. Evaluate against client requirements, record feedback, test results, refinements and individual contributions for Unit 19.

The arcade is a graphical demo, not a complete game. Route costs are fixed examples, not trained ML. Hardware, WebGPU, MCP, and WebSockets are extension tasks, not implemented features. Do not expose robot control or credentials publicly.
Official examples: https://threejs.org/examples/
Run tests: python -m unittest discover -s tests
Render: use the supplied Blueprint configuration.
