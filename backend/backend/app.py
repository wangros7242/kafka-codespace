from fastapi import FastAPI
from confluent_kafka import Producer
import os

app = FastAPI()

KAFKA_BOOTSTRAP_SERVERS = os.getenv("KAFKA_BOOTSTRAP_SERVERS", "kafka:9092")
producer = Producer({"bootstrap.servers": KAFKA_BOOTSTRAP_SERVERS})

@app.get("/")
def root():
    return {"message": "Backend API is running"}

@app.post("/send/{topic}")
def send_message(topic: str, message: str):
    producer.produce(topic, message.encode("utf-8"))
    producer.flush()
    return {"status": "Message sent", "topic": topic, "message": message}
