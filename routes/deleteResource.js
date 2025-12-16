import { BASE_URL } from "../consts.js";

async function deleteResource() {
  const options = {
    method: "DELETE",
    headers: {
      "x-role": "admin" 
    },
  };

  const respone = await fetch(BASE_URL + "/secure/resource", options);
  const data = await respone.json();

  return data.result;
}

export default deleteResource;
