/**
 * BitMirror32
 * -----------------------------------------
 * Reverses the bit order of a 32-bit unsigned integer.
 *
 * Example:
 * Input :
 * 00000010100101000001111010011100
 *
 * Output:
 * 00111001011110000010100101000000
 */

/**
 * Reverse all bits of a 32-bit unsigned integer.
 *
 * @param {number} value
 * @returns {number}
 */
function reverseBits32(value) {
    let reversedValue = 0;

    // Process exactly 32 bits
    for (let bit = 0; bit < 32; bit++) {

        // Shift current result to make room
        reversedValue <<= 1;

        // Copy the least significant bit
        reversedValue |= (value & 1);

        // Move to the next bit
        value >>>= 1;
    }

    // Return as unsigned integer
    return reversedValue >>> 0;
}

module.exports = reverseBits32;
