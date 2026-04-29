var express = require('express')
var mongoose = require('mongoose')
var cors = require('cors')
var dotenv = require('dotenv')

dotenv.config()

var app = express()
app.use(cors())
  app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(function() { console.log('db connected') })
.catch(function(e) { console.log(e) })

var fbSch = new mongoose.Schema({
  sName: { type: String, required: true },
    sub: { type: String, required: true },
  fbTxt: { type: String, required: true },
    cAt: { type: Date, default: Date.now }
})

var Fb = mongoose.model('Fb', fbSch)

app.post('/api/feedback', async function(req, res) {
  try {
      var sName = req.body.sName;
    var sub = req.body.sub;
      var fbTxt = req.body.fbTxt;
      
    if (!sName || !sub || !fbTxt) {
        return res.status(400).json({ error: 'missing fields' })
    }
      var f = new Fb({ sName: sName, sub: sub, fbTxt: fbTxt })
    await f.save()
      res.status(201).json(f)
  } catch (err) {
      res.status(500).json({ error: 'error' })
  }
})

app.get('/api/feedback', async function(req, res) {
  try {
      var data = await Fb.find().sort({ cAt: -1 })
    res.json(data)
  } catch (err) {
      res.status(500).json({ error: 'error' })
  }
})

var p = process.env.PORT || 5000
app.listen(p, function() {
  console.log('server running')
})