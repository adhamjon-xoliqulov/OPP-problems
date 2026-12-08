class BankAccount{
    #balance = 1000
    constructor(owner = 'ADAMJON'){
        let transactions = []
        let date = 0
        this.date = ''
        this.transactions = transactions
        this.owner = owner
    }

    deposit(d_amount){
        this.#balance += d_amount 
        this.saveTransactions('+', d_amount)
        
        return `Balansga ${d_amount} so'm qo'shildi✅.`
    }

    withdraw(w_amount){
        if(this.#balance > w_amount){
            this.#balance -= w_amount
            this.saveTransactions('-', w_amount)
            return`${w_amount} so'm yechildi✅`
        }else{return "Balansda mablag' yetarli emas❌"}
    }

    saveTransactions(res, amount){
        let d = new Date()
        this.date = `${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`
        let obj = {}
        
        if(res == '+'){
            obj['deposit'] = `➕ ${amount}`
            obj['withdraw'] = `🚫`
            obj['date'] = this.date
            obj['balance'] = this.#balance
        }else{
            obj['deposit'] = `🚫`
            obj['withdraw'] = `➖ ${amount}`
            obj['date'] = this.date
            obj['balance'] = this.#balance
        }
        this.transactions.push(obj)
        
    }

    getTransactions(){
        console.log(`\n-- History --\n`)
        for(let i = 0; i < this.transactions.length; i++){
            console.log(`${i + 1}) ${this.transactions[i]['deposit']} | ${this.transactions[i]['withdraw']} | ${this.transactions[i]['date']} | Joriy balans: ${this.transactions[i]['balance']}`)
        }
    }
}


let bank = new BankAccount()

console.log(bank.deposit(2000))
console.log(bank.withdraw(100))
bank.getTransactions()