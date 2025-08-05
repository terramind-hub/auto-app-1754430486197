'use client'

import { useMusic } from '@/contexts/MusicContext'
import PlaylistCard from '@/components/PlaylistCard'
import SongRow from '@/components/SongRow'
import { PlayIcon } from '@heroicons/react/24/solid'

export default function Home() {
  const { recentlyPlayed, featuredPlaylists, playTrack } = useMusic()

  const handlePlayAll = () => {
    if (recentlyPlayed.length > 0) {
      playTrack(recentlyPlayed[0])
    }
  }

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Good evening</h1>
        <button
          onClick={handlePlayAll}
          className="play-button"
        >
          <PlayIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Quick Access */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-spotify-dark p-4 rounded-lg flex items-center space-x-4 hover:bg-gray-800 transition-colors cursor-pointer">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-700 to-blue-300 rounded flex items-center justify-center">
            <span className="text-2xl">♥</span>
          </div>
          <span className="font-semibold">Liked Songs</span>
        </div>
        
        {featuredPlaylists.slice(0, 5).map((playlist) => (
          <div key={playlist.id} className="bg-spotify-dark p-4 rounded-lg flex items-center space-x-4 hover:bg-gray-800 transition-colors cursor-pointer">
            <img
              src={playlist.image}
              alt={playlist.name}
              className="w-16 h-16 rounded object-cover"
            />
            <span className="font-semibold">{playlist.name}</span>
          </div>
        ))}
      </div>

      {/* Recently Played */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Recently played</h2>
        <div className="space-y-2">
          {recentlyPlayed.slice(0, 5).map((track, index) => (
            <SongRow key={`${track.id}-${index}`} song={track} index={index + 1} />
          ))}
        </div>
      </section>

      {/* Featured Playlists */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Made for you</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {featuredPlaylists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>
    </div>
  )
}