import React, { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import './WelcomePopup.css';

const WelcomePopup = ({ isOpen, onStart }) => {
    const [colorIndex, setColorIndex] = useState(0);
    const colors = ['#001d6e', '#faff45'];

    useEffect(() => {
        const interval = setInterval(() => {
            setColorIndex(prev => (prev + 1) % colors.length);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <Modal isOpen={isOpen} onClose={null} closeOnOverlayClick={false}>
            <h2
                className="welcome-title"
                style={{
                    color: colors[colorIndex],
                    textShadow: '0 0 6px rgba(255,255,255,0.7)'
                }}
            >
                <b>Selamat Datang</b> <b>di BEC-AR</b>
            </h2>
            <p>"Jelajahi ruangan dan Bayangkan muncul nyata di hadapan Anda."</p>
            <Button variant="primary" size="large" onClick={onStart}>
                START
            </Button>
        </Modal>
    );
};

export default WelcomePopup;
