const sorgeMert = function(arr){


//base case
if(arr.length < 2){

    return arr
}

let half = (Math.floor(arr.length/2));
let leftSide = arr.slice(0, half);
let rightSide = arr.slice(half)


return merge(sorgeMert(leftSide), sorgeMert(rightSide))

}



const merge = function(leftSide, rightSide){


let sortedArray = []



while(leftSide.length && rightSide.length){


    if(leftSide[0] <= rightSide[0]){

        sortedArray.push(leftSide.shift())

    }else{

        sortedArray.push(rightSide.shift())

    }

}

    return [...sortedArray, ...leftSide, ...rightSide];

}




const numbers = [4, -11, 3, 1122, 0, 921, -226];
console.log(sorgeMert(numbers))