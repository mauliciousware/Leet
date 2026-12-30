var setZeroes = function(matrix) {
    let m = matrix.length;
    let n = matrix[0].length;

    let zeroRow = false;
    let zeroCol = false;

    // Check if first row has a zero
    for (let j = 0; j < n; j++) {
        if (matrix[0][j] === 0) {
            zeroRow = true;
            break;
        }
    }

    // Check if first column has a zero
    for (let i = 0; i < m; i++) {
        if (matrix[i][0] === 0) {
            zeroCol = true;
            break;
        }
    }

    // Pass 1: Mark rows and columns
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            if (matrix[i][j] === 0) {
                matrix[i][0] = 0;
                matrix[0][j] = 0;
            }
        }
    }

    // Pass 2: Set values to zero using markers
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            if (matrix[i][0] === 0 || matrix[0][j] === 0) {
                matrix[i][j] = 0;
            }
        }
    }

    // Pass 3: Set first row and column using flags
    if (zeroRow) {
        for (let j = 0; j < n; j++) {
            matrix[0][j] = 0;
        }
    }

    if (zeroCol) {
        for (let i = 0; i < m; i++) {
            matrix[i][0] = 0;
        }
    }
};