/**
 * Data Literacy Programme - Main Application
 * Core functionality for navigation, interactivity, and data visualization
 */

// ============================================
// Navigation & Theme
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initThemeToggle();
    initCurriculumFilters();
    initInteractiveLab();
    initCharts();
});

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.dataset.section;
            navigateTo(sectionId);
        });
    });
    
    // Handle hash navigation
    if (window.location.hash) {
        const sectionId = window.location.hash.slice(1);
        navigateTo(sectionId);
    }
}

function navigateTo(sectionId) {
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionId) {
            link.classList.add('active');
        }
    });
    
    // Update sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.history.pushState(null, '', `#${sectionId}`);
        
        // Reinitialize charts if needed
        if (sectionId === 'dashboard') {
            setTimeout(initCharts, 100);
        }
    }
}

// Make navigateTo available globally
window.navigateTo = navigateTo;

function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Check for saved preference
    const savedTheme = localStorage.getItem('dlp-theme') || 'dark';
    html.dataset.theme = savedTheme;
    updateThemeIcon(savedTheme);
    
    toggle.addEventListener('click', () => {
        const currentTheme = html.dataset.theme;
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.dataset.theme = newTheme;
        localStorage.setItem('dlp-theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Reinitialize charts with new theme
        setTimeout(initCharts, 100);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-icon');
    icon.textContent = theme === 'dark' ? '☀' : '◐';
}

// ============================================
// Curriculum Filters
// ============================================

function initCurriculumFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const tracks = document.querySelectorAll('.track');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const filter = tab.dataset.filter;
            
            // Filter tracks
            tracks.forEach(track => {
                if (filter === 'all' || track.dataset.track === filter) {
                    track.style.display = 'block';
                    track.style.animation = 'fadeIn 0.4s ease';
                } else {
                    track.style.display = 'none';
                }
            });
        });
    });
    
    // Module card click handlers
    const moduleCards = document.querySelectorAll('.module-card:not(.locked)');
    moduleCards.forEach(card => {
        card.addEventListener('click', () => {
            const moduleId = card.dataset.module;
            openModule(moduleId);
        });
    });
}

function openModule(moduleId) {
    // In a real app, this would navigate to the module content
    console.log(`Opening module ${moduleId}`);
    // Could show a modal or navigate to a module page
}

// ============================================
// Interactive Lab
// ============================================

function initInteractiveLab() {
    initExerciseNavigation();
    initStatisticsExercise();
    initVisualizationExercise();
    initMLPlayground();
    initSQLPractice();
}

function initExerciseNavigation() {
    const exerciseItems = document.querySelectorAll('.lab-exercise-item');
    
    exerciseItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update active item
            exerciseItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            // Show corresponding exercise
            const exerciseId = item.dataset.exercise;
            document.querySelectorAll('.lab-exercise').forEach(ex => {
                ex.classList.remove('active');
            });
            
            const targetExercise = document.getElementById(`exercise-${exerciseId}`);
            if (targetExercise) {
                targetExercise.classList.add('active');
            }
        });
    });
}

// ============================================
// Statistics Exercise
// ============================================

let histogramChart = null;
let currentData = [];

function initStatisticsExercise() {
    const sampleSizeSlider = document.getElementById('sampleSize');
    const sampleSizeValue = document.getElementById('sampleSizeValue');
    const generateBtn = document.getElementById('generateData');
    
    if (sampleSizeSlider) {
        sampleSizeSlider.addEventListener('input', () => {
            sampleSizeValue.textContent = sampleSizeSlider.value;
        });
    }
    
    if (generateBtn) {
        generateBtn.addEventListener('click', generateStatisticsData);
        // Generate initial data
        generateStatisticsData();
    }
}

function generateStatisticsData() {
    const sampleSize = parseInt(document.getElementById('sampleSize').value);
    const distribution = document.getElementById('distribution').value;
    
    currentData = generateData(sampleSize, distribution);
    updateHistogram(currentData);
    updateStatistics(currentData);
}

function generateData(n, distribution) {
    const data = [];
    
    for (let i = 0; i < n; i++) {
        let value;
        
        switch (distribution) {
            case 'normal':
                // Box-Muller transform for normal distribution
                const u1 = Math.random();
                const u2 = Math.random();
                value = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                value = value * 15 + 50; // mean=50, std=15
                break;
            case 'uniform':
                value = Math.random() * 100;
                break;
            case 'skewed':
                // Exponential-like skewed distribution
                value = -Math.log(Math.random()) * 20;
                break;
            default:
                value = Math.random() * 100;
        }
        
        data.push(Math.max(0, Math.min(100, value)));
    }
    
    return data;
}

function updateHistogram(data) {
    const ctx = document.getElementById('histogramChart');
    if (!ctx) return;
    
    // Create bins
    const binCount = 10;
    const bins = Array(binCount).fill(0);
    const binSize = 100 / binCount;
    
    data.forEach(value => {
        const binIndex = Math.min(Math.floor(value / binSize), binCount - 1);
        bins[binIndex]++;
    });
    
    const labels = [];
    for (let i = 0; i < binCount; i++) {
        labels.push(`${i * binSize}-${(i + 1) * binSize}`);
    }
    
    const isDark = document.documentElement.dataset.theme === 'dark';
    const textColor = isDark ? '#a1a1aa' : '#52525b';
    const gridColor = isDark ? '#2a2a35' : '#e4e4e7';
    
    if (histogramChart) {
        histogramChart.destroy();
    }
    
    histogramChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Frequency',
                data: bins,
                backgroundColor: 'rgba(110, 231, 183, 0.6)',
                borderColor: 'rgba(110, 231, 183, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    ticks: { color: textColor },
                    grid: { color: gridColor }
                },
                y: {
                    ticks: { color: textColor },
                    grid: { color: gridColor }
                }
            }
        }
    });
}

function updateStatistics(data) {
    const mean = data.reduce((a, b) => a + b, 0) / data.length;
    const sorted = [...data].sort((a, b) => a - b);
    const median = sorted.length % 2 === 0 
        ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
        : sorted[Math.floor(sorted.length / 2)];
    const min = Math.min(...data);
    const max = Math.max(...data);
    const variance = data.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / data.length;
    const std = Math.sqrt(variance);
    
    document.getElementById('statMean').textContent = mean.toFixed(2);
    document.getElementById('statMedian').textContent = median.toFixed(2);
    document.getElementById('statStd').textContent = std.toFixed(2);
    document.getElementById('statMin').textContent = min.toFixed(2);
    document.getElementById('statMax').textContent = max.toFixed(2);
    document.getElementById('statRange').textContent = (max - min).toFixed(2);
}

function checkAnswer() {
    const selected = document.querySelector('input[name="q1"]:checked');
    if (!selected) {
        alert('Please select an answer');
        return;
    }
    
    const distribution = document.getElementById('distribution').value;
    let correctAnswer = 'mean';
    
    if (distribution === 'skewed') {
        correctAnswer = 'median';
    }
    
    if (selected.value === correctAnswer) {
        alert('Correct! ' + (distribution === 'skewed' 
            ? 'For skewed distributions, the median is more robust to outliers.'
            : 'For symmetric distributions, the mean is typically appropriate.'));
    } else {
        alert('Not quite. Consider how the shape of the distribution affects each measure.');
    }
}

window.checkAnswer = checkAnswer;

// ============================================
// Visualization Exercise
// ============================================

let vizChart = null;

function initVisualizationExercise() {
    const updateBtn = document.getElementById('updateViz');
    
    if (updateBtn) {
        updateBtn.addEventListener('click', updateVisualization);
        // Create initial visualization
        updateVisualization();
    }
}

function updateVisualization() {
    const chartType = document.getElementById('chartType').value;
    const dataset = document.getElementById('vizDataset').value;
    
    const ctx = document.getElementById('vizChart');
    if (!ctx) return;
    
    const data = getDataset(dataset);
    const isDark = document.documentElement.dataset.theme === 'dark';
    const textColor = isDark ? '#a1a1aa' : '#52525b';
    const gridColor = isDark ? '#2a2a35' : '#e4e4e7';
    
    if (vizChart) {
        vizChart.destroy();
    }
    
    const chartConfig = {
        type: chartType === 'pie' ? 'doughnut' : chartType,
        data: {
            labels: data.labels,
            datasets: [{
                label: data.label,
                data: data.values,
                backgroundColor: [
                    'rgba(110, 231, 183, 0.7)',
                    'rgba(59, 130, 246, 0.7)',
                    'rgba(245, 158, 11, 0.7)',
                    'rgba(239, 68, 68, 0.7)',
                    'rgba(167, 139, 250, 0.7)',
                    'rgba(236, 72, 153, 0.7)'
                ],
                borderColor: [
                    'rgba(110, 231, 183, 1)',
                    'rgba(59, 130, 246, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(239, 68, 68, 1)',
                    'rgba(167, 139, 250, 1)',
                    'rgba(236, 72, 153, 1)'
                ],
                borderWidth: 2,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: textColor }
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    ticks: { color: textColor },
                    grid: { color: gridColor }
                },
                y: {
                    ticks: { color: textColor },
                    grid: { color: gridColor }
                }
            } : {}
        }
    };
    
    vizChart = new Chart(ctx, chartConfig);
}

function getDataset(name) {
    const datasets = {
        sales: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            values: [12000, 19000, 15000, 22000, 18000, 25000],
            label: 'Sales ($)'
        },
        temperature: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            values: [22, 24, 19, 25, 28, 26, 23],
            label: 'Temperature (°C)'
        },
        demographics: {
            labels: ['18-24', '25-34', '35-44', '45-54', '55-64', '65+'],
            values: [15, 28, 22, 18, 10, 7],
            label: 'Age Distribution (%)'
        }
    };
    
    return datasets[name] || datasets.sales;
}

// ============================================
// ML Playground
// ============================================

let mlChart = null;

function initMLPlayground() {
    const trainBtn = document.getElementById('trainModel');
    const kSlider = document.getElementById('kValue');
    const kDisplay = document.getElementById('kValueDisplay');
    
    if (kSlider && kDisplay) {
        kSlider.addEventListener('input', () => {
            kDisplay.textContent = kSlider.value;
        });
    }
    
    if (trainBtn) {
        trainBtn.addEventListener('click', trainModel);
    }
}

function trainModel() {
    const algorithm = document.getElementById('mlAlgorithm').value;
    const kValue = parseInt(document.getElementById('kValue').value);
    
    // Simulate model training
    const results = simulateMLTraining(algorithm, kValue);
    
    updateMLChart(results);
    updateMLMetrics(results);
}

function simulateMLTraining(algorithm, k) {
    // Simulate classification data
    const class1 = [];
    const class2 = [];
    
    for (let i = 0; i < 30; i++) {
        class1.push({
            x: Math.random() * 40 + 10,
            y: Math.random() * 40 + 10
        });
        class2.push({
            x: Math.random() * 40 + 50,
            y: Math.random() * 40 + 50
        });
    }
    
    // Simulate metrics based on algorithm and parameters
    let accuracy, precision, recall;
    
    switch (algorithm) {
        case 'knn':
            // K affects overfitting/underfitting
            if (k <= 3) {
                accuracy = 0.92 + Math.random() * 0.05;
            } else if (k <= 7) {
                accuracy = 0.88 + Math.random() * 0.08;
            } else {
                accuracy = 0.82 + Math.random() * 0.08;
            }
            break;
        case 'decision-tree':
            accuracy = 0.85 + Math.random() * 0.1;
            break;
        case 'logistic':
            accuracy = 0.87 + Math.random() * 0.08;
            break;
        default:
            accuracy = 0.85;
    }
    
    precision = accuracy - Math.random() * 0.05;
    recall = accuracy - Math.random() * 0.05;
    
    return {
        class1,
        class2,
        accuracy: Math.min(0.99, accuracy),
        precision: Math.min(0.99, precision),
        recall: Math.min(0.99, recall)
    };
}

function updateMLChart(results) {
    const ctx = document.getElementById('mlChart');
    if (!ctx) return;
    
    const isDark = document.documentElement.dataset.theme === 'dark';
    const textColor = isDark ? '#a1a1aa' : '#52525b';
    const gridColor = isDark ? '#2a2a35' : '#e4e4e7';
    
    if (mlChart) {
        mlChart.destroy();
    }
    
    mlChart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    label: 'Class A',
                    data: results.class1,
                    backgroundColor: 'rgba(110, 231, 183, 0.7)',
                    borderColor: 'rgba(110, 231, 183, 1)',
                    borderWidth: 1,
                    pointRadius: 6
                },
                {
                    label: 'Class B',
                    data: results.class2,
                    backgroundColor: 'rgba(59, 130, 246, 0.7)',
                    borderColor: 'rgba(59, 130, 246, 1)',
                    borderWidth: 1,
                    pointRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: textColor }
                }
            },
            scales: {
                x: {
                    min: 0,
                    max: 100,
                    ticks: { color: textColor },
                    grid: { color: gridColor }
                },
                y: {
                    min: 0,
                    max: 100,
                    ticks: { color: textColor },
                    grid: { color: gridColor }
                }
            }
        }
    });
}

function updateMLMetrics(results) {
    document.getElementById('mlAccuracy').textContent = (results.accuracy * 100).toFixed(1) + '%';
    document.getElementById('mlPrecision').textContent = (results.precision * 100).toFixed(1) + '%';
    document.getElementById('mlRecall').textContent = (results.recall * 100).toFixed(1) + '%';
}

// ============================================
// SQL Practice
// ============================================

const mockDatabase = {
    employees: [
        { id: 1, name: 'Alice Chen', department: 'Engineering', salary: 75000, hire_date: '2021-03-15' },
        { id: 2, name: 'Bob Smith', department: 'Marketing', salary: 48000, hire_date: '2022-01-10' },
        { id: 3, name: 'Carol Davis', department: 'Analytics', salary: 68000, hire_date: '2020-08-22' },
        { id: 4, name: 'Dan Lee', department: 'HR', salary: 52000, hire_date: '2021-11-05' },
        { id: 5, name: 'Eve Wilson', department: 'Engineering', salary: 82000, hire_date: '2019-11-01' },
        { id: 6, name: 'Frank Brown', department: 'Analytics', salary: 71000, hire_date: '2020-05-18' },
        { id: 7, name: 'Grace Kim', department: 'Marketing', salary: 55000, hire_date: '2022-06-30' },
        { id: 8, name: 'Henry Zhang', department: 'Engineering', salary: 79000, hire_date: '2020-02-14' }
    ]
};

function initSQLPractice() {
    const runBtn = document.getElementById('runQuery');
    
    if (runBtn) {
        runBtn.addEventListener('click', runSQLQuery);
    }
}

function runSQLQuery() {
    const query = document.getElementById('sqlQuery').value.trim().toLowerCase();
    const resultsDiv = document.getElementById('sqlResults');
    
    try {
        const results = parseAndExecuteQuery(query);
        displayResults(results, resultsDiv);
    } catch (error) {
        resultsDiv.innerHTML = `<p style="color: var(--error);">Error: ${error.message}</p>`;
    }
}

function parseAndExecuteQuery(query) {
    // Simple SQL parser for demo purposes
    let results = [...mockDatabase.employees];
    
    // Handle SELECT *
    if (!query.includes('select')) {
        throw new Error('Query must start with SELECT');
    }
    
    // Handle WHERE clause
    const whereMatch = query.match(/where\s+(\w+)\s*(>|<|>=|<=|=|!=)\s*(['"]?\w+['"]?)/);
    if (whereMatch) {
        const [, field, operator, value] = whereMatch;
        const cleanValue = value.replace(/['"]/g, '');
        const numValue = parseFloat(cleanValue);
        
        results = results.filter(row => {
            const fieldValue = row[field];
            const compareValue = isNaN(numValue) ? cleanValue : numValue;
            const rowValue = isNaN(numValue) ? fieldValue : parseFloat(fieldValue);
            
            switch (operator) {
                case '>': return rowValue > compareValue;
                case '<': return rowValue < compareValue;
                case '>=': return rowValue >= compareValue;
                case '<=': return rowValue <= compareValue;
                case '=': return rowValue == compareValue;
                case '!=': return rowValue != compareValue;
                default: return true;
            }
        });
    }
    
    // Handle ORDER BY
    const orderMatch = query.match(/order\s+by\s+(\w+)(?:\s+(asc|desc))?/);
    if (orderMatch) {
        const [, field, direction = 'asc'] = orderMatch;
        results.sort((a, b) => {
            if (direction === 'desc') {
                return a[field] > b[field] ? -1 : 1;
            }
            return a[field] > b[field] ? 1 : -1;
        });
    }
    
    // Handle LIMIT
    const limitMatch = query.match(/limit\s+(\d+)/);
    if (limitMatch) {
        results = results.slice(0, parseInt(limitMatch[1]));
    }
    
    return results;
}

function displayResults(results, container) {
    if (results.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted);">No results found</p>';
        return;
    }
    
    const headers = Object.keys(results[0]);
    
    let html = '<table><thead><tr>';
    headers.forEach(h => {
        html += `<th>${h}</th>`;
    });
    html += '</tr></thead><tbody>';
    
    results.forEach(row => {
        html += '<tr>';
        headers.forEach(h => {
            let value = row[h];
            if (h === 'salary') {
                value = value.toLocaleString();
            }
            html += `<td>${value}</td>`;
        });
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

// ============================================
// Dashboard Charts
// ============================================

let progressChart = null;

function initCharts() {
    initProgressChart();
}

function initProgressChart() {
    const ctx = document.getElementById('progressChart');
    if (!ctx) return;
    
    const isDark = document.documentElement.dataset.theme === 'dark';
    const textColor = isDark ? '#a1a1aa' : '#52525b';
    
    if (progressChart) {
        progressChart.destroy();
    }
    
    progressChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Completed', 'In Progress', 'Not Started'],
            datasets: [{
                data: [4, 1, 7],
                backgroundColor: [
                    'rgba(110, 231, 183, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(42, 42, 53, 0.8)'
                ],
                borderColor: [
                    'rgba(110, 231, 183, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(42, 42, 53, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textColor,
                        padding: 20,
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}

