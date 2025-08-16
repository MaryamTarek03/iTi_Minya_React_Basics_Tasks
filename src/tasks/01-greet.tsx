/*
01 - Hello, Your Name

-- Q1: Where should you store your name?
It can be stored in a variable or passed in props
Here I stored in props

-- Q2: How do you insert a variable into JSX?
You can insert a variable into JSX by using curly braces { }.
Here I wrote {name}
*/

type Props = {
    name: string;
}

const Greet = ({ name }: Props) => {
    return ( <h1>Hello, {name}!</h1> );
}

export default Greet;