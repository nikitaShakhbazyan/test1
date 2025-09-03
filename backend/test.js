const express = require('express')

const app = express()
const port = 5001;

app.get('/',(req,res)=>{
    res.send(`
        <html>
          <head>
            <title>Main Page</title>
          </head>
          <body>
            <h1>Hello from Express!</h1>
            <p>This is a simple HTML page.</p>
          </body>
        </html>
      `);
    console.log('this is the main page')
})
app.get('/ho',(req,res)=>{
    res.send('<h1>Ho Page</h1><p>You are on the /ho route</p>');
})
app.listen(port,()=> {
    console.log("Server is listened on port :",port)
})