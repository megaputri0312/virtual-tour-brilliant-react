export const validateEmail = (email) => {
    const regex = /^\S+@\S+\.\S+$/;
    return regex.test(email);
};

export const validatePhone = (phone) => {
    const regex = /^\d{8,15}$/;
    return regex.test(phone);
};

export const validateRequired = (value) => {
    return value && value.trim().length > 0;
};

export const validateForm = (formData) => {
    const errors = {};

    if (!validateRequired(formData.nama)) {
        errors.nama = 'Nama wajib diisi';
    }

    if (!validateRequired(formData.email)) {
        errors.email = 'Email wajib diisi';
    } else if (!validateEmail(formData.email)) {
        errors.email = 'Format email tidak valid';
    }

    if (!validateRequired(formData.wa)) {
        errors.wa = 'Nomor WhatsApp wajib diisi';
    } else if (!validatePhone(formData.wa)) {
        errors.wa = 'Nomor WhatsApp harus 8-15 digit';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};
