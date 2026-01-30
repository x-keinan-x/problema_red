# Algoritmo RED - API REST

## Instalación

### 1. Crear entorno virtual

```bash
python3 -m venv venv
```

### 2. Activar entorno virtual

```bash
source venv/bin/activate
```

### 3. Instalar dependencias

```bash
pip install -r requirements.txt
```

### 4. Configurar API Key

Edita el archivo `.env` y configura tu API key:

```bash
API_KEY=tu_api_key_secreta_aqui
```

## Ejecución

### Iniciar el servidor API

```bash
python api.py
```

El servidor estará disponible en `http://localhost:8000`

## Uso

### Ejecutar algoritmo vía API

```bash
curl -X POST "http://localhost:8000/run" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: tu_api_key_secreta_aqui" \
  -d '{
    "center_id": "5e011c1d-13ea-48f0-8e67-5ee9a46c21d6",
    "flujo": "bodega",
    "modo_ejecucion": "bd",
    "fecha_retiro": "31-12-2025",
    "dias_cobertura": 10
  }'
```
