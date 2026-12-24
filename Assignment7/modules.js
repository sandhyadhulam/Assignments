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

async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules")
        return rows;
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function getModulesById(moduleId) {
    try{
        const sql = "SELECT * FROM modules WHERE moduleId = ?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR:",err)
    }
    
}

async function createModules(courseId, moduleName, description, plannedHours){
    try{
        const sql = "INSERT INTO modules (courseId, moduleName, description, plannedHours) VALUES(?,?,?,?)"
        const [result] = await db.execute(sql, [courseId, moduleName, description, plannedHours])
        return result.insertId
    }
    catch(err){
        console.log("Error:",err)
        throw err
    }
}

async function updateModules(moduleName, description, plannedHours,moduleId) {
    try {
        const sql = "UPDATE modules SET moduleName=?, description=?,plannedHours=? WHERE moduleId=?"
        const [result] = await db.execute(sql, [moduleName, description, plannedHours,moduleId ])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET Status=? WHERE moduleId=?"
        const [result] = await db.execute(sql, [status,moduleId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE moduleId = ?"
        const [result] = await db.execute(sql, [moduleId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function main() {
    try {

        const count = await getAllModules()
        console.log(count)
        console.log("------------------------------")

        const moduleId = 1
        const module = await getModulesById(moduleId)
        if (module != null)
            console.log("Found:", module)
        else
            console.log("module Not Found")
        console.log("------------------------------")

        const newModule = await createModules(6,"Introduction to CPP","You can learn CPP",23)
        console.log(newModule)
        console.log("------------------------------")

        const update = await updateModules(2, "Introduction to HTML","you can learn html",26)
        console.log("module updated:",update)
        console.log("------------------------------")

        const updateStatus = await updateModuleStatus(3, "Completed")
        console.log("moduleStatus updated:",updateStatus)
        console.log("------------------------------")
  
        const deletemodule = await deleteModule(8)
        console.log(deletemodule)

    }
    catch(err) {
        console.log("ERROR:", err)
    }
    finally {
        await db.end()
    }
}

main()
