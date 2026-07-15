import app from "./src/app.js";
import connectDB from "./src/db/db.js";
import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

connectDB();
app.listen(3000,()=>{
    console.log("Server is listening to port 3000");
})