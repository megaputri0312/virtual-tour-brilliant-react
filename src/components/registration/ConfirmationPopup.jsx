import React from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';

const ConfirmationPopup = ({ isOpen, onClose, data }) => {
    if (!data) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <h3>✅ Berhasil Mendaftar</h3>
            <div style={{ textAlign: 'left', margin: '20px 0' }}>
                <p><b>Nama:</b> {data.nama}</p>
                <p><b>Email:</b> {data.email}</p>
                <p><b>WhatsApp:</b> {data.wa}</p>
                <p><b>Program:</b> {data.program}</p>
                <p><b>Level:</b> {data.level}</p>
                <p><b>File:</b> {data.fileName}</p>
            </div>
            <p style={{ color: '#04c462', fontWeight: 'bold' }}>
                Admin akan menghubungi Anda
            </p>
            <Button variant="primary" onClick={onClose}>
                Tutup
            </Button>
        </Modal>
    );
};

export default ConfirmationPopup;
