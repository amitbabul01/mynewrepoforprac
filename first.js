console.log("Hello coder army");

function greet(){
    let a =14;
    let c=90;
    let b=56;

    function meet(){
        console.log(a);
        console.log(c);
        console.log(b);
    }
    return meet;
}

const num=greet();

num();