//Retourner une référence unique

export function uniqueName(prefix : string) : string {
    return prefix + '-' + Date.now();
}
export function uniquefirstName(prefix : string) : string {
    return prefix + '-' + Date.now();
}
console.log(uniqueName('RECETTE'));

// Retourne un code postal à 5 chiffres 

export function randomPostalCode(): string {
    const number = Math.floor(10000 + Math.random()*90000);
    return number.toString();
}

console.log(randomPostalCode())