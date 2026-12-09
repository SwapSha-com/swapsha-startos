ARCHES := x86
# The backend submodule's commit, read by the image build
# (startos/manifest/index.ts, buildArgs) and shown in the backend's version
export SWAPSHA_COMMIT := $(shell git -C swapsha-backend rev-parse --short=8 HEAD 2>/dev/null)
# 3b step B1: the swap page comes from assets/web, which `make web` fills
ifeq ($(wildcard assets/web/index.html),)
$(warning assets/web/index.html is missing: this build has no swap page. Run make web first.)
endif
# overrides to s9pk.mk must precede the include statement
include node_modules/@start9labs/start-sdk/s9pk.mk

# 3b step B1: build swapsha-web-app for mainnet with no API URL, so the page
# talks to the address it is served from (D51), and copy it into assets/web
# (not committed). Run `make web`, then `make`.
WEB_APP ?= ../../swapsha-web-app
.PHONY: web
web:
	cd $(WEB_APP) && VITE_SWAPSHA_API_URL= VITE_SWAPSHA_NETWORK=mainnet bun run build:regular
	rm -rf assets/web
	cp -R $(WEB_APP)/dist assets/web
	@if grep -rq '192\.168\.' assets/web; then \
		echo "assets/web names a LAN address: VITE_SWAPSHA_API_URL reached the build"; \
		exit 1; \
	fi
	@echo "Swap page built from swapsha-web-app $$(git -C $(WEB_APP) rev-parse --short=8 HEAD)"
