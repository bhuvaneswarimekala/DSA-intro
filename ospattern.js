let n=5;
for(let i=0;i<n;i++){
    console.log("*".repeat(i));
}

for(let i=0;i<8;i++){
    let row=" ";
    for(let j=0;j<i+1;j++){
        row=row+i+ "*" + j;
    }
    console.log(row);
}

for(let i=0;i<8;i++){
    let row=" ";
    for(let j=0;j<i;j++){
        row=row+j;
    }
    console.log(row);
}

for(let i=0;i<8;i++){
    let row=" ";
    for(let j=0;j<i;j++){
        row=row+"*";
    }
    console.log(row);
}