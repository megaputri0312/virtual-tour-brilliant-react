import React from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { useAudio } from '../../contexts/AudioContext';

const AudioPopup = ({ isOpen, onClose }) => {
    const { enableAudio, disableAudio } = useAudio();

    const handleYes = () => {
        enableAudio();
        onClose();
    };

    const handleNo = () => {
        disableAudio();
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={null} closeOnOverlayClick={false}>
            <h2>Aktifkan Audio?</h2>
            <p>Apakah Anda ingin mengaktifkan suara saat menjelajahi BEC-AR?</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <Button variant="primary" onClick={handleYes}>YES</Button>
                <Button variant="secondary" onClick={handleNo}>NO</Button>
            </div>
        </Modal>
    );
};

export default AudioPopup;
