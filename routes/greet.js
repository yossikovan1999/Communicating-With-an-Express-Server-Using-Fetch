import { BASE_URL } from "../consts.js";
import { getInput } from "../io/io.js";


/**
 *
 * @param {*} userInput
 * @returns
 */
function validateInput(userInput) {
  const inputArr = userInput.split(" ");

  if (inputArr.length !== 2) {
    throw new Error("make sure to enter a correct input.");
  }

  return inputArr;
}


/**
 * async function that gets the greet from the server in laguage with name.
 * @param {*} name - string
 * @param {*} lang - string
 */
async function getGreet(name, lang) {
  const url = BASE_URL + `/greet/?name=${name}&lang=${lang}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Error occured while trying to fetch data.");
  }

  const result = await response.json();

  //this will return
  return result.result;
}


/**
 * get Greet From User
 */
export default async function getGreetFromUser() {
  const userInput = getInput("Please enter a language and a name: ");

  const [name, lang] = validateInput(userInput);

  const message = await getGreet(name, lang);

  return message;
}
