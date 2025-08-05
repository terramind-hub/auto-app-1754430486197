'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HomeIcon, MagnifyingGlassIcon, BuildingLibraryIcon, PlusIcon, HeartIcon } from '@heroicons/react/24/outline'
import { HomeIcon as HomeIconSolid, MagnifyingGlassIcon as SearchIconSolid, BuildingLibraryIcon as LibraryIconSolid } from '@heroicons/react/24/solid'
import { useMusic } from '@/contexts/MusicContext'

export default function Sidebar() {
  const pathname = usePathname()
  const { userPlaylists, createPlaylist } = useMusic()

  const handleCreatePlaylist = () => {
    const name = prompt('Enter playlist name:')
    if (name) {
      createPlaylist(name)
    }
  }

  const navigation = [
    {
      name: 'Home',
      href: '/',
      icon: HomeIcon,
      iconSolid: HomeIconSolid,
    },
    {
      name: 'Search',
      href: '/search',
      icon: MagnifyingGlassIcon,
      iconSolid: SearchIconSolid,
    },
    {
      name: 'Your Library',
      href: '/library',
      icon: BuildingLibraryIcon,
      iconSolid: LibraryIconSolid,
    },
  ]

  return (
    <div className="w-64 bg-spotify-black p-6 flex flex-col">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Spotify</h1>
      </div>

      {/* Main Navigation */}
      <nav className="space-y-2 mb-8">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          const Icon = isActive ? item.iconSolid : item.icon
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
            >
              <Icon className="w-6 h-6" />
              <span className="font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Playlist Actions */}
      <div className="space-y-2 mb-6">
        <button
          onClick={handleCreatePlaylist}
          className="sidebar-item w-full justify-start"
        >
          <PlusIcon className="w-6 h-6" />
          <span className="font-medium">Create Playlist</span>
        </button>
        
        <Link href="/liked" className="sidebar-item">
          <div className="w-6 h-6 bg-gradient-to-br from-purple-700 to-blue-300 rounded flex items-center justify-center">
            <HeartIcon className="w-4 h-4 text-white" />
          </div>
          <span className="font-medium">Liked Songs</span>
        </Link>
      </div>

      {/* Divider */}
      <div className="border-t border-spotify-gray mb-4"></div>

      {/* User Playlists */}
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-2">
          {userPlaylists.map((playlist) => (
            <Link
              key={playlist.id}
              href={`/playlist/${playlist.id}`}
              className="block text-spotify-lightgray hover:text-white transition-colors duration-200 cursor-pointer p-2 rounded-md hover:bg-spotify-dark"
            >
              <span className="text-sm">{playlist.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Install App */}
      <div className="mt-auto pt-4 border-t border-spotify-gray">
        <button className="text-spotify-lightgray hover:text-white transition-colors duration-200 text-sm">
          Install App
        </button>
      </div>
    </div>
  )
}