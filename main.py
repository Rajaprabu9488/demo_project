
from pathlib import Path
import json

from fastapi import FastAPI, Request, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

BASE_DIR = Path(__file__).resolve().parent.parent /'project_1'
DATA_FILE = BASE_DIR / "company.json"
print(BASE_DIR)

app = FastAPI(
    title="Company Intelligence Dashboard",
    description="Error Makes Clever company intelligence",
    version="1.0.0"
)

app.mount(
    "/static",
    StaticFiles(directory=BASE_DIR / "static"),
    name="static"
)

templates = Jinja2Templates(
    directory=BASE_DIR  / "templates"
)


def load_company_data():
    if not DATA_FILE.exists():
        raise FileNotFoundError(
            f"Company JSON not found: {DATA_FILE}"
        )

    with open(DATA_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


@app.get("/")
async def dashboard(request: Request):
    data = load_company_data()

    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "company": data.get("company", {}),
            "leadership": data.get("leadership", []),
            "domains": data.get("domains", []),
            "programs": data.get("programs", []),
            "metrics": data.get("metrics", []),
            "demographics": data.get("learner_demographics", []),
            "learners": data.get("learner_career_examples", []),
            "employees": data.get(
                "other_linkedin_employee_names", []
            ),
            "certifications": data.get(
                "certifications_and_partnerships", []
            ),
            "social": data.get("social_links", {}),
            "sources": data.get("sources", []),
            "metadata": data.get("metadata", {})
        }
    )


@app.get("/api/company")
async def company_api():
    return load_company_data()


@app.get("/api/health")
async def health():
    return {
        "status": "healthy",
        "application": "EMC Company Dashboard"
    }


@app.get("/api/search")
async def search_people(q: str = ""):
    data = load_company_data()
    query = q.strip().lower()

    people = (
        data.get("leadership", [])
        + data.get("other_linkedin_employee_names", [])
    )

    if not query:
        return {"results": people}

    results = [
        person for person in people
        if query in person.get("name", "").lower()
        or query in (person.get("position") or "").lower()
    ]

    return {"results": results}
