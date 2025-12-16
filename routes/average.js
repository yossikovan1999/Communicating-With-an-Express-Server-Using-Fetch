import { BASE_URL } from "../consts.js";
import { getInput } from "../io/io.js";

/**
 *
 * @param {*} numbers
 * @returns
 */
async function getAverage(numbers) {
  const options = {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ numbers: numbers }),
  };

  const respone = await fetch(BASE_URL + "/math/average", options);

  if (!respone.ok) {
    throw new Error("error occured");
  }

  const result = await respone.json();

  return result.result;
}

/**
 *
 */
async function getAverageFromUser() {
  const userInput = getInput("Please enter numbers: ").split(" ");

  const numberArray = userInput.map((num) => Number(num));

  console.log(numberArray);

  const result = await getAverage(numberArray);

  return `count : ${result.count}, sum : ${result.count}, average : ${result.average}`;
}

export default getAverageFromUser;
