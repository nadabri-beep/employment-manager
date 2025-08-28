
const fs = require('fs/promises')
class auth {
    constructor(id, name, salary, deppartment, dateOfBirth, email, password, role) {
        this.id = auth.generateid()
        this.name = name
        this.salary = salary
        this.deppartment = deppartment
        this.dateOfBirth = dateOfBirth
        this.email = email
        this.password = password
        this.role = role

    }

    static generateid() {
        return Math.floor(Math.random() * 10000)
    }
    static async getAllAuths() {
        try {
            const data = await fs.readFile('../src/data/auth.json', 'utf-8')
            const accounts = JSON.parse(data)
            return accounts
        } catch (err) {
            console.log(err)
        }
    }
    // {
    //     "id": 2227,
    //     "name": "youssef",
    //     "salary": 1000,
    //     "deppartment": "it",
    //     "dateOfBirth": "13/12/2013",
    //     "email": "youssef@email.com",
    //     "password": "password",
    //     "role": "user"
    //   }
    static async findUser(searchParams) {
        try {
            const userKey = Object.keys(searchParams);
            const data = await fs.readFile('../src/data/auth.json', 'utf-8')
            const accounts = JSON.parse(data)
            const account = accounts.find(a => {
                for (let key of userKey) {
                    if (a[key] != searchParams[key]) {
                        return false
                    }
                }
                return true
            })
            return account
        } catch (err) {
            console.log(err)
        }
    }
    static async createAuth(data) {
        try {
            const { name, salary, deppartment, dateOfBirth, email, password } = data
            const accounts = await this.getAllAuths()
            const newacc = new auth(null, name, salary, deppartment, dateOfBirth, email, password, 'user')
            accounts.push(newacc)
            await fs.writeFile('../src/data/auth.json', JSON.stringify(accounts, null, 2))
            return true
        } catch (err) {
            console.log(err)
            return false
        }
    }
}

module.exports = auth