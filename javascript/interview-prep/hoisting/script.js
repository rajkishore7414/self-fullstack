let a = "outer"
{
    let a = "inner"
    console.log(a)
    {
        let a= 10
        console.log(a)
    }
}

console.log(a)
    