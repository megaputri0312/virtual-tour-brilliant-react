import React from 'react';
import { useAudio } from '../../contexts/AudioContext';
import './AudioControl.css';

const AudioControl = () => {
    const { hasConsented, isPlaying, toggleAudio } = useAudio();

    // Jika user belum consert (atau pilih NO), jangan tampilkan tombol
    if (!hasConsented) return null;

    return (
        <button
            className={`audio-control-btn ${isPlaying ? 'playing' : 'muted'}`}
            onClick={toggleAudio}
            title={isPlaying ? "Mute Musik" : "Play Musik"}
        >
            <i className={`fa ${isPlaying ? 'fa-volume-up' : 'fa-volume-mute'}`}></i>
        </button>
    );
};

export default AudioControl;
