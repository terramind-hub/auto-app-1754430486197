'use client'

import { useState } from 'react'
import { useMusic } from '@/contexts/MusicContext'
import SearchInput from '@/components/SearchInput'
import SongRow from '@/components/SongRow'
import PlaylistCard from '@/components/PlaylistCard'
import ArtistCard from '@/components/ArtistCard'
import AlbumCard from '@/components/AlbumCard'

export default function Search() {
  const [query, setQuery] = useState('')
  const { searchResults, searchContent } = useMusic()

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery)
    searchContent(searchQuery)
  }

  const browseCategories = [
    { name: 'Pop', color: 'bg-pink-500', image: '/api/placeholder/300/300' },
    { name: 'Hip-Hop', color: 'bg-orange-500', image: '/api/placeholder/300/300' },
    { name: 'Rock', color: 'bg-red-500', image: '/api/placeholder/300/300' },
    { name: 'Jazz', color: 'bg-blue-500', image: '/api/placeholder/300/300' },
    { name: 'Electronic', color: 'bg-purple-500', image: '/api/placeholder/300/300' },
    { name: 'Classical', color: 'bg-green-500', image: '/api/placeholder/300/300' },
  ]

  return (
    <div className="p-6 space-y-8">
      <div className="max-w-md">
        <SearchInput onSearch={handleSearch} />
      </div>

      {!query ? (
        <div>
          <h2 className="text-2xl font-bold mb-6">Browse all</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {browseCategories.map((category) => (
              <div
                key={category.name}
                className={`${category.color} p-4 rounded-lg h-32 relative overflow-hidden cursor-pointer hover:scale-105 transition-transform`}
              >
                <h3 className="text-xl font-bold text-white">{category.name}</h3>
                <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-black bg-opacity-20 rounded-lg transform rotate-12"></div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Top Result */}
          {searchResults.songs.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4">Top result</h2>
              <div className="bg-spotify-dark p-6 rounded-lg max-w-md">
                <img
                  src={searchResults.songs[0].image}
                  alt={searchResults.songs[0].title}
                  className="w-24 h-24 rounded-lg mb-4"
                />
                <h3 className="text-2xl font-bold mb-2">{searchResults.songs[0].title}</h3>
                <p className="text-spotify-lightgray mb-4">{searchResults.songs[0].artist}</p>
                <span className="bg-spotify-black px-3 py-1 rounded-full text-sm">Song</span>
              </div>
            </section>
          )}

          {/* Songs */}
          {searchResults.songs.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4">Songs</h2>
              <div className="space-y-2">
                {searchResults.songs.slice(0, 4).map((song, index) => (
                  <SongRow key={song.id} song={song} index={index + 1} />
                ))}
              </div>
            </section>
          )}

          {/* Artists */}
          {searchResults.artists.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4">Artists</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {searchResults.artists.map((artist) => (
                  <ArtistCard key={artist.id} artist={artist} />
                ))}
              </div>
            </section>
          )}

          {/* Albums */}
          {searchResults.albums.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4">Albums</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {searchResults.albums.map((album) => (
                  <AlbumCard key={album.id} album={album} />
                ))}
              </div>
            </section>
          )}

          {/* Playlists */}
          {searchResults.playlists.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4">Playlists</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {searchResults.playlists.map((playlist) => (
                  <PlaylistCard key={playlist.id} playlist={playlist} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}