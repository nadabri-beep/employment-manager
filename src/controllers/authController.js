const auth = require('../models/authModel')
const jwt = require('jsonwebtoken')

const secretKey = "nada"
exports.login = async (req, res) => {
    const { email, password } = req.body
    const account = await auth.findUser({ email, password })
    if (account) {
        const token = jwt.sign({ id: account.id, role: account.role }, secretKey, { expiresIn: '1h' })
        res.json(
            {
                success: true,
                token,
                message: 'welcome!!!'
            }
        )
    }
    else {
        res.status(400).json({
            success: false,
            message: 'account not found!!!'
        })
    }
}

exports.register = async (req, res) => {
    const { name, salary, deppartment, dateOfBirth, email, password } = req.body || {}
    if (!name || !salary || !deppartment || !dateOfBirth || !email || !password) return res.status(400).json({ message: 'all fields are required!' })




    const account = auth.findUser({ email })

    if (account)
        return res.status(400).send('account already exists!')

    const success = await auth.createAuth({ name, salary, deppartment, dateOfBirth, email, password })

    if (!success) return res.status(404).json({
        success,
        message: 'user creation failed!'
    })

    res.json({
        success,
        message: 'user created successfully!'
    })


}

exports.isAdmin = (req, res,) => {
    const header = req.headers['authorization']
    const token = header && header.split(' ')[1]
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'access denied'
        })
    }
    jwt.verify(token, secretKey, (err, decoded) => {
        if (decoded.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'forbidden'
            })
        }
        req.user = decoded

    })

}

exports.getUsers = async (req, res) => {
    const accounts = await auth.getAllAuths();
    if (accounts) {
        res.json({
            success: true,
            accounts
        })
    }
    else {
        res.status(400).send()
    }
}

exports.getUserById = async (req, res) => {
    try {
        const user = await auth.findUser({ id: req.params.id });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.json({
            success: true,
            user
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
