export const preloadImage = (src) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
        img.src = src;
    });
};

export const preloadImages = async (srcArray, onProgress) => {
    const results = [];

    for (let i = 0; i < srcArray.length; i++) {
        try {
            const img = await preloadImage(srcArray[i]);
            results.push({ success: true, src: srcArray[i], img });

            if (onProgress) {
                onProgress({
                    loaded: i + 1,
                    total: srcArray.length,
                    progress: ((i + 1) / srcArray.length) * 100
                });
            }
        } catch (error) {
            results.push({ success: false, src: srcArray[i], error });
            console.warn(`Failed to preload: ${srcArray[i]}`, error);
        }
    }

    return results;
};
