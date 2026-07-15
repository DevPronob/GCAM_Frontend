import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Advertisement } from '../../../types';

interface AdState { ads: Advertisement[] }

const defaults: Advertisement[] = [
  { id: '1', sponsorName: 'A·chik Traditional Handicrafts', type: 'card',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=400',
    link: 'https://example.com/handicrafts',
    description: 'Authentic hand-woven Dakmanda bags, shawls, and bamboo wood carvings. Support local community craftsmen!' },
  { id: '2', sponsorName: 'Garo Hills Organic Spices', type: 'banner',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=400',
    link: 'https://example.com/spices',
    description: 'Premium organic ginger, turmeric, and local tea leaves shipped from Meghalaya farms.' },
  { id: '3', sponsorName: 'Marak Law Chambers', type: 'card',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=400',
    link: 'https://example.com/law',
    description: 'Legal representation for immigration, property, and community advocacy across the DMV region.' },
];

const load = (): AdState => {
  try { const s = localStorage.getItem('gcam_ads'); if (s) return { ads: JSON.parse(s) }; } catch {}
  return { ads: defaults };
};

const adSlice = createSlice({
  name: 'ads',
  initialState: load(),
  reducers: {
    addAd: (state, action: PayloadAction<Omit<Advertisement, 'id'>>) => {
      state.ads.push({ ...action.payload, id: Date.now().toString() });
      localStorage.setItem('gcam_ads', JSON.stringify(state.ads));
    },
    deleteAd: (state, action: PayloadAction<string>) => {
      state.ads = state.ads.filter(a => a.id !== action.payload);
      localStorage.setItem('gcam_ads', JSON.stringify(state.ads));
    },
  },
});

export const { addAd, deleteAd } = adSlice.actions;
export default adSlice.reducer;
