class Rectangle {
  constructor(length, width) {
    this.length = length;
    this.width = width;
  }
  getArea(){
    return this.length*this.width;
  }
  getPerimeter(){
    return 2*(this.length+this.width);
  }
  isSquare(){
    return this.length===this.width?true:false;
  }

}

class Vehicle {
  passengers =[];
  constructor(type, capacity,color = 'black') {
    this.type = type;
    this.capacity = capacity;
    this.color =color;
  }
  paint(color){
    this.color = color;
    return color;
  }
  addPassenger(passenger){
    if(this.capacity<=this.passengers.length){
      return -1
    }
    this.passengers.push(passenger);
    return this.passengers.length;
  }
}

class PasswordManager {
  #password;
  constructor(password){
    this.#password=password;
  }
  checkPassword(attempt){
    return attempt=== this.#password;
  }
  setPassword(oldPassword, newPassword){
    if(this.checkPassword(oldPassword)){
      this.#password = newPassword;
      return true;
    }
    return false;
  }
}

class TodoList {
  #items =[];
  constructor(title){
    this.title =title;
  }
  addItem(description){
    this.#items.push(description);
    return this.#items.length;
  }
  removeItem(description){
    if(this.#items.includes(description)){
      this.#items.splice(this.#items.indexOf(description),1);
      return description;
    }
    return null;
  }
  getItems(){
    return [...this.#items];
  }
}

class BankAccount {
  #balance;
  static #total =0;
  constructor(firstName,lastName,balance = 0){
    this.firstName =firstName;
    this.lastName =lastName;
    this.#balance= balance;
    BankAccount.#total +=balance;
  }
  showBalance(){
    return `Your balance is $${this.#balance.toFixed(2)}`
  }
  deposit(amount){
    this.#balance +=amount;
     BankAccount.#total += amount;
    return `Your balance is $${this.#balance.toFixed(2)}`;
  }
  withdraw(amount){
    if (amount>this.#balance){
      return 'You do not have enough funds.';
    }
    this.#balance -= amount;
    BankAccount.#total -= amount;
    return `Your balance is $${this.#balance.toFixed(2)}.`;
  }
  static getTotalHoldings(){
    return BankAccount.#total;
  }
}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
