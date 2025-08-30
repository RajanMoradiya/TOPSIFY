import db from '../config/db.js';

export const getSongs = async (song_name, album_name) => {
  const { data, error } = await db
    .from('songs')
    .select('*')
    .or(`track_name.ilike.${song_name}%,album_name.ilike.${album_name}%`);
  if (error) throw error;
  return data;
};
