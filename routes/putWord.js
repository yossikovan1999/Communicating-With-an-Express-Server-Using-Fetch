import { BASE_URL } from "../consts.js";
import { getInput } from "../io/io.js";

async function putWord(word){
    
    const option = {method : "PUT"}

    const response = await fetch(BASE_URL + `/shout/${word}`, option);

    if(!response.ok){
        throw new Error("Unable to fetch the data!");
    }

    const result = await response.json();

    return result.result;

}

async function getWordFromUser(){
    
    try{
    const word = getInput("please input a word.");
    
    const result = await putWord(word);

    return `Uppercased - ${result.uppercased}, length - ${result.length}, "long ? " ${result.is_long}`
    }catch(error){
        console.log(error);
    }
   
}


export default getWordFromUser;