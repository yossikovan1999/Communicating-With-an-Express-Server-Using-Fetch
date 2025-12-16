import { getInput } from "../io/io.js";
import getGreetFromUser from "../routes/greet.js";
import getAverageFromUser from "../routes/average.js";
import getWordFromUser from "../routes/putWord.js";
import deleteResource from "../routes/deleteResource.js";


function printAll(data){

    data.forEach(message => {
        console.log(message)
    });

}


function getPromiseAll() {
  return Promise.all([
    getGreetFromUser(),
    getAverageFromUser(),
    getWordFromUser(),
    deleteResource(),
  ]);
}

async function callAllSequentially() {
  
  let result;

  try {
    result = await getWordFromUser();
    console.log(result);
    result = await getGreetFromUser();
    console.log(result);
    result = await getAverageFromUser();
    console.log(result);
    result = await deleteResource();
    console.log(result);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

async function menu() {
  const input = getInput("please enter a number in the range 1 - 4");
  let result;

  switch (input) {
    case "1":
      result = await getGreetFromUser();
      console.log(result);
      break;
    case "2":
      result = await getAverageFromUser();
      console.log(result);
      break;
    case "3":
      result = await getWordFromUser();
      console.log(result);
      break;
    case "4":
      result = await deleteResource();
      console.log(result);
      break;
    case "5":
      result = await callAllSequentially();
      break;
    case "6":
      result = await getPromiseAll();
      printAll(result);
  }
}

export default menu;
