import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9321 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPackingStation = defineObject({
  apiName: "PackingStation",
  displayName: "Packing Station",
  pluralDisplayName: "Packing Stations",
  description: "A physical packing-station robot that performs item scanning, box packing, and shipping-label printing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    robotModel: str(),
    isOperational: bool(),
    lastCalibration: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFulfillmentOrder = defineObject({
  apiName: "FulfillmentOrder",
  displayName: "Fulfillment Order",
  pluralDisplayName: "Fulfillment Orders",
  description: "A customer order to be picked, packed, and shipped by the packing-station robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    orderValue: dbl(),
    itemCount: int(),
    placedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPackingActor = defineObject({
  apiName: "PackingActor",
  displayName: "Packing Actor",
  pluralDisplayName: "Packing Actors",
  description: "The software actor that proposes packing actions for a fulfillment order and submits them to the governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    proposedActionCount: int(),
    lastActiveAt: ts(),
    isGated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPackingFulfillmentGovernor = defineObject({
  apiName: "PackingFulfillmentGovernor",
  displayName: "Packing Fulfillment Governor",
  pluralDisplayName: "Packing Fulfillment Governors",
  description: "An independent governance layer that gates actor-proposed actions; high-value or safety-critical actions require human sign-off.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorId: str(),
    valueCeiling: dbl(),
    totalGatedActions: int(),
    lastPolicyUpdate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a governance decision or fulfillment event in the audit ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShippingLabel = defineObject({
  apiName: "ShippingLabel",
  displayName: "Shipping Label",
  pluralDisplayName: "Shipping Labels",
  description: "A shipping label printed by the packing-station robot for a fulfilled order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    carrierCode: str(),
    printedAt: ts(),
    weightGrams: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStationProcessesOrder = defineLink({
  apiName: "stationProcessesOrder",
  one: {
    object: objPackingStation,
    metadata: {
      apiName: "processedOrders",
      displayName: "processedOrders",
      pluralDisplayName: "processedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFulfillmentOrder,
    metadata: {
      apiName: "processingStation",
      displayName: "processingStation",
      pluralDisplayName: "processingStation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProposesToGovernor = defineLink({
  apiName: "actorProposesToGovernor",
  one: {
    object: objPackingActor,
    metadata: {
      apiName: "governedActions",
      displayName: "governedActions",
      pluralDisplayName: "governedActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPackingFulfillmentGovernor,
    metadata: {
      apiName: "governingActor",
      displayName: "governingActor",
      pluralDisplayName: "governingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorRecordsAudit = defineLink({
  apiName: "governorRecordsAudit",
  one: {
    object: objPackingFulfillmentGovernor,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderReceivesLabel = defineLink({
  apiName: "orderReceivesLabel",
  one: {
    object: objFulfillmentOrder,
    metadata: {
      apiName: "shippingLabels",
      displayName: "shippingLabels",
      pluralDisplayName: "shippingLabels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShippingLabel,
    metadata: {
      apiName: "labeledOrder",
      displayName: "labeledOrder",
      pluralDisplayName: "labeledOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorExecutesAtStation = defineLink({
  apiName: "actorExecutesAtStation",
  one: {
    object: objPackingActor,
    metadata: {
      apiName: "assignedStations",
      displayName: "assignedStations",
      pluralDisplayName: "assignedStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPackingStation,
    metadata: {
      apiName: "executingActor",
      displayName: "executingActor",
      pluralDisplayName: "executingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposePackingAction = defineCreateObjectAction({
  objectType: objPackingActor,
  apiName: "propose-packing-action",
  displayName: "Propose Packing Action",
  description: "Submit a proposed packing action from the actor to the governor for gating review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    proposedActionCount: reqInt(),
    lastActiveAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGatedAction = defineCreateObjectAction({
  objectType: objPackingFulfillmentGovernor,
  apiName: "approve-gated-action",
  displayName: "Approve Gated Action",
  description: "Human sign-off to approve a high-value or safety-critical action proposed by the actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorId: reqStr(),
    valueCeiling: reqDbl(),
    totalGatedActions: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectGatedAction = defineCreateObjectAction({
  objectType: objPackingFulfillmentGovernor,
  apiName: "reject-gated-action",
  displayName: "Reject Gated Action",
  description: "Human sign-off to reject a gated action, preventing the packing station from executing it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorId: reqStr(),
    valueCeiling: reqDbl(),
    totalGatedActions: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPrintShippingLabel = defineCreateObjectAction({
  objectType: objShippingLabel,
  apiName: "print-shipping-label",
  displayName: "Print Shipping Label",
  description: "Trigger the packing-station robot to print a shipping label for a fulfilled order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    carrierCode: reqStr(),
    printedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Mark an audit ledger entry as immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    recordedAt: reqTs(),
    isImmutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
