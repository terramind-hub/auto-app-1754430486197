'use client'

import { useState } from 'react'
import { useMusic } from '@/contexts/MusicContext'
import { PlayIcon, PauseIcon } from '@heroicons/react/24/solid'
import { Playlist } from '@/types/music'

interface PlaylistCardProps {
  playlist: Playlist
}

export default function PlaylistCard({ playlist }: PlaylistCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { currentSong, isPlaying, playTrack, pauseTrack } = useMusic()

  const isCurrentPlaylist = playlist.songs.some(song => song.id === currentSong?.id)
  const isPlaylistPlaying = isCurrentPlaylist && isPlaying

  const handlePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (playlist.songs.length === 0) return

    if (isPlaylistPlaying) {
      pauseTrack()
    } else {
      playTrack(playlist.songs[0])
    }
  }

  return (
    <div
      className="card group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative mb-4">
        <img
          src={playlist.image}
          alt={playlist.name}
          className="w-full aspect-square object-cover rounded-lg shadow-lg"
        />
        
        {/* Play Button Overlay */}
        <button
          onClick={handlePlayPause}
          className={`absolute bottom-2 right-2 play-button transition-all duration-300 ${
            isHovered || isPlaylistPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          {isPlaylistPlaying ? (
            <PauseIcon className="w-5 h-5" />
          ) : (
            <PlayIcon className="w-5 h-5" />
          )}
        </button>
      </div>
      
      <div>
        <h3 className="font-semibold text-white mb-1 truncate">{playlist.name}</h3>
        <p className="text-spotify-lightgray text-sm line-clamp-2">
          {playlist.description || `${playlist.songs.length} songs`}
        </p>
      </div>
    </div>
  )
}