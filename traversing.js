
const twosum = () => {
    // o(n2)
    let array = [0,4,3,5,8] , target = 9;
    for (let i=0;i<array.length;i++){
        for( let j= i+1; j<array.length; j++){
            if(array[i]+array[j] == target){
               console.log(`Two Sum O(n^2)==== ${[i,j]}`)
            }
        }
    }
    //o(n)
    let map = {};

    for (let i = 0; i < array.length; i++) {
    let diff = target - array[i];
    if (map[diff] !== undefined) {
         console.log(`Two Sum O(n)==== ${ [map[diff], i]}`)
        return [map[diff], i];
    }

    map[array[i]] = i;
    }
}

const secondLargest = () => {
    let array = [5,9,7,7];
    let SecondLargest = -Infinity;
    let Largest = -Infinity;
    for(let i=0; i<array.length; i++){
        if(array[i]>Largest){
            SecondLargest = Largest;
            Largest = array[i]
        }
        else if(array[i]>SecondLargest && array[i] !== Largest){
            SecondLargest = array[i]
        }
    }
    console.log(`Find Second Largest in ${[array]} : ${SecondLargest}`)

}

const minimum = () => {
    let array = [5,9,7,1];
    let min = array[0];
    for(let i=1; i<array.length; i++){
        if(array[i]<min && array[i] !== min){
            min = array[i]
        }
    }
    console.log(`Find minimum in ${[array]} : ${min}`)

}

const maximum = () => {
    let array = [5,9,7,1,9,1];
    let max = array[0];
    for(let i=1; i<array.length; i++){
        if(array[i]>max&& array[i] !== max){
            max = array[i]
        }
    }
    console.log(`Find maximum in ${[array]} : ${max}`)

}

const sumOfAllElementInsideArray = () =>{
    let array = [1,2,3,4];
    let sum=0;
    for(let i=0;i<array.length;i++){
        sum += array[i]
    }
    console.log(`Add all elemnts inside Array ${array} is : ${sum}`)
}

const findAvg = () =>{
    let array = [2,4,6]
    let sum = 0;
    for(let i = 0; i<array.length; i++){
        sum += array[i]
    }
    let avg = sum / array.length
    console.log(`Fin the Avg in ${array} is : ${avg}`)
}

const subarray = () =>{
    let array = [2,4,6,1,2]
    let k = 3;
    for(let i= 0; i<array.length-k; i++){
        let sub = [];
        for(let j =i;j<i+k;j++){
            sub.push(array[j])
        }
       console.log(`Fin the subarray in ${array} in size of ${k} is : ${sub}`)
    }
    
}
const slidingWindowSum = () =>{
    //find maximum sum of subarray size of k
    let array = [2,1,1,6,2]
    let k = 3;
    let windowSum = 0, max = 0;
    //find first window
    for(let i=0; i<k; i++){
        windowSum +=array[i];
    }
    max = windowSum
    //find max of subarray's sum - slide window
    for(let i=k; i<array.length; i++){
            windowSum = windowSum - array[i-k] + array[i]
            max = Math.max(windowSum,max)
    }
       console.log(`Fin the max sum in subarray in ${array} in size of ${k} is : ${max}`)
    
}

const palindrome = () => {
    let str = "madam";
    let reverse ="";
    for(let i=str.length-1;i>=0;i--){
        // reverse.concat(str[i])
        reverse+=str[i]
    }
    if(str === reverse) console.log(`${str}  is palindrome`)
    else console.log(`${str} ${reverse} is not palindrome`)

    for(let i=0;i<str.length/2;i++){
        if(str[i] !== str[str.length-1-i]){
            console.log("Not palindrome")
            return
        }
    }
    console.log("palindrome")
}
const charFequency = () => {
    let str = "helllo" , count = {};
    for (let i= 0;i<str.length;i++){
        count[str[i]] =( count[str[i]]|| 0) +1
    }
    console.log(count)
}

//func calling
// twosum()
// secondLargest()
// minimum()
// maximum()
// sumOfAllElementInsideArray()
// findAvg()
// subarray()
// slidingWindowSum()
// palindrome();
charFequency()