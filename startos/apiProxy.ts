import {
  apiPort,
  apiProxyPort,
  chainServicePath,
  chainServicePort,
  pagePort,
  pageRoot,
  sidecarApiPort,
  sidecarWsPort,
} from './utils'

// The API interface: one port for the backend's REST API, the sidecar's API
// and its WebSocket, routed as swapsha-backend/docker/nginx.conf routes them
// (the setup the backend's own Docker deployment uses). A second server, on
// its own port, serves the swap page with the same routes (3b step B1).
// main.ts writes it to the main volume; the nginx daemon reads it from
// /etc/nginx/conf.d.
const backend = `http://127.0.0.1:${apiPort}`
const sidecar = `http://127.0.0.1:${sidecarApiPort}`

// The API's routes, shared by the API interface and the swap page
const apiRoutes = `    location /v2/ws {
        proxy_pass http://127.0.0.1:${sidecarWsPort}/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
    }

    location /streamswapstatus {
        proxy_pass ${sidecar};
        proxy_http_version 1.1;
        proxy_set_header Connection '';
        proxy_buffering off;
        proxy_cache off;
        proxy_read_timeout 24h;
        proxy_set_header X-Forwarded-For $remote_addr;
        keepalive_timeout 3600;

        chunked_transfer_encoding off;
    }

    location ~ ^/v2/swap/[^/]+/stats/[^/]+/[^/]+$ {
        proxy_pass ${sidecar};
    }

    location ~ ^/v2/swap/rescue {
        proxy_pass ${sidecar};
    }

    location ~ ^/v2/swap/restore {
        proxy_pass ${sidecar};
    }

    location /v2/lightning/ {
        proxy_pass ${sidecar};
    }

    location ~ ^/v2/quote {
        proxy_pass ${sidecar};
    }

    location ~ ^/v2/asset {
        proxy_pass ${sidecar};
    }
`

// 3b step B1: the swap page, swapsha-web-app's static build from the
// package's assets, with the API's routes on the same address. The page is
// built for mainnet (make web), so in test mode, where the API is on
// testnet4, it is not served.
const pageServer = (test: boolean) =>
  test
    ? `server {
    listen ${pagePort};
    server_tokens off;
    access_log off;
    default_type text/plain;

    location / {
        return 503 "SwapSha is in test mode. The swap page is built for mainnet and is off until Leave Test Mode.\\n";
    }
}
`
    : `server {
    listen ${pagePort};
    server_tokens off;
    # No access log, as on the API
    access_log off;

${apiRoutes}
    location /v2/ {
        proxy_pass ${backend};
    }

    # B4: the client service, this install's own nodes for the page.
    # The trailing slash drops the prefix. Only here, not on the API interface.
    # No limit_req (third review, K3): through Tor every caller has the same
    # address, so one script would use up everyone's share and hold back their
    # claims. The service itself keeps the nodes free (ChainService.ts).
    location ${chainServicePath} {
        proxy_pass http://127.0.0.1:${chainServicePort}/;
    }

    location / {
        root ${pageRoot};
        try_files $uri /index.html;
    }

    # A new build must reach the browser at once; the files it names carry
    # a hash in their names, so they can be kept
    location = /index.html {
        root ${pageRoot};
        add_header Cache-Control "no-cache" always;
    }

    # B5 stage 2: the offline rescue page, one file that builds a
    # refund or a claim from a rescue key and a swap's rescue file. It is
    # for the user's own disk: always sent as a download, so a rescue key is
    # never typed into a page that came over the network, and always this
    # build's own.
    location = /rescue.html {
        root ${pageRoot};
        add_header Cache-Control "no-cache" always;
        add_header Content-Disposition 'attachment; filename="swapsha-offline-rescue.html"' always;
        add_header X-Content-Type-Options "nosniff" always;
    }
}
`

export const apiProxyConf = (
  test: boolean,
) => `# Written by SwapSha's main.ts on every start; edits are lost.
server {
    listen ${apiProxyPort};
    server_tokens off;
    # No access log: it would keep each user's address beside the swap IDs
    # they look up. Errors still go to the log.
    access_log off;

    add_header 'Access-Control-Allow-Origin' '*' always;
    add_header 'Access-Control-Allow-Headers' '*' always;
    add_header 'Access-Control-Allow-Methods' 'GET, PATCH, POST, DELETE, OPTIONS' always;

    if ($request_method = OPTIONS) {
        return 200;
    }

${apiRoutes}
    location / {
        proxy_pass ${backend};
    }
}

${pageServer(test)}`
