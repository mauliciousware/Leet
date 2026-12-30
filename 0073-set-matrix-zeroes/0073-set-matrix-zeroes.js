var setZeroes = function(matrix) {
    let n = matrix.length;    // Rows
    let m = matrix[0].length; // Columns

    let zeroRow = false;
    let zeroCol = false;

    // Check first row
    for(let j = 0; j < m; j++){ // FIX 1
        if(matrix[0][j] == 0){
            zeroRow = true;
            break;
        }
    }

    // Check first column
    for(let i = 0; i < n; i++){ // FIX 2
        if(matrix[i][0] == 0){
            zeroCol = true;
            break;
        }
    }

    // Pass 1: Mark rows and columns (CORRECT)
    for(let i = 1; i < n; i++){
        for(let j = 1; j < m; j++){
            if(matrix[i][j] == 0){
                matrix[0][j] = 0;
                matrix[i][0] = 0;
            }
        }
    }

    // Pass 2: Set zeroes (CORRECT)
    for(let i = 1; i < n; i++){
        for(let j = 1; j < m; j++){
            if(matrix[0][j] == 0 || matrix[i][0] == 0){
                matrix[i][j] = 0;
            }
        }
    }

    // Pass 3: Apply flags
    if(zeroRow){
        for(let j = 0; j < m; j++){ // FIX 3
            matrix[0][j] = 0;
        }
    }

    if(zeroCol){
        for(let i = 0; i < n; i++){ // FIX 4
            matrix[i][0] = 0;
        }
    }
};