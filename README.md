Mudslinger is a web based MUD client written in Typescript. 
It consists of a Node.js / Express web server and a HTML/CSS/Javascript frontend.

The Node.js server makes telnet connections to the target host/port and acts as a telnet proxy for the frontend application.

It can be configured to connect only to a specific host/port or allow connections to any host/port.

Live version at: [http://mudslinger.rooflez.com](http://mudslinger.rooflez.com)

Host and port can also be passed as URL parameters, e.g. [http://mudslinger.rooflez.com/?host=aarchonmud.com&port=7000](http://mudslinger.rooflez.com/?host=aarchonmud.com&port=7000)

# Features #
* ANSI color
* XTERM 256 colors
* UTF-8
* MXP support (``<image>``, ``<send>``, ``<a>``, ``<i>``, ``<b>``, ``<u>``, and ``<s>`` tags)
* Triggers (basic and regex)
* Aliases (basic and regex)
* [Scripting support (Javascript)](scripting.md)


# Getting started #
1. Run ``npm install`` in the root directory.
2. ``npm run build`` to build the server and client.
3. Edit `configClient.js` and `configServer.js` as needed.
4. ``npm start`` to start the server.

# Docker #

Build the image (from the repository root):

```bash
docker build -t mudslinger:dev .
```

Run the container (exposes the web UI on port 2010):

```bash
docker run --rm -p 2010:2010 --name mudslinger mudslinger:dev
```

Open the client in your browser:

- http://localhost:2010/
- Or pass a target via query params: `http://localhost:2010/?host=aarchonmud.com&port=7000`

Configuration inside the container:

- On first run, `configClient.js` and `configServer.js` are created from their `.default.js` templates.
- To customize, you can bind-mount files into the container, e.g.:

```bash
docker run --rm -p 2010:2010 \
  -v $(pwd)/configClient.js:/app/configClient.js:ro \
  -v $(pwd)/configServer.js:/app/configServer.js:ro \
  --name mudslinger mudslinger:dev
```

Notes:
- The server can proxy to any host/port by default; set fixed `targetHost`/`targetPort` in `configServer.js` to lock it down.
- Assets are baked during image build; re-build the image after changing dependencies.

# License
See ``LICENSE`` file.
