function evaluate(nums){
    for(let i=0;i<nums.length;i++){
        if(nums[i]%2===0){
            nums[i]=nums[i]*nums[i];
        }
    }
    return nums;
}

let nums=[1,2,3,4,5,6]
let ans=evaluate(nums);
console.log(ans);