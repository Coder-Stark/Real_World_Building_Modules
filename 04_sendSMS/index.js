const express = require('express');
const dotenv = require('dotenv');
const twilio = require('twilio');


const app = express();
dotenv.config();

app.use(express.json());                       // server to accept and read JSON data from incoming requests (from client)
app.use(express.urlencoded({extended: true})); // for accept html data
app.set('view engine', 'ejs');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = new twilio(accountSid, authToken);

//routes
app.get('/', (req, res)=>{
    // res.send("Hello World");
    res.render('smspage');
})

app.post('/send-sms', async(req, res)=>{
    const {to, message} = req.body;
    try{
        const result = await client.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: to
        })

        res.status(200).json({
            sid: result.sid,
            message: "SMS send successfully"
        })
    }catch(err){
        res.status(500).json({
            message: "Failed to send SMS",
            error: err.message
        })
    }
})
const port = 3000;
app.listen(port , ()=>{
    console.log(`Server is running on PORT : ${port}`)
})