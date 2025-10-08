console.log("Hello coder army");

function greet(){
    let a =14;
    let b=56;

    function meet(){
        console.log(a);
        console.log(b);
    }
    return meet;
}

const num=greet();

num();