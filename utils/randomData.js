export function generateRandomNumber() {
    return Math.floor(Math.random() * 1000000);
}

export function generateEmployeeName(baseName) {
    return `${baseName}_${generateRandomNumber()}`;
}
