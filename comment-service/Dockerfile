FROM python:3.10-slim

WORKDIR /app

# Install Python dependencies directly
RUN pip install --no-cache-dir \
    Flask==2.3.3 \
    Flask-SQLAlchemy==3.0.5 \
    Flask-Migrate==4.0.5 \
    Flask-CORS==4.0.0 \
    marshmallow==3.20.1 \
    Werkzeug==2.3.7 \
    psycopg2-binary==2.9.7 \
    python-dotenv==1.0.0 \
    requests==2.31.0

COPY . .

EXPOSE 5002

CMD ["python", "app.py"]
