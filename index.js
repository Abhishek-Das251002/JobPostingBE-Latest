const {makeDbConnection} = require("./dbConnection")
const express = require("express")
const cors = require("cors")
const Job = require("./jobPosting.model")

app = express()
app.use(express.json())

const corsOptions = {
    origin: "*",
    credentials: true,
}

app.use(cors(corsOptions))

makeDbConnection()

app.post("/allJobs", async (req, res) => {
    try{
        const newJob = new Job(req.body)
        const saveJob = await newJob.save()
        if(saveJob){
            res.status(201).json({message: "job added successfully."})
        }
    }catch(error){
        res.status(500).json({message: error.message})
    }
})

app.get("/allJobs", async (req, res) => {
    try{
        const getAllJobs = await Job.find()
        if(getAllJobs.length !== 0){
            res.status(200).json(getAllJobs)
        }else{
            res.status(404).json("jobs not found.")
        }
    }catch(error){
        res.status(500).json({message: error.message})
    }
})

app.get("/allJobs/:id", async (req, res) => {
    try {
        const {id} = req.params
        const getJobById = await Job.find({_id: id})
        if(getJobById){
            res.status(200).json(getJobById)
        }else{
            res.status(404).json("job not found.")
        }
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

app.delete("/allJobs/:id", async (req, res) => {
    try {
        const {id} = req.params
        const jobToDelete = await Job.findByIdAndDelete(id)
        if(jobToDelete){
            res.status(200).json("job deleted successfully.")
        }else{
            res.status(404).json("job not found.")
        }
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

PORT = 3000


app.listen(PORT ,() => {
    console.log(`app is running on port ${PORT}`)
})