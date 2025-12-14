import os

import structlog
from fastapi import FastAPI

from app.logging_config import configure_logging

configure_logging()
logger = structlog.get_logger()

app = FastAPI(title='AI Service', version='0.0.0')


@app.on_event('startup')
def on_startup():
    logger.info('service_started', port=int(os.getenv('PORT', '8000')))


@app.get('/health')
def health():
    logger.info('health_check')
    return {'status': 'ok'}


@app.get('/')
def root():
    return {
        'service': 'ai',
        'status': 'ok',
        'port': int(os.getenv('PORT', '8000')),
    }
