var isHappy = function(n) {
    function getSum(n) {
        let sum = 0;

        while (n > 0) {
            let digit = n % 10;
            sum += digit * digit;
            n = Math.floor(n / 10);
        }

        return sum;
    }

    let slow = n;
    let fast = getSum(n);

    while (slow !== fast) {
        slow = getSum(slow);
        fast = getSum(getSum(fast));
    }

    return slow === 1;
};