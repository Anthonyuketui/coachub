# 1. Base image: a minimal Python environment
FROM python:3.10-slim

# 2. Set working directory inside the container
WORKDIR /app

# 3. Copy only the requirements file first (leveraging Docker cache)
COPY requirements.txt .

# 4. Install Python dependencies without caching wheels on disk
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy the rest of the backend source code into the container
COPY . .

# 6. Expose port 5000 so Docker can map it to the host
EXPOSE 5000

# 7. Default command: start the Flask application
CMD ["python", "app.py"]