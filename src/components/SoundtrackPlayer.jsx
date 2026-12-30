'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Repeat, ChevronDown, Disc3 } from 'lucide-react';
import { withBasePath } from '../utils/base-path.js';
import { playUiTone } from '../utils/sound.js';

export const SOUNDTRACK_META = {
  title: 'Rob Dougan - Clubbed to Death (Kurayamino Variation)',
  artist: 'Rob Dougan',
  album: 'Furious Angels',
  src: '/assets/audio/clubbed-to-death-kurayamino.mp3',
  defaultVolume: 0.45,
};

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function SoundtrackPlayer({ soundOn = false }) {
  const audioRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [loop, setLoop] = useState(true);
  const [volume, setVolume] = useState(SOUNDTRACK_META.defaultVolume);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  const audioSrc = withBasePath(SOUNDTRACK_META.src);

  useEffect(() => {
    const savedVol = Number(window.localStorage.getItem('dc-ost-volume'));
    if (Number.isFinite(savedVol) && savedVol >= 0 && savedVol <= 1) {
      setVolume(savedVol);
    }
    const savedMuted = window.localStorage.getItem('dc-ost-muted') === '1';
    if (savedMuted) setMuted(true);
    const savedLoop = window.localStorage.getItem('dc-ost-loop');
    if (savedLoop === '0') setLoop(false);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted;
    audio.loop = loop;
  }, [volume, muted, loop]);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('dc-ost-state', {
        detail: { isPlaying, muted, volume, loop, expanded },
      })
    );
  }, [isPlaying, muted, volume, loop, expanded]);

  useEffect(() => {
    const onExternalToggle = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (audio.paused) {
        setErrorMsg('');
        audio.play().catch(() => {
          setErrorMsg('Press play inside the dock to unlock browser audio.');
        });
      } else {
        audio.pause();
      }
    };
    const onExternalVolume = (e) => {
      const next = Number(e?.detail);
      if (Number.isFinite(next) && next >= 0 && next <= 1) {
        setVolume(next);
        window.localStorage.setItem('dc-ost-volume', String(next));
        if (next > 0 && muted) {
          setMuted(false);
          window.localStorage.setItem('dc-ost-muted', '0');
        }
      }
    };
    const onExternalOpen = () => setExpanded(true);

    window.addEventListener('dc-ost-toggle', onExternalToggle);
    window.addEventListener('dc-ost-volume-change', onExternalVolume);
    window.addEventListener('dc-ost-open', onExternalOpen);
    return () => {
      window.removeEventListener('dc-ost-toggle', onExternalToggle);
      window.removeEventListener('dc-ost-volume-change', onExternalVolume);
      window.removeEventListener('dc-ost-open', onExternalOpen);
    };
  }, [muted]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setErrorMsg('');
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setErrorMsg('Playback blocked. Click Play again to start.');
      }
    } else {
      audio.pause();
    }
  };

  const toggleMute = () => {
    playUiTone('click', soundOn);
    setMuted((prev) => {
      const next = !prev;
      window.localStorage.setItem('dc-ost-muted', next ? '1' : '0');
      return next;
    });
  };

  const toggleLoop = () => {
    playUiTone('click', soundOn);
    setLoop((prev) => {
      const next = !prev;
      window.localStorage.setItem('dc-ost-loop', next ? '1' : '0');
      return next;
    });
  };

  const handleVolumeChange = (e) => {
    const next = Number(e.target.value);
    setVolume(next);
    window.localStorage.setItem('dc-ost-volume', String(next));
    if (next > 0 && muted) {
      setMuted(false);
      window.localStorage.setItem('dc-ost-muted', '0');
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audio && Number.isFinite(nextTime)) {
      audio.currentTime = nextTime;
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <>
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="none"
        loop={loop}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onError={() => {
          setIsPlaying(false);
          setErrorMsg('Audio stream unavailable.');
        }}
      />

      <aside
        aria-label={`Soundtrack player: ${SOUNDTRACK_META.title}`}
        className={`dc-ost-dock${expanded ? ' is-expanded' : ''}${isPlaying ? ' is-playing' : ''}`}
      >
        {!expanded ? (
          <div className="dc-ost-pill">
            <button
              type="button"
              onClick={togglePlay}
              className="dc-ost-pill-play"
              aria-label={isPlaying ? `Pause ${SOUNDTRACK_META.title}` : `Play ${SOUNDTRACK_META.title}`}
              title={isPlaying ? 'Pause Soundtrack' : 'Play Soundtrack'}
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            </button>

            <button
              type="button"
              onClick={() => {
                playUiTone('click', soundOn);
                setExpanded(true);
              }}
              className="dc-ost-pill-label"
              aria-label="Open soundtrack controls"
              title={SOUNDTRACK_META.title}
            >
              <span className="dc-ost-eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="dc-ost-pill-text">OST</span>
            </button>
          </div>
        ) : (
          <div className="dc-ost-card">
            <div className="dc-ost-head">
              <div className="dc-ost-title-wrap">
                <Disc3 size={16} className={`dc-ost-disc${isPlaying ? ' is-spinning' : ''}`} aria-hidden="true" />
                <div className="dc-ost-meta">
                  <span className="dc-ost-eyebrow">SOUNDTRACK · {isPlaying ? 'PLAYING' : 'PAUSED'}</span>
                  <p className="dc-ost-title">{SOUNDTRACK_META.title}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playUiTone('click', soundOn);
                  setExpanded(false);
                }}
                className="dc-ost-icon-btn"
                aria-label="Minimize soundtrack player"
                title="Minimize"
              >
                <ChevronDown size={15} />
              </button>
            </div>

            <div className="dc-ost-seek-row">
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.5}
                value={duration > 0 ? currentTime : 0}
                onChange={handleSeek}
                aria-label="Seek soundtrack position"
                className="dc-ost-range"
                style={{ '--ost-pct': `${progressPct}%` }}
                disabled={duration <= 0}
              />
              <div className="dc-ost-times">
                <span>{formatTime(currentTime)}</span>
                <span>{duration > 0 ? formatTime(duration) : '07:25'}</span>
              </div>
            </div>

            <div className="dc-ost-controls">
              <button
                type="button"
                onClick={togglePlay}
                className="dc-ost-play-btn"
                aria-label={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
              </button>

              <button
                type="button"
                onClick={toggleLoop}
                className={`dc-ost-icon-btn${loop ? ' is-active' : ''}`}
                aria-label={loop ? 'Disable loop' : 'Enable loop'}
                title={loop ? 'Loop: On' : 'Loop: Off'}
              >
                <Repeat size={14} />
              </button>

              <button
                type="button"
                onClick={toggleMute}
                className="dc-ost-icon-btn"
                aria-label={muted ? 'Unmute soundtrack' : 'Mute soundtrack'}
                title={muted ? 'Unmute' : 'Mute'}
              >
                {muted || volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>

              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Soundtrack volume"
                className="dc-ost-vol"
              />
            </div>

            {errorMsg && <p className="dc-ost-error">{errorMsg}</p>}
          </div>
        )}
      </aside>
    </>
  );
}
