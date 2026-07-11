import dotenv from 'dotenv'; 
import connectdb from './db/index.js';
dotenv.config({ path: "./.env" }); 
const PORT = process.env.PORT || 8000
import  app from './app.js'; 
import { connect } from 'mongoose';
// Fixed: Removed the extra colon inside the string template
connectdb() . then(() => {
    app.listen(PORT, () => { 
    console.log(`app is listening at http://localhost:${PORT}`); 
});

}).catch((err) => {
    console.log("mongodb connection err " ,err);
    process.exit(1);
})