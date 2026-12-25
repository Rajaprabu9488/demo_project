FROM python:3.12

WORKDIR /

COPY ./requirement.txt .

RUN pip install -r requirement.txt

COPY . .

EXPOSE 3000

CMD ["uvicorn","main:app","--host","0.0.0.0","--port","3000"]