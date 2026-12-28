import {createWebRequestHandler} from 'docusaurus-plugin-mcp-server/adapters';
import bundle from '../build/mcp/bundle.json' with {type: 'json'};

export default {
  fetch: createWebRequestHandler({artifacts: bundle}),
};
