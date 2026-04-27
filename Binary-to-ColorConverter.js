/**
 * Convierte un bloque de 10 strings binarias (50 chars c/u)
 * a un color RGB promedio.
 *
 * Formato por string:
 * - bits 0..7   => azul
 * - bits 8..15  => rojo
 * - bits 42..49 => verde (ultimos 8)
 */
function binaryFrameToRgb(binaryRows, defaultColor = { r: 128, g: 128, b: 128 }) {
	if (!Array.isArray(binaryRows) || binaryRows.length !== 10) {
		return { ...defaultColor };
	}

	let redTotal = 0;
	let greenTotal = 0;
	let blueTotal = 0;

	for (const row of binaryRows) {
		if (typeof row !== "string" || row.length !== 50 || /[^01]/.test(row)) {
			return { ...defaultColor };
		}

		const blueBits = row.slice(0, 8);
		const redBits = row.slice(8, 16);
		const greenBits = row.slice(-8);

		blueTotal += parseInt(blueBits, 2);
		redTotal += parseInt(redBits, 2);
		greenTotal += parseInt(greenBits, 2);
	}

	return {
		r: Math.round(redTotal / binaryRows.length),
		g: Math.round(greenTotal / binaryRows.length),
		b: Math.round(blueTotal / binaryRows.length),
	};
}

function rgbToCss(rgb) {
	return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}

// Export para browser y para pruebas en Node.
if (typeof module !== "undefined" && module.exports) {
	module.exports = { binaryFrameToRgb, rgbToCss };
}
