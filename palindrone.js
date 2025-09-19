 var ispalindrome=function(x){
if(x<0){
   return false;
}
 let Xcopy=x;
 let rev=0;
 while(x>0){
    rem=n%10;
    rev=(10*rev)+rem;
    n=Math.floor(n/10);
 }
 if(Xcopy==rev){
   return true;
 }
 else{
   return false;
 }
}
 
 