function getHistory(){
    return document.getElementById("history-value").innerText;
}
function printHistory(num){
    document.getElementById("history-value").innerText=num;
}
function getOutput(){
    return document.getElementById("output-value").innerText;
}
function printDocument(num){
    if (num==""){
        document.getElementsById("output-value").innerText=num;
    }
    else{
        document.getElementById("output-value").innerText=getFormattedNumber(num);
    }
}
function getFormattedNumber(num){
    if(num=="-"){
        return"";
    }
    var n=Number(num);
    var value = n.toLocaleString("en");
    return value;
}
function reverseNumberFormat(num){
    return Number(num.replace(/,/g,''));
}
var operato = document.getElementsByClassName("operator");
for(var i=0; i<operator.lenght;i++){
    operator(i).addEventListener('click',function(){
        if(this.id=="clear"){
            printHistory("");
            printOutput("");
        }
else if(this.id=="backspace"){
    var output=reverseNumberFormat(getOutput()).toString();
    if(output){
        output= output.slice(0,-1);
        printOutput(output);
    }
}
else{
    var output=getOutput();
    var history=getHistory();
    if(output=="&&history!="){
        if(isNaN(history[history.lenght-1])){
            history= history.slice(0,-1)
        }
    }
    if(Output!="" || history!=""){
        output= output==""?output:reverseNumberFormat(output);
        history=history+output;
        if(this.id=="="){
            var result=eval(history);
            printOutput(result);
            printHistory("");
        }
    else{
        history=history=this.id;
        printHistory(history);
        printOutput("");
    }
    }
}

    }
}