import getData from "./lib/service.js";

async function start() {
    const data = await getData(1);
    console.log(data);
}

start();