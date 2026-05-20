import {cowsay} from 'cowsayjs';

const frasiRandom = [
    'Ciao, sono una mucca parlante!',
    'Muuuu! Sono una mucca molto simpatica.',
    'La vita è moooolto bella!',
    'Sono una mucca che ama il coding!',
    'Muuuu! Sono una mucca che sa parlare!',   
]

const indiceCasuale = Math.floor(Math.random() * frasiRandom.length);
const fraseCasuale = frasiRandom[indiceCasuale];

console.log(cowsay(fraseCasuale));