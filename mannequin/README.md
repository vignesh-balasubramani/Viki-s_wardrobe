# Mannequin

`import { createMannequin } from './mannequin/mannequin.js'` (ES module, three.js inside, no other files to load by hand).

    const m = await createMannequin(container, { base: './mannequin/', backdrop: 'none', angle: 12 })
    await m.wear(['burgundy-shirt', 'light-blue-jeans'], { tuck: false, open: true })
    m.setAngle(20); m.setAngle(180, { smooth: true }); m.onAngle(deg => {}); m.onProgress(p => {})
    m.setCamera({ fov: 0.5, height: 0.92, targetY: 0.5, pitch: 4 })   // null hands the camera back
    m.spin(true); m.zoom(0.8); m.dispose()

- `demo.html` shows it on white. `?wear=id,id` picks garments.
- backdrop 'none' is see-through with a soft floor shadow; 'room' is the grey daylight room.
- With pitch 0 the floor is seen edge on and its shadow shrinks to a line. Use 3 to 6 degrees.
- Without shoes in the list, the figure wears the pair named in the option `shoes` (default nike-air-force-1; null for none).
- Loads only what is worn: shapes/ (one per cut) and textures/ (front and back per garment).
- Needs a browser with DecompressionStream (Chrome 80, Safari 16.4, Firefox 113 or later).
- No body measurements are stored here.
