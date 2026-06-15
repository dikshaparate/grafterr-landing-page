async function getContent() {

    return new Promise(async (resolve) => {

        setTimeout(async () => {

            const response = await fetch("./assets/data/content.json");

            const data = await response.json();

            resolve(data);

        }, 1500);

    });

}