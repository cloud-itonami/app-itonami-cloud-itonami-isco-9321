export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9321" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-932-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.packingfulfillmentisco9321" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9321" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Packing & Fulfillment Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 9321 hand-packer practice where a packing-station robot executes fulfillment under a governor-gated actor, with human sign-off for high-value or safety-critical actions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/packing-fulfillment-isco-9321-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PackingStation": "entityId",
  "FulfillmentOrder": "entityId",
  "PackingActor": "entityId",
  "PackingFulfillmentGovernor": "entityId",
  "AuditLedgerEntry": "entityId",
  "ShippingLabel": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-packing-action": {
    "objectType": "PackingActor",
    "primaryKey": "entityId"
  },
  "approve-gated-action": {
    "objectType": "PackingFulfillmentGovernor",
    "primaryKey": "entityId"
  },
  "reject-gated-action": {
    "objectType": "PackingFulfillmentGovernor",
    "primaryKey": "entityId"
  },
  "print-shipping-label": {
    "objectType": "ShippingLabel",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
