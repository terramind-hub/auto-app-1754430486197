export interface Song {
  id: string
  title: string
  artist: string
  album: string
  duration: number
  image: string
  audioUrl?: string
  addedAt?: string
}

export interface Playlist {
  id: string
  name: string
  description: string
  image: string
  songs: Song[]
  createdAt: string
}

export interface Artist {
  id: string
  name: string
  image: string
  followers: number
  genres: string[]
}

export interface Album {
  id: string
  title: string
  artist: string
  image: string
  releaseDate: string
  songs: Song[]
}

export interface SearchResults {
  songs: Song[]
  artists: Artist[]
  albums: Album[]
  playlists: Playlist[]
}

export interface MusicState {
  currentSong: Song | null
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isShuffle: boolean
  repeatMode: 'off' | 'all' | 'one'
  queue: Song[]
  currentIndex: number
  recentlyPlayed: Song[]
  likedSongs: Song[]
  userPlaylists: Playlist[]
  featuredPlaylists: Playlist[]
  searchResults: SearchResults
}

export type MusicAction =
  | { type: 'PLAY_TRACK'; payload: Song }
  | { type: 'PAUSE_TRACK' }
  | { type: 'NEXT_TRACK' }
  | { type: 'PREVIOUS_TRACK' }
  | { type: 'TOGGLE_SHUFFLE' }
  | { type: 'TOGGLE_REPEAT' }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'SEEK_TO'; payload: number }
  | { type: 'UPDATE_TIME'; payload: { currentTime: number; duration: number } }
  | { type: 'ADD_TO_LIKED'; payload: Song }
  | { type: 'REMOVE_FROM_LIKED'; payload: string }
  | { type: 'CREATE_PLAYLIST'; payload: string }
  | { type: 'ADD_TO_PLAYLIST'; payload: { playlistId: string; song: Song } }
  | { type: 'REMOVE_FROM_PLAYLIST'; payload: { playlistId: string; songId: string } }
  | { type: 'SET_SEARCH_RESULTS'; payload: SearchResults }