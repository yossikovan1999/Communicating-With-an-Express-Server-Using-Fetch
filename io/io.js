import readlineSync from 'readline-sync';


export function getInput(message){

    return readlineSync.question(message + '\n');
}