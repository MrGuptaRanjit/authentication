import app from "./src/app.js";
import dns from "dns"
dns.setServers(["1.1.1.1","8.8.8.8"])

import connectDB from "./src/config/db.js";


app.listen(3000,()=>{
    console.log("Server is running at PORT : 3000")
})

connectDB()