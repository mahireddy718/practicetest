function createcounter(){
    let count=0;
    return function increment(){
        count++;
        return count;
    }
}
const counter=createcounter();
console.log(counter());
console.log(counter());
console.log(counter());