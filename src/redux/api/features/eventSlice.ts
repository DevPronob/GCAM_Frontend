import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { GCAMEvent } from '../../../types';

interface EventState { events: GCAMEvent[] }

const defaults: GCAMEvent[] = [
  { id: '1', title: 'GCAM Annual Wangala Festival', date: '2026-11-14', time: '11:00 AM – 6:00 PM',
    location: 'Maryland Community Center, Silver Spring',
    description: 'Celebrate the post-harvest festival of the Garo people. Experience the 100-drums dance, traditional music, and authentic Garo cuisine.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600' },
  { id: '2', title: 'Garo Language & Heritage Class', date: '2026-08-08', time: '2:00 PM – 4:00 PM',
    location: 'Online (Zoom link on RSVP)',
    description: 'Weekly classes for children and youth to learn Garo dialect, folktales, and traditional crafts.',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600' },
  { id: '3', title: 'Community Unity Picnic 2026', date: '2026-09-20', time: '10:00 AM – 4:00 PM',
    location: 'Rock Creek Park, Grove 24, MD',
    description: 'Our annual family gathering featuring traditional sports, potluck food share, and community building activities.',
    image: 'https://images.unsplash.com/photo-1543165796-5400d7778693?auto=format&fit=crop&q=80&w=600' },
];

const load = (): EventState => {
  try { const s = localStorage.getItem('gcam_events'); if (s) return { events: JSON.parse(s) }; } catch {}
  return { events: defaults };
};

const eventSlice = createSlice({
  name: 'events',
  initialState: load(),
  reducers: {
    addEvent: (state, action: PayloadAction<Omit<GCAMEvent, 'id'>>) => {
      state.events.push({ ...action.payload, id: Date.now().toString() });
      localStorage.setItem('gcam_events', JSON.stringify(state.events));
    },
    deleteEvent: (state, action: PayloadAction<string>) => {
      state.events = state.events.filter(e => e.id !== action.payload);
      localStorage.setItem('gcam_events', JSON.stringify(state.events));
    },
  },
});

export const { addEvent, deleteEvent } = eventSlice.actions;
export default eventSlice.reducer;
