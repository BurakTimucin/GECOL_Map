# Sine Wave Calculator

A comprehensive JavaScript module for calculating and generating sine waves with various applications.

## Features

- Calculate sine wave values at specific points
- Generate wave data arrays
- Create time-series data for audio applications
- Combine multiple sine waves
- Interactive HTML demo with visualization
- Support for custom amplitude, frequency, phase, and offset

## Files

- **sine-wave-calculator.js** - Core calculation module
- **sine-wave-demo.html** - Interactive visual demonstration
- **SINE_WAVE_README.md** - This documentation

## Usage

### Basic Usage

```javascript
// Include the module
const { SineWaveCalculator } = require('./sine-wave-calculator.js');

// Calculate a single point
const y = SineWaveCalculator.calculate(x, amplitude, frequency, phase, offset);

// Example: y = sin(x)
const y1 = SineWaveCalculator.calculate(Math.PI / 2, 1, 1, 0, 0);
console.log(y1); // Output: 1

// Example: y = 2 × sin(3x + π/4) + 1
const y2 = SineWaveCalculator.calculate(0, 2, 3, Math.PI/4, 1);
```

### Generate Wave Data

```javascript
// Generate 100 points from 0 to 2π
const wave = SineWaveCalculator.generateWave(0, 2 * Math.PI, 100, {
    amplitude: 1,
    frequency: 1,
    phase: 0,
    offset: 0
});

// Returns array of {x, y} objects
console.log(wave[0]); // {x: 0, y: 0}
```

### Time Series for Audio

```javascript
// Generate 1 second of 440 Hz sine wave (A4 note)
const audioWave = SineWaveCalculator.generateTimeSeries(1, 44100, {
    amplitude: 1,
    frequency: 440 / 44100 * 2 * Math.PI,
    phase: 0,
    offset: 0
});
```

### Combine Multiple Waves

```javascript
// Create complex waveform from multiple sine waves
const waves = [
    { amplitude: 1, frequency: 1, phase: 0, offset: 0 },
    { amplitude: 0.5, frequency: 2, phase: 0, offset: 0 },
    { amplitude: 0.25, frequency: 3, phase: 0, offset: 0 }
];

const combined = SineWaveCalculator.generateCombinedWave(0, 4 * Math.PI, 200, waves);
```

### Wave Properties

```javascript
// Calculate period
const period = SineWaveCalculator.getPeriod(frequency);

// Calculate wavelength
const wavelength = SineWaveCalculator.getWavelength(frequency, velocity);

// Convert between degrees and radians
const radians = SineWaveCalculator.degreesToRadians(90);
const degrees = SineWaveCalculator.radiansToDegrees(Math.PI);
```

## Parameters

### Sine Wave Equation

```
y = A × sin(ωx + φ) + C
```

Where:
- **A** (amplitude): Height of the wave peaks
- **ω** (frequency): How many cycles occur in 2π radians
- **φ** (phase): Horizontal shift of the wave
- **C** (offset): Vertical shift of the wave

### Method Parameters

#### `calculate(x, amplitude, frequency, phase, offset)`
- `x`: Input value (angle in radians or time)
- `amplitude`: Wave amplitude (default: 1)
- `frequency`: Angular frequency (default: 1)
- `phase`: Phase shift in radians (default: 0)
- `offset`: Vertical offset (default: 0)

#### `generateWave(startX, endX, numPoints, params)`
- `startX`: Starting x value
- `endX`: Ending x value
- `numPoints`: Number of points to generate
- `params`: Object with {amplitude, frequency, phase, offset}

## Interactive Demo

Open `sine-wave-demo.html` in a web browser to:
- Visualize sine waves in real-time
- Adjust amplitude, frequency, phase, and offset with sliders
- Calculate specific values
- Generate and export wave data
- See the wave equation and properties

## Examples

### Example 1: Simple Sine Wave
```javascript
const wave = SineWaveCalculator.generateWave(0, 2 * Math.PI, 100);
// Generates standard sine wave from 0 to 2π
```

### Example 2: Damped Sine Wave
```javascript
const points = [];
for (let i = 0; i < 100; i++) {
    const x = i * 0.1;
    const amplitude = Math.exp(-0.1 * x); // Exponential decay
    const y = SineWaveCalculator.calculate(x, amplitude, 2, 0, 0);
    points.push({ x, y });
}
```

### Example 3: Wave Interference
```javascript
// Create two waves that interfere with each other
const wave1 = { amplitude: 1, frequency: 5, phase: 0, offset: 0 };
const wave2 = { amplitude: 1, frequency: 5.5, phase: 0, offset: 0 };

const interference = SineWaveCalculator.generateCombinedWave(
    0, 10 * Math.PI, 500, [wave1, wave2]
);
// Creates a beating pattern
```

## Mathematical Background

### Period and Frequency
- **Period (T)**: Time for one complete cycle = 2π/ω
- **Frequency (f)**: Number of cycles per unit = ω/2π

### Wavelength
- **Wavelength (λ)**: Distance of one complete cycle = velocity / frequency

### Phase Shift
- Positive phase shifts the wave left
- Negative phase shifts the wave right
- Phase is measured in radians (2π radians = 360°)

## Applications

1. **Signal Processing**: Audio synthesis, waveform analysis
2. **Physics**: Wave mechanics, oscillations
3. **Engineering**: AC circuits, vibration analysis
4. **Computer Graphics**: Animation, particle effects
5. **Mathematics**: Fourier analysis, trigonometry

## Browser Compatibility

Works in all modern browsers supporting:
- ES6 Classes
- Math.sin()
- Canvas API (for demo)

## License

Free to use for any purpose.

## Author

Created for the GECOL_Map project
