export function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
}
export function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
export function range(n) {
    return Array.from({ length: n }, (_, i) => i);
}
