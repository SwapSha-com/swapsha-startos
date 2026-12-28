import { setupManifest } from '@start9labs/start-sdk'
import { operatorBuild } from '../buildKind'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'swapsha',
  // D73: the operator's own build says so wherever StartOS shows the name
  title: operatorBuild ? 'SwapSha (operator build)' : 'SwapSha',
  license: 'AGPL-3.0',
  packageRepo: 'https://github.com/SwapSha-com/swapsha-startos',
  upstreamRepo: 'https://github.com/SwapSha-com/swapsha-backend',
  marketingUrl: 'https://swapsha.com',
  donationUrl: null,
  description: { short, long },
  // main: the backend's data directory. db: PostgreSQL. startos: store.json,
  // which no subcontainer mounts.
  volumes: ['main', 'db', 'startos'],
  images: {
    // Built from ./Dockerfile out of the swapsha-backend submodule
    swapsha: {
      source: {
        dockerBuild: {
          buildArgs: { SWAPSHA_COMMIT: { env: 'SWAPSHA_COMMIT' } },
        },
      },
      arch: ['x86_64'],
    },
    // Pinned by digest, like the images in the Dockerfile (third review, K4)
    postgres: {
      source: {
        dockerTag:
          'postgres:17-bookworm@sha256:b05ed042e6779f57c6a9b67eb475035c254a7ac8b6dfb1280491aa5bd83da3b8',
      },
      arch: ['x86_64'],
    },
    // The API interface's reverse proxy (A3b), nginx stable
    nginx: {
      source: {
        dockerTag:
          'nginx:1.30.6-trixie@sha256:42c68eab6f7e22611786a9fe1d1c019e275c50185bd54b8f75dc2b9184322703',
      },
      arch: ['x86_64'],
    },
  },
})
