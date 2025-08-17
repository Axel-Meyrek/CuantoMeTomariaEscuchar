const axios = require('axios');
require('dotenv').config();

const clientId = process.env.CLIENT_ID;
const clientSecret = process.env.CLIENT_SECRET;

const getAccessToken = async () => {
  const resp = await axios.post(
    'https://accounts.spotify.com/api/token',
    'grant_type=client_credentials',
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization:
          'Basic ' + Buffer.from(`${clientId}:${clientSecret}`).toString('base64'),
      },
    }
  );
  return resp.data.access_token;
};

const searchArtist = async (artistName, token) => {
  const resp = await axios.get(
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(artistName)}&type=artist&limit=1`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return resp.data.artists.items[0];
};

const getAllAlbums = async (artistId, token) => {
  let albums = [];
  let next = `https://api.spotify.com/v1/artists/${artistId}/albums?limit=50&include_groups=album,single`;

  while (next) {
    const resp = await axios.get(next, {
      headers: { Authorization: `Bearer ${token}` },
    });
    albums = albums.concat(resp.data.items);
    next = resp.data.next;
  }

  const uniqueAlbums = [...new Map(albums.map(a => [a.id, a])).values()];
  return uniqueAlbums;
};

const getTracksFromAlbum = async (albumId, token) => {
  let tracks = [];
  let next = `https://api.spotify.com/v1/albums/${albumId}/tracks?limit=50`;

  while (next) {
    const resp = await axios.get(next, {
      headers: { Authorization: `Bearer ${token}` },
    });
    tracks = tracks.concat(resp.data.items);
    next = resp.data.next;
  }

  return tracks;
};

const convertirMsADiasReadable = (ms) => {
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const remainingAfterDays = totalSeconds % 86400;
  const hours = Math.floor(remainingAfterDays / 3600);
  const remainingAfterHours = remainingAfterDays % 3600;
  const minutes = Math.floor(remainingAfterHours / 60);
  const seconds = remainingAfterHours % 60;

  return {
    dias: days,
    horas: hours,
    minutos: minutes,
    segundos: seconds,
    formatoLegible: `${days} días, ${hours} horas, ${minutes} minutos y ${seconds} segundos`,
  };
};

const getTotalTracksFromArtist = async (artistName) => {
  const token = await getAccessToken();
  const artist = await searchArtist(artistName, token);

  if (!artist) {
    console.log(`❌ No se encontró al artista "${artistName}"`);
    return;
  }

  console.log(`🎤 Analizando a: ${artist.name}`);

  const albums = await getAllAlbums(artist.id, token);
  const trackMap = new Map();
  let totalMs = 0;

  for (const album of albums) {
    const tracks = await getTracksFromAlbum(album.id, token);
    for (const track of tracks) {
      if (!trackMap.has(track.id)) {
        trackMap.set(track.id, true);
        totalMs += track.duration_ms;
      }
    }
  }

  const tiempo = convertirMsADiasReadable(totalMs);

  return {
    artista: artist.name,
    cancionesUnicas: trackMap.size,
    duracionMs: totalMs,
    duracionLegible: tiempo.formatoLegible,
    desglosado: tiempo
  };
};


getTotalTracksFromArtist('Axel Meyrek')
  .then((res) => {
    console.log(`🎶 Total de canciones únicas: ${res.cancionesUnicas}`);
    console.log(`🕒 Tiempo total de escucha: ${res.duracionLegible}`);
  })
  .catch(console.error);
