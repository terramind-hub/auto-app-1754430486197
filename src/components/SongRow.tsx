'use client'

import { useState } from 'react'
import { useMusic } from '@/contexts/MusicContext'
import { PlayIcon, PauseIcon, HeartIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/solid'
import { HeartIcon as HeartOutline } from '@heroicons/react/24/outline'
import { formatTime } from '@/utils/formatTime'
import { Song } from '@/types/music'

interface SongRowProps {
  song: Song
  index: number
  showAddedDate?: boolean
  showAlbum?: boolean
}

export default function SongRow({ song, index, showAddedDate = false, showAlbum = true }: SongRowProps) {
  const [isHovered, setIsHovered] = useState(false)
  const {
    currentSong,
    isPlaying,
    playTrack,
    pauseTrack,
    likedSongs,
    addToLiked,
    removeFromLiked,
  } = useMusic()

  const isCurrentSong = currentSong?.id === song.id
  const isLiked = likedSongs.some(likedSong => likedSong.id === song.id)

  const handlePlayPause = () => {
    if (isCurrentSong && isPlaying) {
      pauseTrack()
    } else {
      playTrack(song)
    }
  }

  const handleLikeToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isLiked) {
      removeFromLiked(song.id)
    } else {
      addToLiked(song)
    }
  }

  const formatAddedDate = (dateString?: string) => {
    if (!dateString) return 'Unknown'
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return '1 day ago'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
    return date.toLocaleDateString()
  }

  return (
    <div
      className="song-row group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handlePlayPause}
    >
      {/* Index/Play Button */}
      <div className="col-span-1 flex items-center">
        {isHovered || isCurrentSong ? (
          <button className="text-white hover:scale-110 transition-transform">
            {isCurrentSong && isPlaying ? (
              <PauseIcon className="w-4 h-4" />
            ) : (
              <PlayIcon className="w-4 h-4" />
            )}
          </button>
        ) : (
          <span className={`text-sm ${isCurrentSong ? 'text-spotify-green' : 'text-spotify-lightgray'}`}>
            {index}
          </span>
        )}
      </div>

      {/* Song Info */}
      <div className="col-span-5 flex items-center space-x-3">
        <img
          src={song.image}
          alt={song.title}
          className="w-10 h-10 rounded object-cover"
        />
        <div className="min-w-0">
          <h4 className={`font-medium truncate ${isCurrentSong ? 'text-spotify-green' : 'text-white'}`}>
            {song.title}
          </h4>
          <p className="text-spotify-lightgray text-sm truncate">{song.artist}</p>
        </div>
      </div>

      {/* Album */}
      {showAlbum && (
        <div className="col-span-3 flex items-center">
          <span className="text-spotify-lightgray text-sm truncate">{song.album}</span>
        </div>
      )}

      {/* Added Date */}
      {showAddedDate && (
        <div className="col-span-2 flex items-center">
          <span className="text-spotify-lightgray text-sm">
            {formatAddedDate(song.addedAt)}
          </span>
        </div>
      )}

      {/* Actions */}
      <div className="col-span-1 flex items-center justify-end space-x-2">
        <button
          onClick={handleLikeToggle}
          className={`control-button opacity-0 group-hover:opacity-100 transition-opacity ${
            isLiked ? 'text-spotify-green opacity-100' : ''
          }`}
        >
          {isLiked ? (
            <HeartIcon className="w-4 h-4" />
          ) : (
            <HeartOutline className="w-4 h-4" />
          )}
        </button>
        
        <span className="text-spotify-lightgray text-sm">
          {formatTime(song.duration)}
        </span>
        
        <button className="control-button opacity-0 group-hover:opacity-100 transition-opacity">
          <EllipsisHorizontalIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}