const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true,
    allowPublicKeyRetrieval: true
})

async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        return rows;
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function getUserById(userId) {
    try{
        const sql = "SELECT * FROM users WHERE id = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR:",err)
    }
    
}

async function createUser(name, email, passwd, mobile,  address, role){
    try{
        const sql = "INSERT INTO users (name, email, passwd, mobile,  address, role) VALUES(?,?,?,?,?,?)"
        const [rows] = await db.execute(sql, [name,email,passwd,mobile, address,role])
        return rows[0] || null
    }
    catch(err){
        console.log("Error:",err)
    }
}

async function updateUser(userId, name, mobile, address) {
    try {
        const sql = "UPDATE users SET name=?, mobile=?, address=? WHERE id=?"
        const [result] = await db.execute(sql, [name, mobile, address, userId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function deleteUser(userId) {
    try {
        const sql = "DELETE FROM users WHERE id = ?"
        const [result] = await db.execute(sql, [userId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function main() {
    try {
          const userId = 1
          const user = await getUserById(userId)
          if (user != null)
            console.log("Found:", user)
          else
            console.log("User Not Found")
        console.log("------------------------------")

        const email = "vishal@gmail.com"
        const users = await getUserByEmail(email)
        if (users != null)
           console.log("Found:", users)
        else
           console.log("User Not Found")
        console.log("------------------------------")

        const count = await getAllUsers()
        console.log(count)
        console.log("------------------------------")

        const newuser = await createUser("vidya", "vidya@gmail.com", "vidya123", "876543219", "ich", "customer")
        console.log(newuser)
        console.log("------------------------------")

        const update = await updateUser(2,"gayatri","9122453678","bhonemal Ich")
        console.log("user updated:",update)

        const deleteuser = await deleteUser(3)
        console.log(deleteuser)

    } catch(err) {
        throw err
    } finally {
        await db.end()
    }
}

main()


