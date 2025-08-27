const express = require('express');
const app = express();
const nodemailer = require('nodemailer');
const path  = require('path');

//middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.set('view engine', 'ejs');

//main code for send email
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,   //STARTTLS if ssl certificate for site
    auth: {
        user: 'shivamkumar251029@gmail.com',
        pass: 'sxjbjthvpstmbtgh'
    }
})

//routes
app.get('/', (req, res)=>{
    res.render('mailpage');
})
app.post('/send-email', async(req, res)=>{
    const {to, subject, text} = req.body;

    /*//for sending dynamic pdf or html template
    const template = fs.readFile('./views/email-template.ejs');
    const html = ejs.render(template, {name: "Shivam"});
    */

    try{
        const info = await transporter.sendMail({
            from: '"Shivam Kumar" <shivamkumar251029@gmail.com>',
            to: to,
            subject: subject,
            text: text,
            // html: html                //we can send html also
            attachments: [                         //for sending files
                {
                    filename: 'sample-pdf.pdf',
                    path: path.join(__dirname, 'files', 'sample-pdf.pdf')
                },
                // {}                                 //same multiple files
            ]
        })
        res.json({message: "Email Send Successfully", info});
    }catch(err){
        res.status(500).json({message: "Failed to send Email", err});
    }
})

const port = 3000;
app.listen(port, ()=>{
    console.log(`Server is running at PORT : ${port}`);
})