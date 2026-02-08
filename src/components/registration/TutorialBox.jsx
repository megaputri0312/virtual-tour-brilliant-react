import React, { useState, useEffect } from 'react';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import './TutorialBox.css';

const tutorialSteps = [
    "Halo, selamat datang di Brilliant English Course",
    "Silakan isi nama lengkap Anda",
    "Masukkan email aktif",
    "Masukkan nomor WhatsApp",
    "Pilih program",
    "Klik kirim pendaftaran",
    "Terima kasih, pendaftaran berhasil"
];

const TutorialBox = () => {
    const { speak, cancel, isSupported } = useSpeechSynthesis();
    const [currentStep, setCurrentStep] = useState(0);
    const [viewerCount, setViewerCount] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [intervalId, setIntervalId] = useState(null);

    const playTutorial = () => {
        setViewerCount(prev => prev + 1);
        setCurrentStep(0);
        setIsPlaying(true);

        // Clear existing interval
        if (intervalId) clearInterval(intervalId);

        let step = 0;
        const id = setInterval(() => {
            if (step < tutorialSteps.length) {
                setCurrentStep(step);
                speak(tutorialSteps[step]);
                step++;
            } else {
                clearInterval(id);
                setIsPlaying(false);
            }
        }, 3000);

        setIntervalId(id);
    };

    const resetTutorial = () => {
        if (intervalId) clearInterval(intervalId);
        cancel();
        setCurrentStep(0);
        setIsPlaying(false);
    };

    useEffect(() => {
        return () => {
            if (intervalId) clearInterval(intervalId);
            cancel();
        };
    }, [intervalId, cancel]);

    const progress = ((currentStep + 1) / tutorialSteps.length) * 100;

    return (
        <div className="tutorial-box">
            <h3>🎧 Tutorial Pendaftaran</h3>

            <div className="tutorial-screen">
                {isPlaying ? tutorialSteps[currentStep] : 'Klik Play untuk mulai'}
            </div>

            <div className="tutorial-controls">
                <Button
                    variant="primary"
                    size="small"
                    onClick={playTutorial}
                    disabled={isPlaying}
                >
                    ▶ Play
                </Button>
                <Button
                    variant="secondary"
                    size="small"
                    onClick={resetTutorial}
                >
                    ⏹ Reset
                </Button>
            </div>

            <ProgressBar progress={isPlaying ? progress : 0} />

            <div className="viewer-count">
                Jumlah viewer: {viewerCount}
            </div>

            {!isSupported && (
                <p className="not-supported">
                    ⚠️ Browser Anda tidak mendukung Text-to-Speech
                </p>
            )}
        </div>
    );
};

export default TutorialBox;
