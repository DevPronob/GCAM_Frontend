import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { GalleryPhoto } from '../../../types';

interface GalleryState { photos: GalleryPhoto[] }

const defaults: GalleryPhoto[] = [
  { id: '1', title: 'Garo Traditional Dance Showcase', category: 'Cultural', date: '2025-11-15',
    description: 'Youth performing the Jamil·kra dance in traditional Dakmanda attire during last year\'s cultural meet.',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=600' },
  { id: '2', title: 'Traditional Chubitchi Brewing', category: 'Workshop', date: '2025-10-04',
    description: 'Elders demonstrating the traditional rice beer fermentation process at our cultural workshop.',
    image: 'https://images.unsplash.com/photo-1574085733277-851d9d856a3a?auto=format&fit=crop&q=80&w=600' },
  { id: '3', title: 'Youth Badminton Championship', category: 'Sports', date: '2025-07-20',
    description: 'Winners celebrating at the GCAM Summer Sports Fest in Silver Spring.',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&q=80&w=600' },
  { id: '4', title: 'Winter Food & Craft Fair', category: 'Fair', date: '2025-12-18',
    description: 'Community stalls selling Do·o kappa, traditional garments, and bamboo woodcrafts.',
    image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=600' },
  { id: '5', title: 'Nokna Sak Cultural Evening', category: 'Cultural', date: '2025-09-10',
    description: 'An evening of traditional Garo storytelling, music, and poetry recitation.',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600' },
  { id: '6', title: 'Community Clean-up Day', category: 'Other', date: '2025-06-05',
    description: 'Volunteers from GCAM working together to clean local parks in Silver Spring.',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80&w=600' },
];

const load = (): GalleryState => {
  try { const s = localStorage.getItem('gcam_gallery'); if (s) return { photos: JSON.parse(s) }; } catch {}
  return { photos: defaults };
};

const gallerySlice = createSlice({
  name: 'gallery',
  initialState: load(),
  reducers: {
    addPhoto: (state, action: PayloadAction<Omit<GalleryPhoto, 'id'>>) => {
      state.photos.unshift({ ...action.payload, id: Date.now().toString() });
      localStorage.setItem('gcam_gallery', JSON.stringify(state.photos));
    },
    deletePhoto: (state, action: PayloadAction<string>) => {
      state.photos = state.photos.filter(p => p.id !== action.payload);
      localStorage.setItem('gcam_gallery', JSON.stringify(state.photos));
    },
  },
});

export const { addPhoto, deletePhoto } = gallerySlice.actions;
export default gallerySlice.reducer;
