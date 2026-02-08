// Data struktur untuk setiap ruangan dengan hotspot
export const roomsData = [
    {
        id: 'room-1',
        name: 'Ruang 1',
        image: '/assets/foto360/1.jpg',
        hotspots: [
            { id: 'hs-1-2', yaw: 0.5, pitch: -0.1, targetRoom: 'room-2', label: 'Ke Ruang 2' },
            { id: 'hs-1-3', yaw: -1.2, pitch: -0.05, targetRoom: 'room-3', label: 'Ke Ruang 3' }
        ]
    },
    {
        id: 'room-2',
        name: 'Ruang 2',
        image: '/assets/foto360/2.jpg',
        hotspots: [
            { id: 'hs-2-1', yaw: 0.8, pitch: -0.1, targetRoom: 'room-1', label: 'Ke Ruang 1' },
            { id: 'hs-2-3', yaw: -0.5, pitch: 0, targetRoom: 'room-3', label: 'Ke Ruang 3' },
            { id: 'hs-2-4', yaw: 1.5, pitch: -0.15, targetRoom: 'room-4a', label: 'Ke Ruang 4A' }
        ]
    },
    {
        id: 'room-3',
        name: 'Ruang 3',
        image: '/assets/foto360/3.jpg',
        hotspots: [
            { id: 'hs-3-1', yaw: 0.3, pitch: -0.08, targetRoom: 'room-1', label: 'Ke Ruang 1' },
            { id: 'hs-3-2', yaw: -0.8, pitch: -0.05, targetRoom: 'room-2', label: 'Ke Ruang 2' },
            { id: 'hs-3-4', yaw: 1.8, pitch: -0.1, targetRoom: 'room-4a', label: 'Ke Ruang 4A' }
        ]
    },
    {
        id: 'room-4a',
        name: 'Ruang 4A',
        image: '/assets/foto360/4a.jpg',
        hotspots: [
            { id: 'hs-4a-2', yaw: 0.6, pitch: -0.12, targetRoom: 'room-2', label: 'Ke Ruang 2' },
            { id: 'hs-4a-4b', yaw: -0.9, pitch: -0.08, targetRoom: 'room-4b', label: 'Ke Ruang 4B' },
            { id: 'hs-4a-5', yaw: 1.2, pitch: -0.1, targetRoom: 'room-5a', label: 'Ke Ruang 5A' }
        ]
    },
    {
        id: 'room-4b',
        name: 'Ruang 4B',
        image: '/assets/foto360/4b.jpg',
        hotspots: [
            { id: 'hs-4b-4a', yaw: 0.7, pitch: -0.1, targetRoom: 'room-4a', label: 'Ke Ruang 4A' },
            { id: 'hs-4b-5', yaw: -0.6, pitch: -0.05, targetRoom: 'room-5a', label: 'Ke Ruang 5A' }
        ]
    },
    {
        id: 'room-5a',
        name: 'Ruang 5A',
        image: '/assets/foto360/5_a.jpg',
        hotspots: [
            { id: 'hs-5a-4a', yaw: 0.5, pitch: -0.1, targetRoom: 'room-4a', label: 'Ke Ruang 4A' },
            { id: 'hs-5a-5', yaw: -0.8, pitch: -0.08, targetRoom: 'room-5', label: 'Ke Ruang 5' },
            { id: 'hs-5a-5b', yaw: 1.3, pitch: -0.12, targetRoom: 'room-5b', label: 'Ke Ruang 5B' }
        ]
    },
    {
        id: 'room-5',
        name: 'Ruang 5',
        image: '/assets/foto360/5.jpg',
        hotspots: [
            { id: 'hs-5-5a', yaw: 0.9, pitch: -0.09, targetRoom: 'room-5a', label: 'Ke Ruang 5A' },
            { id: 'hs-5-5b', yaw: -0.4, pitch: -0.06, targetRoom: 'room-5b', label: 'Ke Ruang 5B' },
            { id: 'hs-5-5c', yaw: 1.6, pitch: -0.11, targetRoom: 'room-5c', label: 'Ke Ruang 5C' }
        ]
    },
    {
        id: 'room-5b',
        name: 'Ruang 5B',
        image: '/assets/foto360/5b.jpg',
        hotspots: [
            { id: 'hs-5b-5', yaw: 0.6, pitch: -0.1, targetRoom: 'room-5', label: 'Ke Ruang 5' },
            { id: 'hs-5b-5c', yaw: -0.7, pitch: -0.08, targetRoom: 'room-5c', label: 'Ke Ruang 5C' }
        ]
    },
    {
        id: 'room-5c',
        name: 'Ruang 5C',
        image: '/assets/foto360/5c.jpg',
        hotspots: [
            { id: 'hs-5c-5b', yaw: 0.8, pitch: -0.1, targetRoom: 'room-5b', label: 'Ke Ruang 5B' },
            { id: 'hs-5c-5d', yaw: -0.5, pitch: -0.07, targetRoom: 'room-5d', label: 'Ke Ruang 5D' }
        ]
    },
    {
        id: 'room-5d',
        name: 'Ruang 5D',
        image: '/assets/foto360/5d.jpg',
        hotspots: [
            { id: 'hs-5d-5c', yaw: 0.7, pitch: -0.09, targetRoom: 'room-5c', label: 'Ke Ruang 5C' },
            { id: 'hs-5d-5e', yaw: -0.9, pitch: -0.1, targetRoom: 'room-5e', label: 'Ke Ruang 5E' }
        ]
    },
    {
        id: 'room-5e',
        name: 'Ruang 5E',
        image: '/assets/foto360/5e.jpg',
        hotspots: [
            { id: 'hs-5e-5d', yaw: 0.6, pitch: -0.08, targetRoom: 'room-5d', label: 'Ke Ruang 5D' },
            { id: 'hs-5e-5f', yaw: -0.7, pitch: -0.11, targetRoom: 'room-5f', label: 'Ke Ruang 5F' }
        ]
    },
    {
        id: 'room-5f',
        name: 'Ruang 5F',
        image: '/assets/foto360/5f.jpg',
        hotspots: [
            { id: 'hs-5f-5e', yaw: 0.9, pitch: -0.1, targetRoom: 'room-5e', label: 'Ke Ruang 5E' },
            { id: 'hs-5f-5g', yaw: -0.4, pitch: -0.09, targetRoom: 'room-5g', label: 'Ke Ruang 5G' },
            { id: 'hs-5f-6', yaw: 1.5, pitch: -0.12, targetRoom: 'room-6', label: 'Ke Ruang 6' }
        ]
    },
    {
        id: 'room-5g',
        name: 'Ruang 5G',
        image: '/assets/foto360/5g.jpg',
        hotspots: [
            { id: 'hs-5g-5f', yaw: 0.5, pitch: -0.08, targetRoom: 'room-5f', label: 'Ke Ruang 5F' },
            { id: 'hs-5g-6', yaw: -0.8, pitch: -0.1, targetRoom: 'room-6', label: 'Ke Ruang 6' }
        ]
    },
    {
        id: 'room-6',
        name: 'Ruang 6',
        image: '/assets/foto360/6.jpg',
        hotspots: [
            { id: 'hs-6-5g', yaw: 0.7, pitch: -0.09, targetRoom: 'room-5g', label: 'Ke Ruang 5G' },
            { id: 'hs-6-6a', yaw: -0.6, pitch: -0.1, targetRoom: 'room-6a', label: 'Ke Ruang 6A' },
            { id: 'hs-6-7', yaw: 1.3, pitch: -0.11, targetRoom: 'room-7', label: 'Ke Ruang 7' }
        ]
    },
    {
        id: 'room-6a',
        name: 'Ruang 6A',
        image: '/assets/foto360/6a.jpg',
        hotspots: [
            { id: 'hs-6a-6', yaw: 0.8, pitch: -0.1, targetRoom: 'room-6', label: 'Ke Ruang 6' },
            { id: 'hs-6a-7', yaw: -0.5, pitch: -0.08, targetRoom: 'room-7', label: 'Ke Ruang 7' }
        ]
    },
    {
        id: 'room-7',
        name: 'Ruang 7',
        image: '/assets/foto360/7.jpg',
        hotspots: [
            { id: 'hs-7-6', yaw: 0.6, pitch: -0.09, targetRoom: 'room-6', label: 'Ke Ruang 6' },
            { id: 'hs-7-7a', yaw: -0.7, pitch: -0.1, targetRoom: 'room-7a', label: 'Ke Ruang 7A' },
            { id: 'hs-7-8', yaw: 1.4, pitch: -0.12, targetRoom: 'room-8', label: 'Ke Ruang 8' }
        ]
    },
    {
        id: 'room-7a',
        name: 'Ruang 7A',
        image: '/assets/foto360/7a.jpg',
        hotspots: [
            { id: 'hs-7a-7', yaw: 0.9, pitch: -0.1, targetRoom: 'room-7', label: 'Ke Ruang 7' },
            { id: 'hs-7a-7b', yaw: -0.6, pitch: -0.08, targetRoom: 'room-7b', label: 'Ke Ruang 7B' }
        ]
    },
    {
        id: 'room-7b',
        name: 'Ruang 7B',
        image: '/assets/foto360/7b.jpg',
        hotspots: [
            { id: 'hs-7b-7a', yaw: 0.7, pitch: -0.09, targetRoom: 'room-7a', label: 'Ke Ruang 7A' },
            { id: 'hs-7b-8', yaw: -0.8, pitch: -0.1, targetRoom: 'room-8', label: 'Ke Ruang 8' }
        ]
    },
    {
        id: 'room-8',
        name: 'Ruang 8',
        image: '/assets/foto360/8.jpg',
        hotspots: [
            { id: 'hs-8-7', yaw: 0.5, pitch: -0.08, targetRoom: 'room-7', label: 'Ke Ruang 7' },
            { id: 'hs-8-9', yaw: -0.9, pitch: -0.11, targetRoom: 'room-9', label: 'Ke Ruang 9' }
        ]
    },
    {
        id: 'room-9',
        name: 'Ruang 9',
        image: '/assets/foto360/9.jpg',
        hotspots: [
            { id: 'hs-9-8', yaw: 0.8, pitch: -0.1, targetRoom: 'room-8', label: 'Ke Ruang 8' },
            { id: 'hs-9-11', yaw: -0.6, pitch: -0.09, targetRoom: 'room-11', label: 'Ke Ruang 11' }
        ]
    },
    {
        id: 'room-11',
        name: 'Ruang 11',
        image: '/assets/foto360/11.jpg',
        hotspots: [
            { id: 'hs-11-9', yaw: 0.7, pitch: -0.1, targetRoom: 'room-9', label: 'Ke Ruang 9' },
            { id: 'hs-11-11a', yaw: -0.5, pitch: -0.08, targetRoom: 'room-11a', label: 'Ke Ruang 11A' },
            { id: 'hs-11-12', yaw: 1.2, pitch: -0.11, targetRoom: 'room-12', label: 'Ke Ruang 12' }
        ]
    },
    {
        id: 'room-11a',
        name: 'Ruang 11A',
        image: '/assets/foto360/11a.jpg',
        hotspots: [
            { id: 'hs-11a-11', yaw: 0.9, pitch: -0.09, targetRoom: 'room-11', label: 'Ke Ruang 11' },
            { id: 'hs-11a-11b', yaw: -0.7, pitch: -0.1, targetRoom: 'room-11b', label: 'Ke Ruang 11B' }
        ]
    },
    {
        id: 'room-11b',
        name: 'Ruang 11B',
        image: '/assets/foto360/11b.jpg',
        hotspots: [
            { id: 'hs-11b-11a', yaw: 0.6, pitch: -0.08, targetRoom: 'room-11a', label: 'Ke Ruang 11A' },
            { id: 'hs-11b-12', yaw: -0.8, pitch: -0.1, targetRoom: 'room-12', label: 'Ke Ruang 12' }
        ]
    },
    {
        id: 'room-12',
        name: 'Ruang 12',
        image: '/assets/foto360/12.jpg',
        hotspots: [
            { id: 'hs-12-11', yaw: 0.5, pitch: -0.09, targetRoom: 'room-11', label: 'Ke Ruang 11' },
            { id: 'hs-12-13', yaw: -0.6, pitch: -0.1, targetRoom: 'room-13', label: 'Ke Ruang 13' }
        ]
    },
    {
        id: 'room-13',
        name: 'Ruang 13',
        image: '/assets/foto360/13.jpg',
        hotspots: [
            { id: 'hs-13-12', yaw: 0.8, pitch: -0.1, targetRoom: 'room-12', label: 'Ke Ruang 12' },
            { id: 'hs-13-14', yaw: -0.7, pitch: -0.09, targetRoom: 'room-14', label: 'Ke Ruang 14' }
        ]
    },
    {
        id: 'room-14',
        name: 'Ruang 14',
        image: '/assets/foto360/14.jpg',
        hotspots: [
            { id: 'hs-14-13', yaw: 0.6, pitch: -0.1, targetRoom: 'room-13', label: 'Ke Ruang 13' },
            { id: 'hs-14-1', yaw: -0.9, pitch: -0.08, targetRoom: 'room-1', label: 'Kembali ke Ruang 1' }
        ]
    }
];

// Helper function to find room by ID
export const getRoomById = (id) => {
    return roomsData.find(room => room.id === id);
};
