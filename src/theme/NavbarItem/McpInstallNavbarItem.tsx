import React, {type ReactNode} from 'react';
import {McpInstallButton} from 'docusaurus-plugin-mcp-server/theme';

type Props = {
  mobile?: boolean;
};

export default function McpInstallNavbarItem({mobile}: Props): ReactNode {
  // The dropdown is built for the desktop navbar; hide it in the mobile sidebar.
  if (mobile) {
    return null;
  }

  // navbar__item hides it on narrow screens along with the other right-hand items.
  return (
    <div className="navbar__item">
      <McpInstallButton label="Install MCP" />
    </div>
  );
}
