ARCHES := x86
# With Xcode on a drive whose name has a space ("Finch Apps"), make's own
# path has a space too, and every recipe that runs $(MAKE) breaks on it, the
# SDK's s9pk.mk included (Dec 16 and 17: "make: /Volumes/Finch: No such file
# or directory"). Then make is called by its name, found on the PATH.
ifneq ($(word 2,$(MAKE)),)
MAKE := make
endif

# The backend submodule's commit, read by the image build
# (startos/manifest/index.ts, buildArgs) and shown in the backend's version
export SWAPSHA_COMMIT := $(shell git -C swapsha-backend rev-parse --short=8 HEAD 2>/dev/null)
# 3b step B1: the swap page comes from assets/web, which `make web` fills
ifeq ($(wildcard assets/web/index.html),)
$(warning assets/web/index.html is missing: this build has no swap page. Run make web first.)
endif
# B5 stage 2 (D68): the offline rescue page comes with it
ifeq ($(wildcard assets/web/rescue.html),)
$(warning assets/web/rescue.html is missing: this build has no offline rescue page. Run make web first.)
endif
# D73 (Dec 13): two builds from one source. `make` builds the package
# everyone gets: the rate follows the market and nothing sets it by hand.
# `make operator` builds the operator's own package, which adds Set Operator
# Rate; it is sideloaded by the operator and never goes to a registry. The
# script writes startos/buildKind.ts and startos/actions/operatorBuild.ts on
# every build, from OPERATOR_BUILD, so no build depends on what was left over.
OPERATOR_BUILD ?= 0
OPERATOR_VARIANT := OPERATOR-DO-NOT-PUBLISH
BUILD_KIND := $(shell sh scripts/build-kind.sh $(OPERATOR_BUILD))
# overrides to s9pk.mk must precede the include statement
include node_modules/@start9labs/start-sdk/s9pk.mk

# The operator's own build: swapsha_OPERATOR-DO-NOT-PUBLISH_x86_64.s9pk,
# titled "SwapSha (operator build)". The files are set back afterwards, so
# the next plain `make` builds the package everyone gets from scratch.
.PHONY: operator
operator:
	@$(MAKE) --no-print-directory OPERATOR_BUILD=1 VARIANT=$(OPERATOR_VARIANT) x86
	@sh scripts/build-kind.sh 0
	@echo "This is the operator build. Sideload it on your own server only; never add it to a registry."

# The release steps start here (UPDATING.md): refuses a file whose title
# says it is the operator build. make check-public S9PK=<file>
S9PK ?= $(PACKAGE_ID)_x86_64.s9pk
.PHONY: check-public
check-public: | check-deps
	@title=$$(start-cli s9pk inspect $(S9PK) manifest | jq -r .title); \
	case "$$title" in \
		*"operator build"*) echo "$(S9PK) is the operator build ($$title): it must not be published."; exit 1 ;; \
		"") echo "Could not read the title of $(S9PK)."; exit 1 ;; \
		*) echo "$(S9PK) is a build for everyone: $$title" ;; \
	esac

# s9pk.mk's sign and publish take every .s9pk in this folder: not while the
# operator's build is among them
.PHONY: no-operator-s9pk
no-operator-s9pk:
	@if ls *$(OPERATOR_VARIANT)*.s9pk >/dev/null 2>&1; then \
		echo "An operator build is in this folder. Move it away before signing or publishing."; \
		exit 1; \
	fi
sign publish: no-operator-s9pk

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
	@# B5 stage 2 (D68): the offline rescue page is checked again as copied:
	@# one file, nothing in it that reaches the network, policy in place
	@if [ ! -f assets/web/rescue.html ]; then \
		echo "assets/web has no rescue.html: the web app did not build the offline rescue page"; \
		exit 1; \
	fi
	node $(WEB_APP)/build-rescue.mjs --check assets/web/rescue.html
	@echo "Swap page built from swapsha-web-app $$(git -C $(WEB_APP) rev-parse --short=8 HEAD)"
