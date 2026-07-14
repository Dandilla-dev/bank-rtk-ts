export const names = ['Braavos', 'RiverLands', 'Westeros', 'Crownlands'];

export const getRandomIndex = (bound: number): number => Math.trunc(Math.random() * bound);

export const getRandomName = (index: number)=> ({name:names[index]});