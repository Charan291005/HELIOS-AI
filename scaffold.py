import os

dirs = [
    "backend/app/api/routers",
    "backend/app/core",
    "backend/app/schemas",
    "backend/app/services/telemetry",
    "backend/app/services/optimization",
    "backend/app/services/events",
    "backend/app/services/simulation",
    "backend/app/services/llm",
    "backend/app/utils"
]

for d in dirs:
    os.makedirs(d, exist_ok=True)
    # create __init__.py up the chain
    parts = d.split('/')
    for i in range(2, len(parts) + 1):
        init_file = "/".join(parts[:i]) + "/__init__.py"
        with open(init_file, "w") as f:
            pass

with open("backend/requirements.txt", "w") as f:
    f.write("fastapi\nuvicorn\npydantic\n")

print("Scaffold complete.")
