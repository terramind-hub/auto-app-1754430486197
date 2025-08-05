'use client'

import { useState } from 'react'
import { PlayIcon, PauseIcon } from '@heroicons/react/24/solid'
import { Artist } from '@/types/music'

interface ArtistCardProps {
  artist: Artist
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const formatFollowers = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M followers`
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K followers`
    }
    return `${count} followers`
  }

  return (
    <div
      className="card group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative mb-4">
        <img
          src={artist.image}
          alt={artist.name}
          className="w-full aspect-square object-cover rounded-full shadow-lg"
        />
        
        {/* Play Button Overlay */}
        <button
          className={`absolute bottom-2 right-2 play-button transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <PlayIcon className="w-5 h-5" />
        </button>
      </div>
      
      <div className="text-center">
        <h3 className="font-semibold text-white mb-1 truncate">{artist.name}</h3>
        <p className="text-spotify-lightgray text-sm mb-2">
          {formatFollowers(artist.followers)}
        </p>
        <div className="flex flex-wrap justify-center gap-1">
          {artist.genres.slice(0, 2).map((genre) => (
            <span
              key={genre}
              className="text-xs bg-spotify-gray text-spotify-lightgray px-2 py-1 rounded-full"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}