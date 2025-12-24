//1.
/*const URL = "https://catfact.ninja/fact";

const btn = document.querySelector("#btn");
const factPara = document.querySelector("#fact");

const getFacts = async () => {
    console.log("getting data ....");
    let response = await fetch(URL);
    console.log(response);
    let data = await response.json();
    factPara.innerText = data.fact;
};*/



//2.
const URL = "https://catfact.ninja/fact";

const btn = document.querySelector("#btn");
const factPara = document.querySelector("#fact");


function getFacts() {
    fetch(URL)
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(data);
        factPara.innerText = data.fact;
    });
}


btn.addEventListener("click", getFacts);




//index.html code
/*<!--<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <button id="btn">Get a Fact</button>
    <p id="fact"></p>
</body>
<script src="api.js"></script>
</html>-->*/
