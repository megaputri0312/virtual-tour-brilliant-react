import React, { useState } from 'react';
import AnimatedBackground from '../components/homepage/AnimatedBackground';
import AudioPopup from '../components/homepage/AudioPopup';
import WelcomePopup from '../components/homepage/WelcomePopup';
import CameraPopup from '../components/homepage/CameraPopup';
import './HomePage.css';

const HomePage = () => {
    const [showAudioPopup, setShowAudioPopup] = useState(true);
    const [showWelcomePopup, setShowWelcomePopup] = useState(false);
    const [showCameraPopup, setShowCameraPopup] = useState(false);

    const handleAudioClose = () => {
        setShowAudioPopup(false);
        setShowWelcomePopup(true);
    };

    const handleStart = () => {
        setShowWelcomePopup(false);
        setShowCameraPopup(true);
    };

    const handleCameraClose = () => {
        setShowCameraPopup(false);
    };

    return (
        <div className="homepage">
            <AnimatedBackground
                dayImage="/1.jpg"
                nightImage="/2.jpg"
                transitionInterval={7000}
            />

            <AudioPopup
                isOpen={showAudioPopup}
                onClose={handleAudioClose}
            />

            <WelcomePopup
                isOpen={showWelcomePopup}
                onStart={handleStart}
            />

            <CameraPopup
                isOpen={showCameraPopup}
                onClose={handleCameraClose}
            />
        </div>
    );
};

export default HomePage;
