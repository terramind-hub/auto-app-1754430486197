'use client'

import { useState } from 'react'
import { useMusic } from '@/contexts/MusicContext'
import PlaylistCard from '@/components/PlaylistCard'
import SongRow from '@/components/SongRow'
import { PlusIcon, ListBulletIcon, Squares2X2Icon } from '@heroicons/react/24/outline'

export default function Library() {
  const { userPlaylists, likedSongs, createPlaylist } = useMusic()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filter, setFilter] = useState<'all' | 'playlists' | 'artists' | 'albums'>('all')

  const handleCreatePlaylist = () => {
    const name = prompt('Enter playlist name:')
    if (name) {
      createPlaylist(name)
    }
  }

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'playlists', label: 'Playlists' },
    { key: 'artists', label: 'Artists' },
    { key: 'albums', label: 'Albums' },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Your Library</h1>
        <div className="flex items-center space-x-4">
          <button
            onClick={handleCreatePlaylist}
            className="control-button hover:text-white"
          >
            <PlusIcon className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('list')}
              className={`control-button ${viewMode === 'list' ? 'text-white' : ''}`}
            >
              <ListBulletIcon className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`control-button ${viewMode === 'grid' ? 'text-white' : ''}`}
            >
              <Squares2X2Icon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex space-x-2">
        {filters.map((filterOption) => (
          <button
            key={filterOption.key}
            onClick={() => setFilter(filterOption.key as any)}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              filter === filterOption.key
                ? 'bg-white text-black'
                : 'bg-spotify-dark text-spotify-lightgray hover:text-white'
            }`}
          >
            {filterOption.label}
          </button>
        ))}
      </div>

      {/* Liked Songs */}
      <div className="bg-spotify-dark p-4 rounded-lg flex items-center space-x-4 hover:bg-gray-800 transition-colors cursor-pointer">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-700 to-blue-300 rounded flex items-center justify-center">
          <span className="text-2xl">♥</span>
        </div>
        <div>
          <h3 className="font-semibold text-white">Liked Songs</h3>
          <p className="text-spotify-lightgray text-sm">{likedSongs.length} songs</p>
        </div>
      </div>

      {/* Content */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {userPlaylists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {userPlaylists.map((playlist) => (
            <div key={playlist.id} className="flex items-center space-x-4 p-2 hover:bg-spotify-dark rounded-lg transition-colors cursor-pointer">
              <img
                src={playlist.image}
                alt={playlist.name}
                className="w-12 h-12 rounded object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-white">{playlist.name}</h3>
                <p className="text-spotify-lightgray text-sm">
                  Playlist • {playlist.songs.length} songs
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recently Added */}
      <section>
        <h2 className="text-xl font-bold mb-4">Recently added</h2>
        <div className="space-y-2">
          {likedSongs.slice(0, 5).map((song, index) => (
            <SongRow key={song.id} song={song} index={index + 1} showAddedDate />
          ))}
        </div>
      </section>
    </div>
  )
}