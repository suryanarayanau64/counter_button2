let count=0;

function increase()
{
    count++;
    document.getElementById("incre").innerHTML=count;
}

function decrease()
{
    if(count>=1)
    {
        count--;
        document.getElementById("incre").innerHTML=count;
    }
}