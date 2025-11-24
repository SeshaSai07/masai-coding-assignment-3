function createBankAccount() {
  let balance = 0;                
  let transactionHistory = [];    

  return {
    deposit(amount) {
      balance += amount;
      transactionHistory.push(`Deposited: ${amount}`);
      console.log(`Deposited: ${amount}`);
    },

    withdraw(amount) {
      if (amount > balance) {
        console.log("Insufficient balance");
        transactionHistory.push(`Failed withdrawal: ${amount}`);
      } else {
        balance -= amount;
        transactionHistory.push(`Withdrawn: ${amount}`);
        console.log(`Withdrawn: ${amount}`);
      }
    },

    checkBalance() {
      console.log(`Current balance: ${balance}`);
      return balance;
    },

    getHistory() {
      return [...transactionHistory]; 
    }
  };
}
const account = createBankAccount();

account.deposit(500);    
account.withdraw(200);    
account.withdraw(400);    

console.log(account.balance);          
account.checkBalance();                
console.log(account.getHistory());     
