import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

const AudioContext = createContext();

export const useAudio = () => {
    const context = useContext(AudioContext);
    if (!context) {
        throw new Error('useAudio must be used within AudioProvider');
    }
    return context;
};

export const AudioProvider = ({ children }) => {
    const [hasConsented, setHasConsented] = useState(false); // User said YES
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);

    // Initial setup from Popup
    const enableAudio = () => {
        setHasConsented(true);
        setIsPlaying(true);
        // Try playing immediately to capture user gesture
        if (audioRef.current) {
            audioRef.current.play()
                .then(() => console.log('🎵 Audio started (User Consent)'))
                .catch(err => console.warn('⚠️ Audio play failed:', err));
        }
    };

    const disableAudio = () => {
        setHasConsented(false);
        setIsPlaying(false);
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0; // Reset
        }
        console.log('❌ Audio disabled (User denied)');
    };

    // Toggle for the floating button
    const toggleAudio = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play()
                .catch(err => console.warn('Play failed:', err));
            setIsPlaying(true);
        }
    };

    // Watch for state drift
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying && audio.paused && hasConsented) {
            audio.play().catch(() => setIsPlaying(false));
        } else if (!isPlaying && !audio.paused) {
            audio.pause();
        }
    }, [isPlaying, hasConsented]);

    const value = {
        hasConsented,
        isPlaying,
        enableAudio,
        disableAudio,
        toggleAudio
    };

    return (
        <AudioContext.Provider value={value}>
            {children}
            <audio
                ref={audioRef}
                src="/audio.mp3"
                loop
                preload="auto"
            />
        </AudioContext.Provider>
    );
};
