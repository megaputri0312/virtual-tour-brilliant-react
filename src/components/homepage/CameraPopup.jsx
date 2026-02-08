import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../common/Modal';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import { useCamera } from '../../contexts/CameraContext';

const CameraPopup = ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    const { requestPermission, isRequesting, error } = useCamera();
    const [showError, setShowError] = useState(false);

    const handleAllow = async () => {
        const granted = await requestPermission();

        if (granted) {
            // Redirect ke virtual tour setelah permission granted
            setTimeout(() => {
                navigate('/virtual-tour');
            }, 1200);
        } else {
            setShowError(true);
        }
    };

    const handleDeny = () => {
        alert('Anda tidak mengizinkan kamera. AR tidak bisa dimulai.');
        onClose();
    };

    const handleRetry = () => {
        setShowError(false);
    };

    if (showError || error) {
        return (
            <Modal isOpen={isOpen} onClose={null} closeOnOverlayClick={false}>
                <h2>Kamera Gagal Diaktifkan</h2>
                <p>Silakan izinkan kamera agar AR bisa berjalan.</p>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <Button variant="primary" onClick={handleRetry}>Coba Lagi</Button>
                    <Button variant="secondary" onClick={onClose}>Tutup</Button>
                </div>
            </Modal>
        );
    }

    if (isRequesting) {
        return (
            <Modal isOpen={isOpen} onClose={null} closeOnOverlayClick={false}>
                <h2>Mengaktifkan Kamera...</h2>
                <p>Mohon tunggu sebentar</p>
                <LoadingSpinner size="large" />
            </Modal>
        );
    }

    return (
        <Modal isOpen={isOpen} onClose={null} closeOnOverlayClick={false}>
            <h2>Izinkan Kamera</h2>
            <p>BEC-AR membutuhkan akses kamera untuk menjalankan AR.</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <Button variant="primary" onClick={handleAllow}>Izinkan Kamera</Button>
                <Button variant="secondary" onClick={handleDeny}>Tidak Izinkan</Button>
            </div>
        </Modal>
    );
};

export default CameraPopup;
