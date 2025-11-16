const express = require('express');
const mongoose = require('mongoose');
const ShortUrl = require('./models/shortUrl');
const app = express();

mongoose.connect('mongodb://localhost/urlShortner',{
    
})

app.set('view engine', 'ejs');
app.use(express.urlencoded({extended : false}))

app.post('/shortUrls', async(req,res) =>{
    await ShortUrl.create({full : req.body.fullUrl})

    res.redirect('/')
})

app.get('/',  async(req, res) =>{
    const shortUrls = await ShortUrl.find()
    res.render('index', {shortUrls : shortUrls})
})

app.get('/:shorturl', async(req, res) =>{
    const  sU = await ShortUrl.findOne({short : req.params.shorturl})
    sU.clicks++;
    sU.save();

    res.redirect(sU.full)
})

app.listen(process.env.PORT || 5000);