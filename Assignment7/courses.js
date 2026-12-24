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

async function getAllCourses() {
    try {
        const [rows] = await db.execute("SELECT * FROM courses")
        return rows;
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function getCourseById(courseId) {
    try{
        const sql = "SELECT * FROM courses WHERE courseId = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR:",err)
    }
    
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours){
    try{
        const sql = "INSERT INTO courses (courseName, description, startDate, endDate, totalPlannedHours) VALUES(?,?,?,?,?)"
        const [rows] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours])
        return rows[0] || null
    }
    catch(err){
        console.log("Error:",err)
    }
}

async function updateCourse(courseId, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "UPDATE courses SET description=?, startDate=?, endDate=?, totalPlannedHours=? WHERE courseId=?"
        const [result] = await db.execute(sql, [description, startDate, endDate, totalPlannedHours,courseId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET Status=? WHERE courseId=?"
        const [result] = await db.execute(sql, [status,courseId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE courseId = ?"
        const [result] = await db.execute(sql, [courseId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function main() {
    try {

        const count = await getAllCourses()
        console.log(count)
        console.log("------------------------------")

        const courseId = 1
        const course = await getCourseById(courseId)
        if (course != null)
            console.log("Found:", course)
        else
            console.log("Course Not Found")
        console.log("------------------------------")

        const newCourse = await createCourse("DBMS", "learn DBMS",  "2026-08-01", "2026-08-30", "70")
        console.log(newCourse)
        console.log("------------------------------")

        const update = await updateCourse(2, "Learn CPP","2026-09-02","2026-10-20",50)
        console.log("course updated:",update)
        console.log("------------------------------")

        const updateStatus = await updateCourseStatus(3, "Completed")
        console.log("course updated:",updateStatus)
        console.log("------------------------------")
  
        const deletecourse = await deleteCourse(9)
        console.log(deletecourse)

    }
    catch(err) {
        console.log("ERROR:", err)
    }
    finally {
        await db.end()
    }
}

main()
