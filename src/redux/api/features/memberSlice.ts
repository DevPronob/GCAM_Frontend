import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Member } from '../../../types';

interface MemberState { members: Member[] }

const defaults: Member[] = [
  { id: '1', name: 'Sangma A. Sangma', phone: '+1 (443) 555-0192', role: 'Executive',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    email: 'sangma.exec@gcam.org', bio: 'Leading community outreach programs across Maryland and preserving Garo cultural heritage.' },
  { id: '2', name: 'Tengton M. Marak', phone: '+1 (301) 555-0143', role: 'Executive',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    email: 'tengton.m@gcam.org', bio: 'Coordinator of annual Wangala festival and cultural educational seminars.' },
  { id: '3', name: 'Nokma R. Shira', phone: '+1 (240) 555-0188', role: 'Advisory',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    email: 'nokma.shira@gcam.org', bio: 'Advising GCAM on traditional customs, community integration, and youth guidance.' },
  { id: '4', name: 'Sengre B. Arengh', phone: '+1 (410) 555-0112', role: 'General',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300',
    email: 'sengre.arengh@gmail.com', bio: 'Active community developer and primary contact for local cultural dance troupes.' },
  { id: '5', name: 'Walji D. Shira', phone: '+1 (443) 555-0177', role: 'Volunteer',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300',
    email: 'walji.s@gmail.com', bio: 'Dedicated coordinator of youth activities and community sports events.' },
  { id: '6', name: 'Chingme G. Momin', phone: '+1 (301) 555-0234', role: 'Advisory',
    image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=300',
    email: 'chingme.g@gcam.org', bio: 'Cultural heritage advisor and organizer of Garo language preservation workshops.' },
];

const load = (): MemberState => {
  try { const s = localStorage.getItem('gcam_members'); if (s) return { members: JSON.parse(s) }; } catch {}
  return { members: defaults };
};

const memberSlice = createSlice({
  name: 'members',
  initialState: load(),
  reducers: {
    addMember: (state, action: PayloadAction<Omit<Member, 'id'>>) => {
      state.members.push({ ...action.payload, id: Date.now().toString() });
      localStorage.setItem('gcam_members', JSON.stringify(state.members));
    },
    deleteMember: (state, action: PayloadAction<string>) => {
      state.members = state.members.filter(m => m.id !== action.payload);
      localStorage.setItem('gcam_members', JSON.stringify(state.members));
    },
  },
});

export const { addMember, deleteMember } = memberSlice.actions;
export default memberSlice.reducer;
