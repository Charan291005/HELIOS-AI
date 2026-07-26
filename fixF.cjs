const fs = require('fs');

let f1 = fs.readFileSync('./src/pages/LandingPage.tsx', 'utf8');
f1 = f1.replace(/\$\{avgTemp\}°F/, '${avgTemp}°C');
fs.writeFileSync('./src/pages/LandingPage.tsx', f1, 'utf8');

let f2 = fs.readFileSync('./src/pages/DigitalTwin.tsx', 'utf8');
f2 = f2.replace(/{state\.temp\.toFixed\(1\)}°F/g, '{state.temp.toFixed(1)}°C');
f2 = f2.replace(/>°F</g, '>°C<');
fs.writeFileSync('./src/pages/DigitalTwin.tsx', f2, 'utf8');

let f3 = fs.readFileSync('./src/pages/DemoMode.tsx', 'utf8');
f3 = f3.replace(/>°F</g, '>°C<');
fs.writeFileSync('./src/pages/DemoMode.tsx', f3, 'utf8');

let f4 = fs.readFileSync('./src/pages/DecisionCenter.tsx', 'utf8');
f4 = f4.replace(/74<span className="text-white\/40 font-sans text-xs ml-1">°F, Clear/g, '23.3<span className="text-white/40 font-sans text-xs ml-1">°C, Clear');
fs.writeFileSync('./src/pages/DecisionCenter.tsx', f4, 'utf8');

console.log('Fixed remaining °F');
