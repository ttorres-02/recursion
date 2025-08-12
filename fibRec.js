const fib = function(n, arr){
    

    if(n === 0){

        console.log(arr)
    }else{

        let sum = arr[arr.length-1] + arr[arr.length-2];
        arr.push(sum);

        return fib(n -1, arr)


    }    
    }


    fib(10, [1,2])