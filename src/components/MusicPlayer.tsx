'use client'

import { useMusic } from '@/contexts/MusicContext'
import { PlayIcon, PauseIcon, ForwardIcon, BackwardIcon, ArrowPathIcon, ArrowsRightLeftIcon, SpeakerWaveIcon, HeartIcon } from '@heroicons/react/24/solid'
import { HeartIcon as HeartOutline } from '@heroicons/react/24/outline'
import { formatTime } from '@/utils/formatTime'

export default function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    isShuffle,
    repeatMode,
    playTrack,
    pauseTrack,
    nextTrack,
    previousTrack,
    toggleShuffle,
    toggleRepeat,
    setVolume,
    seekTo,
    likedSongs,
    addToLiked,
    removeFromLiked,
  } = useMusic()

  if (!currentSong) {
    return null
  }

  const isLiked = likedSongs.some(song => song.id === currentSong.id)
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = (parseFloat(e.target.value) / 100) * duration
    seekTo(newTime)
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value) / 100)
  }

  const handleLikeToggle = () => {
    if (isLiked) {
      removeFromLiked(currentSong.id)
    } else {
      addToLiked(currentSong)
    }
  }

  const getRepeatIcon = () => {
    switch (repeatMode) {
      case 'one':
        return (
          <div className="relative">
            <ArrowPathIcon className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 text-xs bg-spotify-green text-black rounded-full w-3 h-3 flex items-center justify-center text-[10px]">1</span>
          </div>
        )
      case 'all':
        return <ArrowPathIcon className="w-5 h-5 text-spotify-green" />
      default:
        return <ArrowPathIcon className="w-5 h-5" />
    }
  }

  return (
    <div className="bg-spotify-dark border-t border-spotify-gray px-4 py-3 flex items-center justify-between">
      {/* Current Song Info */}
      <div className="flex items-center space-x-4 w-1/4">
        <img
          src={currentSong.image}
          alt={currentSong.title}
          className="w-14 h-14 rounded object-cover"
        />
        <div className="min-w-0">
          <h4 className="text-white text-sm font-medium truncate">{currentSong.title}</h4>
          <p className="text-spotify-lightgray text-xs truncate">{currentSong.artist}</p>
        </div>
        <button
          onClick={handleLikeToggle}
          className={`control-button ${isLiked ? 'text-spotify-green' : ''}`}
        >
          {isLiked ? (
            <HeartIcon className="w-4 h-4" />
          ) : (
            <HeartOutline className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center space-y-2 w-1/2">
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleShuffle}
            className={`control-button ${isShuffle ? 'text-spotify-green' : ''}`}
          >
            <ArrowsRightLeftIcon className="w-5 h-5" />
          </button>
          
          <button onClick={previousTrack} className="control-button">
            <BackwardIcon className="w-5 h-5" />
          </button>
          
          <button
            onClick={isPlaying ? pauseTrack : () => playTrack(currentSong)}
            className="play-button"
          >
            {isPlaying ? (
              <PauseIcon className="w-6 h-6" />
            ) : (
              <PlayIcon className="w-6 h-6" />
            )}
          </button>
          
          <button onClick={nextTrack} className="control-button">
            <ForwardIcon className="w-5 h-5" />
          </button>
          
          <button
            onClick={toggleRepeat}
            className={`control-button ${repeatMode !== 'off' ? 'text-spotify-green' : ''}`}
          >
            {getRepeatIcon()}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center space-x-2 w-full">
          <span className="text-xs text-spotify-lightgray w-10 text-right">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            className="progress-bar flex-1"
          />
          <span className="text-xs text-spotify-lightgray w-10">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Volume Control */}
      <div className="flex items-center space-x-2 w-1/4 justify-end">
        <SpeakerWaveIcon className="w-5 h-5 text-spotify-lightgray" />
        <input
          type="range"
          min="0"
          max="100"
          value={volume * 100}
          onChange={handleVolumeChange}
          className="volume-slider w-24"
        />
      </div>
    </div>
  )
}