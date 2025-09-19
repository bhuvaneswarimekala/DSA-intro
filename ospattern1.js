for(let i=5;i>0;i--){
console.log("*".repeat(i));
}

for(i=0;i<5;i++){
    let row=" ";
    for(let j=5;j>i;j--){
        row=row+j;
    }
    console.log(row)
}

for(i=0;i<5;i++){
    let row=" ";
    for(let j=5;j>i;j--){
        row=row+i;
    }
    console.log(row)
} 

for(i=0;i<5;i++){
    let row=" ";
    for(let j=5;j>i;j--){
        row=row+(i+1);
    }
    console.log(row)
} 

for(let i=0;i<5;i++){
    let row=" ";
    for(let j=0;j<5-i;j++){
        row=row+(j+1);
    }
    console.log(row);
}