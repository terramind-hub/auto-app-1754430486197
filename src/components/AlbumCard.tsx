'use client'

import { useState } from 'react'
import { useMusic } from '@/contexts/MusicContext'
import { PlayIcon, PauseIcon } from '@heroicons/react/24/solid'
import { Album } from '@/types/music'

interface AlbumCardProps {
  album: Album
}

export default function AlbumCard({ album }: AlbumCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { currentSong, isPlaying, playTrack, pauseTrack } = useMusic()

  const isCurrentAlbum = album.songs.some(song => song.id === currentSong?.id)
  const isAlbumPlaying = isCurrentAlbum && isPlaying

  const handlePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (album.songs.length === 0) return

    if (isAlbumPlaying) {
      pauseTrack()
    } else {
      playTrack(album.songs[0])
    }
  }

  const formatReleaseDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.getFullYear().toString()
  }

  return (
    <div
      className="card group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative mb-4">
        <img
          src={album.image}
          alt={album.title}
          className="w-full aspect-square object-cover rounded-lg shadow-lg"
        />
        
        {/* Play Button Overlay */}
        <button
          onClick={handlePlayPause}
          className={`absolute bottom-2 right-2 play-button transition-all duration-300 ${
            isHovered || isAlbumPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          {isAlbumPlaying ? (
            <PauseIcon className="w-5 h-5" />
          ) : (
            <PlayIcon className="w-5 h-5" />
          )}
        </button>
      </div>
      
      <div>
        <h3 className="font-semibold text-white mb-1 truncate">{album.title}</h3>
        <p className="text-spotify-lightgray text-sm mb-1 truncate">{album.artist}</p>
        <p className="text-spotify-lightgray text-xs">
          {formatReleaseDate(album.releaseDate)} • Album
        </p>
      </div>
    </div>
  )
}