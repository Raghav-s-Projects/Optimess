const express = require("express")
const twilio = require("twilio")

const app = express()

const accountSid = "YOUR_TWILIO_SID"
const authToken = "YOUR_TWILIO_TOKEN"

const client = new twilio(accountSid, authToken)

app.get("/call", async (req, res) => {

    try {

        await client.calls.create({
            url: "http://demo.twilio.com/docs/voice.xml",
            to: "+91XXXXXXXXXX",
            from: "+1XXXXXXXXXX"
        })

        res.send("Call triggered")

    } catch (err) {

        console.log(err)
        res.send("Error making call")

    }

})

app.listen(3001, () => {
    console.log("Server running on port 3001")
})