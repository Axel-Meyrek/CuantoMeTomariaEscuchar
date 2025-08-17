# 🎧 ¿Cuánto me tomaría escuchar a...?

Este proyecto te permite calcular **cuántas canciones tiene un artista en Spotify** y **el tiempo total que tomaría escucharlas todas**. Ideal para curiosos, desarrolladores y amantes de la música. 🎶

---

## 🚀 Características

* Obtiene todos los álbumes y singles de un artista.
* Calcula todas las canciones únicas (evitando duplicados).
* Muestra la duración total en **milisegundos** y en un formato legible: días, horas, minutos y segundos.
* Funciona con cualquier artista disponible en Spotify.
* Fácil de usar y adaptable a tus propios proyectos. 💻✨

---

## 🔧 Requisitos

* Node.js >= 14
* Paquete `axios`
* Archivo `.env` con tus credenciales de Spotify:

```
CLIENT_ID=tu_client_id
CLIENT_SECRET=tu_client_secret
```

---

## 📝 Instalación

1. Clona este repositorio:

```bash
git clone https://github.com/tu_usuario/spotify-tracks.git
cd spotify-tracks
```

2. Instala las dependencias:

```bash
npm install
```

3. Crea un archivo `.env` con tus credenciales de Spotify.

---

## 📄 Explicación del código

### 1️⃣ Importaciones y configuración

```javascript
const axios = require('axios');
require('dotenv').config();
const clientId = process.env.CLIENT_ID;
const clientSecret = process.env.CLIENT_SECRET;
```

* `axios`: para hacer solicitudes HTTP.
* `dotenv`: para manejar variables de entorno con tus credenciales.

### 2️⃣ Obtener token de acceso

```javascript
const getAccessToken = async () => {
  // solicitud POST a Spotify con Client Credentials
};
```

* Autentica la aplicación y devuelve un token válido para la API de Spotify.

### 3️⃣ Buscar un artista

```javascript
const searchArtist = async (artistName, token) => {
  // busca el artista por nombre y retorna el primer resultado
};
```

* Permite obtener el `artistId` necesario para listar álbumes y canciones.

### 4️⃣ Obtener todos los álbumes de un artista

```javascript
const getAllAlbums = async (artistId, token) => {
  // devuelve todos los álbumes y singles, manejando paginación
};
```

* Elimina duplicados y obtiene álbumes incluso si el artista tiene muchos.

### 5️⃣ Obtener canciones de un álbum

```javascript
const getTracksFromAlbum = async (albumId, token) => {
  // devuelve todas las canciones de un álbum, manejando paginación
};
```

* Permite recorrer todos los álbumes para obtener sus canciones.

### 6️⃣ Convertir duración a formato legible

```javascript
const convertirMsADiasReadable = (ms) => {
  // convierte milisegundos a días, horas, minutos y segundos
};
```

* Hace que la duración total sea fácil de leer y entender.

### 7️⃣ Función principal

```javascript
const getTotalTracksFromArtist = async (artistName) => {
  // combina todas las funciones anteriores
};
```

* Busca el artista, obtiene todos sus álbumes y canciones.
* Evita duplicados y calcula la duración total.
* Devuelve un objeto con información completa: artista, canciones únicas y duración en formato legible.

### 8️⃣ Uso final

```javascript
getTotalTracksFromArtist('Axel Meyrek')
  .then((res) => {
    console.log(`🎶 Total de canciones únicas: ${res.cancionesUnicas}`);
    console.log(`🕒 Tiempo total de escucha: ${res.duracionLegible}`);
  })
  .catch(console.error);
```

* Cambia `'Axel Meyrek'` por cualquier artista que quieras analizar.

---

## 💡 Nota

Este proyecto puede ser usado libremente en cualquier proyecto personal o educativo. ¡Diviértete explorando la música y los datos y gracias por seguirme en Instagram! 🎵
