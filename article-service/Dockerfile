# Use official Python base image
FROM python:3.10-slim

# Set working directory
WORKDIR /app

# Install Python dependencies directly
RUN pip install --no-cache-dir \
    Flask==2.3.3 \
    Flask-SQLAlchemy==3.0.5 \
    Flask-CORS==4.0.0 \
    psycopg2-binary==2.9.7 \
    python-dotenv==1.0.0 \
    marshmallow==3.20.1

# Copy the application code
COPY . .

# Expose port for Article Service
EXPOSE 5000

# Start the Flask server
CMD ["python", "app.py"]
