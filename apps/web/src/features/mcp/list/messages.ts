// UI strings for this feature (English). Keys must be unique across the app;
// prefix them with "mcpList". Merged into the catalog by src/i18n/en.ts.
export const messages = {
  mcpListAddServer: "Add server",
  mcpListImportButton: "Import",
  mcpListImportSelected: "Import ({count})",
  mcpListImportHint:
    "External servers are defined directly in a tool's config. Select them to import into Harness Panel.",
  mcpListSelectAllExternal: "Select all external servers for import",
  mcpListSelectServerForImport: "Select {server} for import",
  mcpListColumnSelect: "Select",
  mcpListColumnServer: "Server",
  mcpListColumnActions: "Actions",
  mcpListTransportStdio: "stdio",
  mcpListTransportHttp: "http",
  mcpListToggleServer: "Enable {server} in {harness}",
  mcpListStateEnabled: "Enabled",
  mcpListStateDisabled: "Disabled",
  mcpListStateAbsent: "Not added",
  mcpListUnsupportedTransport: "Unsupported",
  mcpListHarnessNotInstalled: "Not installed",
  mcpListDisableRemovesAria: "How disabling works in {harness}",
  mcpListDisableRemovesTooltip:
    "Disabling a server in {harness} removes its entry from that tool's configuration. Harness Panel keeps the definition so you can re-enable it later.",
  mcpListEdit: "Edit",
  mcpListEditServer: "Edit {server}",
  mcpListRemove: "Remove",
  mcpListRemoveServer: "Remove {server}",
  mcpListErrorTitle: "Could not load MCP servers",
  mcpListErrorDescription:
    "Harness Panel could not read your configured MCP servers. Try again.",
  mcpListPlanErrorTitle: "Could not prepare change plan",
  mcpListPlanErrorFallback:
    "The requested change could not be planned. Try again.",
  mcpListDismissError: "Dismiss error",
  mcpListRemoveDialogTitle: "Remove {server}",
  mcpListRemoveDialogDescription:
    "Choose where to remove this MCP server. You will review the exact file changes before anything is modified.",
  mcpListRemoveScopeLegend: "Removal scope",
  mcpListRemoveAllLabel: "Remove from all tools and Harness Panel",
  mcpListRemoveAllExternalLabel: "Remove from all tools",
  mcpListRemoveAllDescription:
    "Deletes the server configuration from every tool and removes it from the Harness Panel registry.",
  mcpListRemoveAllExternalDescription:
    "Deletes the server entry from every tool where it is currently configured.",
  mcpListRemoveSelectedLabel: "Remove from selected tools only",
  mcpListRemoveSelectedDescription:
    "Removes the entry from the chosen tools while keeping the definition in Harness Panel.",
  mcpListRemoveSelectToolsPrompt: "Choose tools to remove this server from:",
  mcpListRemoveCancel: "Cancel",
  mcpListRemoveConfirm: "Review removal",
  mcpListRemovePlanning: "Preparing plan…",
  mcpListTableCaption: "MCP servers and per-tool enablement status",
  mcpListConflictsLabel: "Configuration conflicts",
} as const;
