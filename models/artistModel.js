import db from '../config/db.js';

export const getArtists = async (artist_name) => {
  const { data, error } = await db
    .from('artists')
    .select('*')
    .ilike('artist_name', `%${artist_name}%`);
  if (error) throw error;
  return data;
};
