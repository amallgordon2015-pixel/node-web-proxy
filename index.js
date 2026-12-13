const express = require('express');
const Unblocker = require('unblocker');

const app = express();
const unblocker = new Unblocker({ prefix: '/proxy/' });

app.use(unblocker);

app.get('/', (req, res) => {
  res.send(`
    <html>
      <body style="font-family: sans-serif; text-align: center; margin-top: 50px;">
        <h2>Web Proxy</h2>
        <form onsubmit="window.location.href='/proxy/' + document.getElementById('url').value; return false;">
          <input id="url" type="text" placeholder="https://example.com" style="width: 300px; padding: 8px;" required />
          <button type="submit" style="padding: 8px 16px;">Go</button>
        </form>
      </body>
    </html>
  `);
});

const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log(`Proxy running on port ${port}`);
}).on('upgrade', unblocker.onUpgrade);
