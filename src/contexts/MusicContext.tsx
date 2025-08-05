'use client'

import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { mockSongs, mockPlaylists, mockArtists, mockAlbums } from '@/data/mockData'
import { Song, Playlist, Artist, Album, MusicState, MusicAction } from '@/types/music'

interface MusicContextType extends MusicState {
  playTrack: (song: Song) => void
  pauseTrack: () => void
  nextTrack: () => void
  previousTrack: () => void
  toggleShuffle: () => void
  toggleRepeat: () => void
  setVolume: (volume: number) => void
  seekTo: (time: number) => void
  addToLiked: (song: Song) => void
  removeFromLiked: (songId: string) => void
  createPlaylist: (name: string) => void
  addToPlaylist: (playlistId: string, song: Song) => void
  removeFromPlaylist: (playlistId: string, songId: string) => void
  searchContent: (query: string) => void
}

const MusicContext = createContext<MusicContextType | undefined>(undefined)

const initialState: MusicState = {
  currentSong: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  isShuffle: false,
  repeatMode: 'off',
  queue: [],
  currentIndex: 0,
  recentlyPlayed: mockSongs.slice(0, 10),
  likedSongs: mockSongs.slice(0, 5),
  userPlaylists: mockPlaylists.slice(0, 3),
  featuredPlaylists: mockPlaylists,
  searchResults: {
    songs: [],
    artists: [],
    albums: [],
    playlists: [],
  },
}

function musicReducer(state: MusicState, action: MusicAction): MusicState {
  switch (action.type) {
    case 'PLAY_TRACK':
      return {
        ...state,
        currentSong: action.payload,
        isPlaying: true,
        queue: state.queue.length === 0 ? [action.payload] : state.queue,
        currentIndex: state.queue.findIndex(song => song.id === action.payload.id) || 0,
      }
    
    case 'PAUSE_TRACK':
      return {
        ...state,
        isPlaying: false,
      }
    
    case 'NEXT_TRACK':
      const nextIndex = state.isShuffle 
        ? Math.floor(Math.random() * state.queue.length)
        : (state.currentIndex + 1) % state.queue.length
      
      return {
        ...state,
        currentSong: state.queue[nextIndex],
        currentIndex: nextIndex,
        currentTime: 0,
      }
    
    case 'PREVIOUS_TRACK':
      const prevIndex = state.currentIndex === 0 
        ? state.queue.length - 1 
        : state.currentIndex - 1
      
      return {
        ...state,
        currentSong: state.queue[prevIndex],
        currentIndex: prevIndex,
        currentTime: 0,
      }
    
    case 'TOGGLE_SHUFFLE':
      return {
        ...state,
        isShuffle: !state.isShuffle,
      }
    
    case 'TOGGLE_REPEAT':
      const modes: Array<'off' | 'all' | 'one'> = ['off', 'all', 'one']
      const currentModeIndex = modes.indexOf(state.repeatMode)
      const nextMode = modes[(currentModeIndex + 1) % modes.length]
      
      return {
        ...state,
        repeatMode: nextMode,
      }
    
    case 'SET_VOLUME':
      return {
        ...state,
        volume: action.payload,
      }
    
    case 'SEEK_TO':
      return {
        ...state,
        currentTime: action.payload,
      }
    
    case 'UPDATE_TIME':
      return {
        ...state,
        currentTime: action.payload.currentTime,
        duration: action.payload.duration,
      }
    
    case 'ADD_TO_LIKED':
      if (state.likedSongs.find(song => song.id === action.payload.id)) {
        return state
      }
      return {
        ...state,
        likedSongs: [...state.likedSongs, action.payload],
      }
    
    case 'REMOVE_FROM_LIKED':
      return {
        ...state,
        likedSongs: state.likedSongs.filter(song => song.id !== action.payload),
      }
    
    case 'CREATE_PLAYLIST':
      const newPlaylist: Playlist = {
        id: Date.now().toString(),
        name: action.payload,
        description: '',
        image: 'https://via.placeholder.com/300x300?text=Playlist',
        songs: [],
        createdAt: new Date().toISOString(),
      }
      
      return {
        ...state,
        userPlaylists: [...state.userPlaylists, newPlaylist],
      }
    
    case 'ADD_TO_PLAYLIST':
      return {
        ...state,
        userPlaylists: state.userPlaylists.map(playlist => 
          playlist.id === action.payload.playlistId
            ? { ...playlist, songs: [...playlist.songs, action.payload.song] }
            : playlist
        ),
      }
    
    case 'REMOVE_FROM_PLAYLIST':
      return {
        ...state,
        userPlaylists: state.userPlaylists.map(playlist => 
          playlist.id === action.payload.playlistId
            ? { ...playlist, songs: playlist.songs.filter(song => song.id !== action.payload.songId) }
            : playlist
        ),
      }
    
    case 'SET_SEARCH_RESULTS':
      return {
        ...state,
        searchResults: action.payload,
      }
    
    default:
      return state
  }
}

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(musicReducer, initialState)

  const playTrack = (song: Song) => {
    dispatch({ type: 'PLAY_TRACK', payload: song })
  }

  const pauseTrack = () => {
    dispatch({ type: 'PAUSE_TRACK' })
  }

  const nextTrack = () => {
    dispatch({ type: 'NEXT_TRACK' })
  }

  const previousTrack = () => {
    dispatch({ type: 'PREVIOUS_TRACK' })
  }

  const toggleShuffle = () => {
    dispatch({ type: 'TOGGLE_SHUFFLE' })
  }

  const toggleRepeat = () => {
    dispatch({ type: 'TOGGLE_REPEAT' })
  }

  const setVolume = (volume: number) => {
    dispatch({ type: 'SET_VOLUME', payload: volume })
  }

  const seekTo = (time: number) => {
    dispatch({ type: 'SEEK_TO', payload: time })
  }

  const addToLiked = (song: Song) => {
    dispatch({ type: 'ADD_TO_LIKED', payload: song })
  }

  const removeFromLiked = (songId: string) => {
    dispatch({ type: 'REMOVE_FROM_LIKED', payload: songId })
  }

  const createPlaylist = (name: string) => {
    dispatch({ type: 'CREATE_PLAYLIST', payload: name })
  }

  const addToPlaylist = (playlistId: string, song: Song) => {
    dispatch({ type: 'ADD_TO_PLAYLIST', payload: { playlistId, song } })
  }

  const removeFromPlaylist = (playlistId: string, songId: string) => {
    dispatch({ type: 'REMOVE_FROM_PLAYLIST', payload: { playlistId, songId } })
  }

  const searchContent = (query: string) => {
    const lowerQuery = query.toLowerCase()
    
    const songs = mockSongs.filter(song => 
      song.title.toLowerCase().includes(lowerQuery) ||
      song.artist.toLowerCase().includes(lowerQuery)
    )
    
    const artists = mockArtists.filter(artist => 
      artist.name.toLowerCase().includes(lowerQuery)
    )
    
    const albums = mockAlbums.filter(album => 
      album.title.toLowerCase().includes(lowerQuery) ||
      album.artist.toLowerCase().includes(lowerQuery)
    )
    
    const playlists = mockPlaylists.filter(playlist => 
      playlist.name.toLowerCase().includes(lowerQuery)
    )
    
    dispatch({
      type: 'SET_SEARCH_RESULTS',
      payload: { songs, artists, albums, playlists }
    })
  }

  // Simulate audio time updates
  useEffect(() => {
    if (state.isPlaying && state.currentSong) {
      const interval = setInterval(() => {
        dispatch({
          type: 'UPDATE_TIME',
          payload: {
            currentTime: Math.min(state.currentTime + 1, state.duration || 180),
            duration: state.duration || 180,
          }
        })
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [state.isPlaying, state.currentTime, state.duration])

  return (
    <MusicContext.Provider
      value={{
        ...state,
        playTrack,
        pauseTrack,
        nextTrack,
        previousTrack,
        toggleShuffle,
        toggleRepeat,
        setVolume,
        seekTo,
        addToLiked,
        removeFromLiked,
        createPlaylist,
        addToPlaylist,
        removeFromPlaylist,
        searchContent,
      }}
    >
      {children}
    </MusicContext.Provider>
  )
}

export function useMusic() {
  const context = useContext(MusicContext)
  if (context === undefined) {
    throw new Error('useMusic must be used within a MusicProvider')
  }
  return context
}