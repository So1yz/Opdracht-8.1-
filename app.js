function getValues()
{
    Value1 = document.getElementById("input1").value;
    Value2 = document.getElementById("input2").value;
}

function SetResult(result)
{
    resultaat.innerHTML = "Het resultaat:" + result
}

function Multiply()
{
    getValues();
    Result = Value1 * Value2;
    SetResult(Result);
}

function Divide()
{
    getValues();
    Result = Value1 / Value2;
    SetResult(Result);
}

function Sum()
{
    getValues();
    Result = Value1 + Value2;
    SetResult(Result);
}

function Minus()
{
    getValues();
    Result = Value1 - Value2;
    SetResult(Result);
}
