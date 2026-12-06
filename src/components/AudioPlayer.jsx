import { useEffect, useRef, useState } from 'react';
import { EVENT_INFO } from '../data/eventData';
import { VolumeIcon } from './Icons';

export function AudioPlayer() {
  const audioRef = useRef(null);
  const userMutedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);

  useEffect(() => {
    const audio = new Audio(EVENT_INFO.audio.src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = volume;
    audioRef.current = audio;

    const startPlayback = async () => {
      if (userMutedRef.current || !audioRef.current) return;
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        removeUnlockListeners();
      } catch {
        // Browser blocked autoplay before first gesture; unlock listeners remain active.
        setIsPlaying(false);
      }
    };

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', startPlayback);
      window.removeEventListener('keydown', startPlayback);
      window.removeEventListener('touchstart', startPlayback);
    };

    window.addEventListener('pointerdown', startPlayback, { passive: true });
    window.addEventListener('keydown', startPlayback, { passive: true });
    window.addEventListener('touchstart', startPlayback, { passive: true });

    startPlayback();

    return () => {
      removeUnlockListeners();
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  const toggleMute = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isMuted && isPlaying) {
      userMutedRef.current = true;
      audio.muted = true;
      setIsMuted(true);
      return;
    }

    userMutedRef.current = false;
    audio.muted = false;
    setIsMuted(false);

    if (!isPlaying) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleVolumeChange = (e) => {
    const nextVolume = Number(e.target.value);
    setVolume(nextVolume);
    if (audioRef.current) {
      audioRef.current.volume = nextVolume;
      if (nextVolume > 0 && isMuted) {
        userMutedRef.current = false;
        audioRef.current.muted = false;
        setIsMuted(false);
      }
    }
  };

  return (
    <aside className="audio-widget" aria-label="Background music player">
      <button
        type="button"
        className="audio-btn"
        onClick={toggleMute}
        aria-pressed={isMuted}
        aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
        title={EVENT_INFO.audio.title}
      >
        <VolumeIcon muted={isMuted || !isPlaying} size={17} />
        <span>{isMuted ? 'Unmute' : isPlaying ? 'Mute' : 'Play Music'}</span>
      </button>

      {!isMuted && isPlaying && (
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={handleVolumeChange}
          aria-label="Music volume"
          className="audio-slider"
        />
      )}
    </aside>
  );
}
