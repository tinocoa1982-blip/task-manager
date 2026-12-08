function hello()
{
    console.log("hello there!");
}

function init()
{
    console.log("hello from the init!");
    hello();
}

window.onload = init; // Force that the html and css gets resolved before that we
// execute the logic