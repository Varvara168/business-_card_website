from fastapi import FastAPI
from pydantic import BaseModel
from ai import answer_script

app = FastAPI()

class CalculateRequest(BaseModel):
    project_type: str
    description: str

@app.post("/calculate")
def calculate_project(data: CalculateRequest):
    prompt = f"""
Ты — калькулятор стоимости IT-проектов.

Проект: {data.project_type}

Описание задачи:
{data.description}

Твоя задача:
1. Оценить примерную стоимость проекта в рублях
2. Разбить стоимость по пунктам (дизайн, фронтенд, бекенд, логика, интеграции)
3. Указать сроки выполнения
4. НЕ использовать воду, только конкретику
5. Вернуть ответ строго в формате:

Стоимость: XXXX ₽
Сроки: X–Y дней
Что входит:
— пункт 1
— пункт 2
— пункт 3
"""

    ai_response = answer_script(prompt)

    return {
        "result": ai_response
    }
