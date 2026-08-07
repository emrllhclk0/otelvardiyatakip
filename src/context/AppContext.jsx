import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import {
  BedSingle,
  BedDouble,
  Crown,
  Gem,
  UserCog,
  Accessibility,
} from 'lucide-react'
import { supabase } from '../lib/supabase'

/* ═══════════════ ROOM TYPES ═══════════════ */
export const ROOM_TYPES = {
  single:     { key: 'single',     label: 'Single',       icon: BedSingle },
  double:     { key: 'double',     label: 'Double',       icon: BedDouble },
  smallSuit:  { key: 'smallSuit',  label: 'Küçük Suit',   icon: Crown },
  bigSuit:    { key: 'bigSuit',    label: 'Büyük Suit',   icon: Gem },
  personel:   { key: 'personel',   label: 'Personel',     icon: UserCog },
  engelli:    { key: 'engelli',    label: 'Engelli',      icon: Accessibility },
}

/* ═══════════════ ROOM STATUS ═══════════════ */
export const ROOM_STATUS = {
  empty:    { key: 'empty',    label: 'Boş',   color: 'emerald' },
  occupied: { key: 'occupied', label: 'Dolu',   color: 'rose' },
  dirty:    { key: 'dirty',    label: 'Kirli',  color: 'amber' },
}

/* ═══════════════ CONTEXT ═══════════════ */
const AppContext = createContext(null)

export function AppProvider({ children }) {
  /* ── State ── */
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState([])
  const [rooms, setRooms] = useState([])
  const [notes, setNotes] = useState([])
  const [reservations, setReservations] = useState([])
  const [transactions, setTransactions] = useState([])
  const [pendingHandover, setPendingHandover] = useState(null)

  /* ── Initial Data Fetch ── */
  const fetchInitialData = useCallback(async () => {
    // Users
    const { data: uData } = await supabase.from('users').select('*')
    if (uData) setUsers(uData)

    // Rooms
    const { data: rData } = await supabase.from('rooms').select('*').order('number')
    if (rData) {
      setRooms(rData.map(r => ({ ...r, type: ROOM_TYPES[r.type] || ROOM_TYPES.single, guestName: r.guest_name, extraBed: r.extra_bed })))
    }

    // Notes
    const { data: nData } = await supabase.from('room_notes').select('*').order('created_at', { ascending: true })
    if (nData) setNotes(nData.map(n => ({ ...n, roomNumber: n.room_number, guestName: n.guest_name })))

    // Reservations (Only upcoming, not checked in)
    const { data: resData } = await supabase.from('reservations')
      .select('*')
      .is('is_checked_in', false)
      .order('checkin', { ascending: true })
    if (resData) setReservations(resData)

    // Transactions
    const { data: tData } = await supabase.from('cash_transactions').select('*').order('created_at', { ascending: false })
    if (tData) setTransactions(tData)
  }, [])

  useEffect(() => {
    fetchInitialData()
  }, [fetchInitialData])

  /* ── Handover check on login ── */
  useEffect(() => {
    if (currentUser) {
      supabase.from('shift_handovers')
        .select('*')
        .eq('target_user_id', currentUser.id)
        .eq('status', 'pending')
        .then(({ data }) => {
          if (data && data.length > 0) setPendingHandover(data[0])
          else setPendingHandover(null)
        })
    } else {
      setPendingHandover(null)
    }
  }, [currentUser])

  /* ── Realtime Subscriptions ── */
  useEffect(() => {
    const channel = supabase.channel('public-db-changes')
      // Rooms
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rooms' }, (payload) => {
        if (payload.eventType === 'UPDATE') {
          setRooms(prev => prev.map(r => r.id === payload.new.id ? { ...payload.new, type: ROOM_TYPES[payload.new.type] || ROOM_TYPES.single, guestName: payload.new.guest_name, extraBed: payload.new.extra_bed } : r))
        }
      })
      // Room Notes
      .on('postgres_changes', { event: '*', schema: 'public', table: 'room_notes' }, (payload) => {
        if (payload.eventType === 'INSERT') setNotes(prev => [...prev, { ...payload.new, roomNumber: payload.new.room_number, guestName: payload.new.guest_name }])
        if (payload.eventType === 'UPDATE') setNotes(prev => prev.map(n => n.id === payload.new.id ? { ...payload.new, roomNumber: payload.new.room_number, guestName: payload.new.guest_name } : n))
        if (payload.eventType === 'DELETE') setNotes(prev => prev.filter(n => n.id !== payload.old.id))
      })
      // Reservations
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reservations' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setReservations(prev => [...prev, payload.new].sort((a, b) => a.checkin.localeCompare(b.checkin)))
        }
        if (payload.eventType === 'UPDATE') {
          if (payload.new.is_checked_in) {
            setReservations(prev => prev.filter(r => r.id !== payload.new.id))
          } else {
            setReservations(prev => prev.map(r => r.id === payload.new.id ? payload.new : r))
          }
        }
        if (payload.eventType === 'DELETE') setReservations(prev => prev.filter(r => r.id !== payload.old.id))
      })
      // Cash Transactions
      .on('postgres_changes', { event: '*', schema: 'public', table: 'cash_transactions' }, (payload) => {
        if (payload.eventType === 'INSERT') setTransactions(prev => [payload.new, ...prev])
      })
      // Shift Handovers
      .on('postgres_changes', { event: '*', schema: 'public', table: 'shift_handovers' }, (payload) => {
        if (payload.eventType === 'INSERT' && payload.new.status === 'pending') {
          if (currentUser && payload.new.target_user_id === currentUser.id) {
            setPendingHandover(payload.new)
          }
        }
        if (payload.eventType === 'UPDATE' && payload.new.status !== 'pending') {
          setPendingHandover(null)
        }
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [currentUser])

  /* ── Auth Actions ── */
  const login = useCallback((user) => {
    setCurrentUser(user)
  }, [])

  const logout = useCallback(() => {
    setCurrentUser(null)
  }, [])

  /* ── Room Actions ── */
  const updateRoom = useCallback(async (id, updates) => {
    // Map camelCase to snake_case for Supabase if necessary
    const mappedUpdates = { ...updates }
    if (mappedUpdates.guestName !== undefined) {
      mappedUpdates.guest_name = mappedUpdates.guestName
      delete mappedUpdates.guestName
    }
    if (mappedUpdates.extraBed !== undefined) {
      mappedUpdates.extra_bed = mappedUpdates.extraBed
      delete mappedUpdates.extraBed
    }

    // Optimistic update
    setRooms(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r))
    await supabase.from('rooms').update(mappedUpdates).eq('id', id)
  }, [])

  const checkoutRoom = useCallback(async (id) => {
    setRooms(prev => prev.map(r => r.id === id ? { ...r, status: 'dirty', guest_name: '', extra_bed: false } : r))
    await supabase.from('rooms').update({ status: 'dirty', guest_name: '', extra_bed: false }).eq('id', id)
  }, [])

  const cleanRoom = useCallback(async (id) => {
    setRooms(prev => prev.map(r => r.id === id ? { ...r, status: 'empty' } : r))
    await supabase.from('rooms').update({ status: 'empty' }).eq('id', id)
  }, [])

  const processCheckIn = useCallback(async (reservationId, roomId, guestName) => {
    // Note: The internal state key is 'occupied' which maps to 'Dolu' in the UI.
    await supabase.from('reservations').update({ is_checked_in: true }).eq('id', reservationId)
    await supabase.from('rooms').update({ status: 'occupied', guest_name: guestName }).eq('id', roomId)
  }, [])

  /* ── Note Actions ── */
  const addNote = useCallback(async (roomNumber, text, guestName = '', severity = 'warning') => {
    await supabase.from('room_notes').insert({
      room_number: roomNumber,
      guest_name: guestName,
      text,
      severity
    })
  }, [])

  const resolveNote = useCallback(async (noteId) => {
    await supabase.from('room_notes').update({ resolved: true }).eq('id', noteId)
  }, [])

  const unresolveNote = useCallback(async (noteId) => {
    await supabase.from('room_notes').update({ resolved: false }).eq('id', noteId)
  }, [])

  const removeNote = useCallback(async (noteId) => {
    await supabase.from('room_notes').delete().eq('id', noteId)
  }, [])

  /* ── Reservation Actions ── */
  const createReservation = useCallback(async (resData) => {
    // If there is guest info, save/update guest
    if (resData.tc_no) {
      await addOrUpdateGuest({
        tc_no: resData.tc_no,
        full_name: resData.name,
        phone: resData.phone
      })
    }
    
    // Remove tc_no from resData as it's not in the reservations table yet, or keep it if we alter reservations.
    // For now, reservations table doesn't have tc_no. We just store guest in guests table.
    const dbResData = { ...resData }
    delete dbResData.tc_no

    await supabase.from('reservations').insert(dbResData)
  }, [])

  const deleteReservation = useCallback(async (id) => {
    await supabase.from('reservations').delete().eq('id', id)
  }, [])

  /* ── Guest Actions (CRM) ── */
  const searchGuestByTc = useCallback(async (tcNo) => {
    if (!tcNo || tcNo.length !== 11) return null
    const { data } = await supabase.from('guests').select('*').eq('tc_no', tcNo).maybeSingle()
    return data
  }, [])

  const addOrUpdateGuest = async (guestData) => {
    const { tc_no, full_name, phone } = guestData
    // Check if exists
    const { data } = await supabase.from('guests').select('*').eq('tc_no', tc_no).maybeSingle()
    
    if (data) {
      // Update last_visit and details
      await supabase.from('guests').update({
        full_name,
        phone: phone || data.phone,
        last_visit: new Date().toISOString()
      }).eq('tc_no', tc_no)
    } else {
      // Insert new
      await supabase.from('guests').insert({
        tc_no,
        full_name,
        phone
      })
    }
  }

  /* ── Cash Actions ── */
  const addTransaction = useCallback(async (txData) => {
    await supabase.from('cash_transactions').insert(txData)
  }, [])

  /* ── Handover Actions ── */
  const initiateHandover = useCallback(async ({ targetUserId, cashBalance, activeNotes, fromUser }) => {
    await supabase.from('shift_handovers').insert({
      from_user_id: fromUser.id,
      from_user_name: fromUser.name,
      target_user_id: targetUserId,
      cash_balance: cashBalance,
      active_notes: activeNotes
    })
    setCurrentUser(null)
  }, [])

  const acceptHandover = useCallback(async () => {
    if (pendingHandover) {
      await supabase.from('shift_handovers').update({ status: 'accepted' }).eq('id', pendingHandover.id)
      setPendingHandover(null)
    }
  }, [pendingHandover])

  const value = {
    currentUser, login, logout, users,
    pendingHandover, initiateHandover, acceptHandover,
    rooms, updateRoom, checkoutRoom, cleanRoom, processCheckIn,
    notes, addNote, resolveNote, unresolveNote, removeNote,
    reservations, createReservation, deleteReservation,
    transactions, addTransaction,
    searchGuestByTc, addOrUpdateGuest
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be used within AppProvider')
  return ctx
}
