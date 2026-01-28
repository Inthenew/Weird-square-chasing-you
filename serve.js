let express = require('express');
const app = express();
const server = require('http').createServer(app);
app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/fungame.html');
});

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});
