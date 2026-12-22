
import app from "./app/app.js";
import { ConnectDB } from "./config/db.js";

 ConnectDB()

app.listen(3000,()=>{
    console.log("Hello Darinda team")
})