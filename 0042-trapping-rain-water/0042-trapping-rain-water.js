/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(arr) {
    let n = arr.length;

    let maxL = [];
    maxL[0] = arr[0];

    let maxR = [];
    maxR[n -1] = arr[n-1]
    let water = 0;

    for(let i = 1; i < n; i++){
        maxL[i] = Math.max(arr[i], maxL[i-1]);
        maxR[n-i-1] = Math.max(arr[n-i-1], maxR[n-i]);

    }

    // for(let i = n - 2; i >= 0; i--){
    //     maxR[i] = Math.max(arr[i], maxR[i+1]);
    // }

    for(let i = 0; i < n; i++){
        let wTrap = Math.min(maxL[i], maxR[i]) - arr[i];
        water += wTrap < 0? 0 : wTrap
    }

    return water;


};