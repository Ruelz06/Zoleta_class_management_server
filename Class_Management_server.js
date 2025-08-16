const express = require('express');
const app = express();
const PORT = 3000;

app.get(`/`,(req,res)=>{
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Server Status</title>
        <style>
            body {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                margin: 0;
                font-family: Arial, sans-serif;
                background-color: #f0f0f0;
            }
            h1 {
                color: #011108;
                text-shadow: 1px 1px 2px rgba(235, 9, 66, 0.918);
            }
        </style>
    </head>
    <body>
        <h1>Server is up and running</h1>
    </body>
    </html>
    

    `);
});

app.listen(PORT, ()=>{
    console.log('server is running on http://localhost:${PORT}');
})