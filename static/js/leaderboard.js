// js/leaderboard.js

document.addEventListener('DOMContentLoaded', () => {

    // Data remains the same, no changes needed here.
    const leaderboardData = [
        // Proprietary MLLMs
        { name: "GPT-5", date: "2025", finalScore: 36.35, ifs: 24.39, vfs: 64.25, lowLevelVisual: 68.29, highLevelVisual: 60.21, type: "proprietary" },
        { name: "Claude-Sonnet-4 (thinking)", date: "2025", finalScore: 34.62, ifs: 23.65, vfs: 60.20, lowLevelVisual: 64.90, highLevelVisual: 55.51, type: "proprietary" },
        { name: "Claude-Opus-4 (thinking)", date: "2025", finalScore: 34.13, ifs: 23.61, vfs: 58.67, lowLevelVisual: 63.53, highLevelVisual: 53.80, type: "proprietary" },
        { name: "Doubao-seed-1.6", date: "2025", finalScore: 34.02, ifs: 22.55, vfs: 60.79, lowLevelVisual: 65.95, highLevelVisual: 55.62, type: "proprietary" },
        { name: "Claude-Sonnet-4", date: "2025", finalScore: 34.00, ifs: 22.29, vfs: 61.34, lowLevelVisual: 65.75, highLevelVisual: 56.92, type: "proprietary" },
        { name: "Claude-Opus-4", date: "2025", finalScore: 33.33, ifs: 21.83, vfs: 60.18, lowLevelVisual: 65.23, highLevelVisual: 55.13, type: "proprietary" },
        { name: "GPT-5-mini", date: "2025", finalScore: 33.27, ifs: 23.18, vfs: 56.81, lowLevelVisual: 63.36, highLevelVisual: 50.25, type: "proprietary" },
        { name: "GPT-4.1", date: "2025", finalScore: 31.99, ifs: 20.48, vfs: 58.85, lowLevelVisual: 63.07, highLevelVisual: 54.63, type: "proprietary" },
        { name: "Gemini-2.5-Pro (thinking)", date: "2025", finalScore: 30.36, ifs: 21.65, vfs: 50.67, lowLevelVisual: 54.52, highLevelVisual: 46.83, type: "proprietary" },
        { name: "Gemini-2.5-Pro", date: "2025", finalScore: 30.31, ifs: 20.51, vfs: 53.18, lowLevelVisual: 57.46, highLevelVisual: 48.91, type: "proprietary" },
        { name: "GPT-4o (latest)", date: "2024", finalScore: 29.55, ifs: 17.55, vfs: 57.55, lowLevelVisual: 63.39, highLevelVisual: 51.71, type: "proprietary" },
        { name: "Gemini-2.5-Flash", date: "2025", finalScore: 26.71, ifs: 19.88, vfs: 42.64, lowLevelVisual: 47.53, highLevelVisual: 37.75, type: "proprietary" },
        { name: "GPT-5-nano", date: "2025", finalScore: 26.10, ifs: 18.17, vfs: 44.59, lowLevelVisual: 53.49, highLevelVisual: 35.70, type: "proprietary" },
        { name: "Grok-4", date: "2025", finalScore: 25.53, ifs: 19.44, vfs: 39.74, lowLevelVisual: 48.95, highLevelVisual: 30.54, type: "proprietary" },
        { name: "GPT-4o (0806)", date: "2024", finalScore: 25.19, ifs: 15.87, vfs: 46.93, lowLevelVisual: 54.03, highLevelVisual: 39.83, type: "proprietary" },
        { name: "Doubao-seed-1.6-flash", date: "2025", finalScore: 23.07, ifs: 16.34, vfs: 38.78, lowLevelVisual: 45.49, highLevelVisual: 32.06, type: "proprietary" },
        { name: "Gemini-2.5-Flash-Lite", date: "2025", finalScore: 16.50, ifs: 13.29, vfs: 24.00, lowLevelVisual: 28.95, highLevelVisual: 19.05, type: "proprietary" },
        { name: "Kimi-VL (thinking)", date: "2025", finalScore: 14.19, ifs: 12.04, vfs: 19.20, lowLevelVisual: 26.18, highLevelVisual: 12.23, type: "proprietary" },
        
        // Open-Source MLLMs
        { name: "Qwen3-VL (thinking)", date: "2025", finalScore: 31.15, ifs: 22.07, vfs: 52.34, lowLevelVisual: 58.55, highLevelVisual: 46.13, type: "open_source" },
        { name: "Qwen2.5-VL-72B", date: "2025", finalScore: 23.61, ifs: 17.42, vfs: 38.04, lowLevelVisual: 47.83, highLevelVisual: 28.25, type: "open_source" },
        { name: "Qwen2.5-VL-32B", date: "2025", finalScore: 20.95, ifs: 16.50, vfs: 31.33, lowLevelVisual: 39.36, highLevelVisual: 23.30, type: "open_source" },
        { name: "Keye-VL-1.5-8B", date: "2025", finalScore: 18.18, ifs: 16.06, vfs: 23.15, lowLevelVisual: 30.81, highLevelVisual: 15.49, type: "open_source" },
        { name: "MiniCPM-V-4.5", date: "2025", finalScore: 17.89, ifs: 15.58, vfs: 23.29, lowLevelVisual: 31.18, highLevelVisual: 15.41, type: "open_source" },
        { name: "Qwen2.5-VL-7B", date: "2025", finalScore: 15.47, ifs: 13.28, vfs: 20.56, lowLevelVisual: 28.92, highLevelVisual: 12.20, type: "open_source" },
        { name: "Mimo-VL-7B", date: "2025", finalScore: 11.64, ifs: 10.57, vfs: 14.14, lowLevelVisual: 23.28, highLevelVisual: 4.99, type: "open_source" },
        { name: "GLM-4.5V", date: "2025", finalScore: 11.10, ifs: 10.11, vfs: 13.41, lowLevelVisual: 16.31, highLevelVisual: 10.52, type: "open_source" },
        { name: "VideoLLaMA3-7B", date: "2025", finalScore: 13.67, ifs: 10.29, vfs: 21.58, lowLevelVisual: 31.29, highLevelVisual: 11.86, type: "open_source" },
        { name: "InternVideo-2.5-Chat-8B", date: "2025", finalScore: 10.07, ifs: 9.97, vfs: 10.30, lowLevelVisual: 17.27, highLevelVisual: 3.33, type: "open_source" }
    ];

    const tableBody = document.querySelector('#iwr-table tbody');
    const headers = document.querySelectorAll('#iwr-table th.sortable');

    let currentSort = {
        key: 'finalScore',
        direction: 'desc'
    };

    const populateTable = () => {
        tableBody.innerHTML = ''; 
        
        const proprietaryModels = leaderboardData.filter(m => m.type === 'proprietary');
        const openSourceModels = leaderboardData.filter(m => m.type === 'open_source');

        const bestProprietary = proprietaryModels.length > 0 ? proprietaryModels.reduce((max, m) => m.finalScore > max.finalScore ? m : max) : null;
        const secondBestProprietary = proprietaryModels.length > 1 ? proprietaryModels.filter(m => m !== bestProprietary).reduce((max, m) => m.finalScore > max.finalScore ? m : max) : null;
        
        const bestOpenSource = openSourceModels.length > 0 ? openSourceModels.reduce((max, m) => m.finalScore > max.finalScore ? m : max) : null;
        const secondBestOpenSource = openSourceModels.length > 1 ? openSourceModels.filter(m => m !== bestOpenSource).reduce((max, m) => m.finalScore > max.finalScore ? m : max) : null;

        leaderboardData.forEach(model => {
            const row = document.createElement('tr');
            row.className = model.type;

            let modelName = model.name;
            const isBest = (model === bestProprietary || model === bestOpenSource);
            const isSecondBest = (model === secondBestProprietary || model === secondBestOpenSource);
            const isThinking = model.name.includes('(thinking)');

            // if (isBest || isThinking) {
            //     modelName = `<b>${model.name}</b>`;
            // } else if (isSecondBest) {
            //     modelName = `<u>${model.name}</u>`;
            // }
            if (isThinking) {
                modelName = `<u>${model.name}</u>`;
            }

            // The order of <td> elements has been updated to match the new header order
            row.innerHTML = `
                <td>${modelName}</td>
                <td>${model.date}</td>
                <td>${model.lowLevelVisual.toFixed(2)}</td>
                <td>${model.highLevelVisual.toFixed(2)}</td>
                <td>${model.vfs.toFixed(2)}</td>
                <td>${model.ifs.toFixed(2)}</td>
                <td>${model.finalScore.toFixed(2)}</td>
            `;
            tableBody.appendChild(row);
        });
    };

    const sortData = () => {
        const { key, direction } = currentSort;
        const sortType = document.querySelector(`th[data-sort-key="${key}"]`).dataset.sortType;

        leaderboardData.sort((a, b) => {
            const valA = a[key];
            const valB = b[key];

            let comparison = 0;
            if (sortType === 'number') {
                comparison = valA - valB;
            } else {
                comparison = valA.toString().localeCompare(valB.toString());
            }

            return direction === 'asc' ? comparison : -comparison;
        });

        headers.forEach(h => {
            h.classList.remove('asc', 'desc');
            if (h.dataset.sortKey === key) {
                h.classList.add(direction);
            }
        });

        populateTable();
    };

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const key = header.dataset.sortKey;
            
            if (currentSort.key === key) {
                currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
            } else {
                currentSort.key = key;
                currentSort.direction = 'desc';
            }
            sortData();
        });
    });

    // Initial load: sort by default and populate the table
    sortData();
});
