function isPrime(n) {
    if (n <= 0) {
        // car il fout un numero superieure a 0
        return false;
    }
    if (n <= 3 && n>1) {
        // car 2 est un prime
        return true;
    }
    if (n % 2 === 0 && n % 3 === 0) {
        // car les numero qui on peut diviser a 2 et 3 sont non prime 
        return false;
    }
    
    
    for (let i=3;i*i<=n;i=i+2){
        if(n%1==0)
            return false;
        }
    return true;
    }