const express = require('express');
const dotenv = require('dotenv');
const Razorpay = require('razorpay');
const path = require('path');
const {validateWebhookSignature} = require('razorpay/dist/utils/razorpay-utils');

dotenv.config();
const app = express();

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.static('public'));

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})

//render ejs page with injected public key
app.get('/', (req, res)=>{
    res.render('index', {key: process.env.RAZORPAY_KEY_ID});
})

//create order (server->razorpay)
app.post('/create-order', async(req, res)=>{
    try{
        const options = {
            amount : req.body.amount * 100,         //convert to paisa
            currency: "INR",
            receipt: "receipt_"+ Date.now()
        }

        const order = await razorpay.orders.create(options);
        console.log("Order Created: ", order.id);
        res.json(order);
    }catch(err){
        console.log("Order Creation Failed", err.message);
        res.status(500).send({error: err.message});
    }
})

//verify payment
app.post('/verify-payment', (req, res)=>{
    try{
        const {razorpay_order_id, razorpay_payment_id, razorpay_signature} = req.body;
        const secret = process.env.RAZORPAY_KEY_SECRET;
        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const isValidSignature = validateWebhookSignature(body, razorpay_signature, secret);

        if(isValidSignature){
            res.status(200).json({status: 'ok'});
            console.log("Payment Verification Successful");
        }else{
            res.status(400).json({status: 'verification_failed'});
            console.log("Payment Verification Failed");
        }
    }catch(err){
        console.log("Verification Failed");
        res.status(500).send({error: err.message});
    }
})

app.get('/payment-success', (req, res)=>{
    res.sendFile(path.join(__dirname, 'views/success.html'));
})

const port = process.env.PORT || 3000;
app.listen(port, ()=>{
    console.log(`Server is Running at PORT : ${port}`);
})