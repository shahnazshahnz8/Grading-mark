  let mark = prompt('Enter your mark :')
    
  if(isNaN(mark)){
   console.log("Invaild Input");
   

  }
   else if(mark>100){
    console.log('Invaild number');
    }else if(mark>=80){
        console.log('A+');
        
    }else if(mark>=70){
        console.log("A");
        
    }else if(mark>=60){
        console.log('A-');
        
    }else if(mark>=50){
        console.log('B');
        
    }else if(mark>=40){
        console.log('C');
        
    }else if(mark>=33){
        console.log('D');
        
    }else if(mark<0){
        console.log('Invaild number');
      
      
    }else{
        console.log('Fail');
    } 


// let letter = prompt("Enter your letter")
//  if(letter==='a' || letter==='A' || letter==='e' || letter==='E' || letter==='i' || letter==='I' || letter==='o' || letter==='O' || letter==='u' || letter==='U'){
//     console.log("This letter is a vowel");
    
//  }else{
//     console.log("This letter is a consonant");
    
//  }

//   let num = prompt('Enter your number')
//    if(num>='A' && num<='Z'){
//       console.log('This letter is capital');
      
//    }else if(num>='a' && num<='z'){
//       console.log('This letter is small');
      
//    }else{
//       console.log('This not a letter');
      
//    }