import requests

data = {
    "nodes": [
        {"id": "1", "data": {}},
        {"id": "2", "data": {}}
    ],
    "edges": [
        {"source": "1", "target": "2"}
    ]
}

try:
    response = requests.post("http://127.0.0.1:8000/pipelines/parse", json=data)
    print(response.json())
except Exception as e:
    print(f"Error: {e}")
