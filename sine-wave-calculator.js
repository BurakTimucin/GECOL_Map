/**
 * Sine Wave Calculator
 * A comprehensive module for calculating and generating sine waves
 */

class SineWaveCalculator {
    /**
     * Calculate sine wave value at a given point
     * @param {number} x - The x-coordinate (angle in radians or time)
     * @param {number} amplitude - Wave amplitude (default: 1)
     * @param {number} frequency - Wave frequency (default: 1)
     * @param {number} phase - Phase shift in radians (default: 0)
     * @param {number} offset - Vertical offset (default: 0)
     * @returns {number} The y-value at point x
     */
    static calculate(x, amplitude = 1, frequency = 1, phase = 0, offset = 0) {
        return amplitude * Math.sin(frequency * x + phase) + offset;
    }

    /**
     * Generate an array of sine wave points
     * @param {number} startX - Starting x value
     * @param {number} endX - Ending x value
     * @param {number} numPoints - Number of points to generate
     * @param {Object} params - Wave parameters {amplitude, frequency, phase, offset}
     * @returns {Array} Array of {x, y} coordinate objects
     */
    static generateWave(startX, endX, numPoints, params = {}) {
        const {
            amplitude = 1,
            frequency = 1,
            phase = 0,
            offset = 0
        } = params;

        const points = [];
        const step = (endX - startX) / (numPoints - 1);

        for (let i = 0; i < numPoints; i++) {
            const x = startX + (i * step);
            const y = this.calculate(x, amplitude, frequency, phase, offset);
            points.push({ x, y });
        }

        return points;
    }

    /**
     * Generate sine wave for a given time period
     * @param {number} duration - Duration in seconds
     * @param {number} sampleRate - Samples per second (Hz)
     * @param {Object} params - Wave parameters {amplitude, frequency, phase, offset}
     * @returns {Array} Array of {time, value} objects
     */
    static generateTimeSeries(duration, sampleRate, params = {}) {
        const {
            amplitude = 1,
            frequency = 1,
            phase = 0,
            offset = 0
        } = params;

        const numSamples = Math.floor(duration * sampleRate);
        const timeSeries = [];
        const dt = 1 / sampleRate;

        for (let i = 0; i < numSamples; i++) {
            const time = i * dt;
            const value = this.calculate(time * 2 * Math.PI, amplitude, frequency, phase, offset);
            timeSeries.push({ time, value });
        }

        return timeSeries;
    }

    /**
     * Calculate period of a sine wave
     * @param {number} frequency - Wave frequency
     * @returns {number} Period in the same units as frequency^-1
     */
    static getPeriod(frequency) {
        return (2 * Math.PI) / frequency;
    }

    /**
     * Calculate wavelength given frequency and velocity
     * @param {number} frequency - Wave frequency (Hz)
     * @param {number} velocity - Wave velocity (m/s)
     * @returns {number} Wavelength in meters
     */
    static getWavelength(frequency, velocity) {
        return velocity / frequency;
    }

    /**
     * Generate multiple sine waves and combine them
     * @param {number} x - The x-coordinate
     * @param {Array} waves - Array of wave parameter objects
     * @returns {number} Combined wave value
     */
    static combinedWaves(x, waves) {
        return waves.reduce((sum, wave) => {
            const { amplitude = 1, frequency = 1, phase = 0, offset = 0 } = wave;
            return sum + this.calculate(x, amplitude, frequency, phase, offset);
        }, 0);
    }

    /**
     * Generate points for multiple combined sine waves
     * @param {number} startX - Starting x value
     * @param {number} endX - Ending x value
     * @param {number} numPoints - Number of points to generate
     * @param {Array} waves - Array of wave parameter objects
     * @returns {Array} Array of {x, y} coordinate objects
     */
    static generateCombinedWave(startX, endX, numPoints, waves) {
        const points = [];
        const step = (endX - startX) / (numPoints - 1);

        for (let i = 0; i < numPoints; i++) {
            const x = startX + (i * step);
            const y = this.combinedWaves(x, waves);
            points.push({ x, y });
        }

        return points;
    }

    /**
     * Convert degrees to radians
     * @param {number} degrees - Angle in degrees
     * @returns {number} Angle in radians
     */
    static degreesToRadians(degrees) {
        return degrees * (Math.PI / 180);
    }

    /**
     * Convert radians to degrees
     * @param {number} radians - Angle in radians
     * @returns {number} Angle in degrees
     */
    static radiansToDegrees(radians) {
        return radians * (180 / Math.PI);
    }
}

// Example usage functions

/**
 * Example: Simple sine wave
 */
function exampleSimpleSineWave() {
    console.log("Simple Sine Wave Example:");
    const wave = SineWaveCalculator.generateWave(0, 2 * Math.PI, 100, {
        amplitude: 1,
        frequency: 1,
        phase: 0,
        offset: 0
    });
    console.log(`Generated ${wave.length} points`);
    console.log("First 5 points:", wave.slice(0, 5));
    return wave;
}

/**
 * Example: Damped sine wave
 */
function exampleDampedSineWave() {
    console.log("\nDamped Sine Wave Example:");
    const points = [];
    const numPoints = 100;
    const dampingFactor = 0.1;

    for (let i = 0; i < numPoints; i++) {
        const x = i * 0.1;
        const amplitude = Math.exp(-dampingFactor * x);
        const y = SineWaveCalculator.calculate(x, amplitude, 2, 0, 0);
        points.push({ x, y });
    }

    console.log(`Generated ${points.length} damped sine wave points`);
    console.log("First 5 points:", points.slice(0, 5));
    return points;
}

/**
 * Example: Multiple combined waves
 */
function exampleCombinedWaves() {
    console.log("\nCombined Waves Example:");
    const waves = [
        { amplitude: 1, frequency: 1, phase: 0, offset: 0 },
        { amplitude: 0.5, frequency: 2, phase: Math.PI / 4, offset: 0 },
        { amplitude: 0.25, frequency: 3, phase: 0, offset: 0 }
    ];

    const combined = SineWaveCalculator.generateCombinedWave(0, 4 * Math.PI, 200, waves);
    console.log(`Generated ${combined.length} points for combined wave`);
    console.log("First 5 points:", combined.slice(0, 5));
    return combined;
}

/**
 * Example: Audio-style sine wave (440 Hz A note)
 */
function exampleAudioSineWave() {
    console.log("\nAudio Sine Wave Example (440 Hz):");
    const duration = 0.1; // 0.1 seconds
    const sampleRate = 44100; // CD quality
    const frequency = 440; // A4 note

    const audioWave = SineWaveCalculator.generateTimeSeries(duration, sampleRate, {
        amplitude: 1,
        frequency: frequency / sampleRate * 2 * Math.PI,
        phase: 0,
        offset: 0
    });

    console.log(`Generated ${audioWave.length} samples`);
    console.log("First 5 samples:", audioWave.slice(0, 5));
    return audioWave;
}

// Export for use in Node.js or browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SineWaveCalculator,
        exampleSimpleSineWave,
        exampleDampedSineWave,
        exampleCombinedWaves,
        exampleAudioSineWave
    };
}
