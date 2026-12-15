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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0910 under ADR-2608130100 and ADR-0093.",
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

export const objServiceOrder = defineObject({
  apiName: "ServiceOrder",
  displayName: "Service Order",
  pluralDisplayName: "Service Orders",
  description: "A contractor-side service order record that tracks intake, verification status, and scope boundaries for petroleum extraction support activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    requestedServiceType: str(),
    verificationStatus: str(),
    scopeBoundaryCheck: bool(),
    intakeTimestamp: ts(),
    estimatedDurationHours: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewDispatch = defineObject({
  apiName: "CrewDispatch",
  displayName: "Crew Dispatch",
  pluralDisplayName: "Crew Dispatchs",
  description: "A dispatch record linking a service order to a specific crew, scheduling window, and mobilization plan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    dispatchStatus: str(),
    governorApprovalRequired: bool(),
    crewSize: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteLogistics = defineObject({
  apiName: "SiteLogistics",
  displayName: "Site Logistics",
  pluralDisplayName: "Site Logisticses",
  description: "A logistics coordination record tracking transport, crew movement, and supply chain items for a specific site visit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteIdentifier: str(),
    transportMode: str(),
    supplyManifestCount: int(),
    hazmatFlag: bool(),
    logisticsTimestamp: ts(),
    estimatedTransitHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncident = defineObject({
  apiName: "SafetyIncident",
  displayName: "Safety Incident",
  pluralDisplayName: "Safety Incidents",
  description: "A safety incident log entry that is always escalated to human review; records what occurred, severity, and escalation path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentCode: str(),
    severityLevel: str(),
    escalatedToHuman: bool(),
    incidentTimestamp: ts(),
    affectedPersonnelCount: int(),
    incidentDescription: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance policy record defining hard-blocked operator-exclusive decisions and governor-gated approval thresholds for the contractor actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyCategory: str(),
    hardBlockedActions: str(),
    governorApprovalThreshold: dbl(),
    policyActive: bool(),
    lastModified: ts(),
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
  description: "An immutable audit trail entry recording actor decisions, governor approvals, and scope boundary checks for independent operational records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    governorDecision: str(),
    auditTimestamp: ts(),
    immutable: bool(),
    relatedEntityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceOrderHasDispatch = defineLink({
  apiName: "serviceOrderHasDispatch",
  one: {
    object: objServiceOrder,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewDispatch,
    metadata: {
      apiName: "serviceOrder",
      displayName: "serviceOrder",
      pluralDisplayName: "serviceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewDispatchAtSite = defineLink({
  apiName: "crewDispatchAtSite",
  one: {
    object: objCrewDispatch,
    metadata: {
      apiName: "siteLogisticsRecords",
      displayName: "siteLogisticsRecords",
      pluralDisplayName: "siteLogisticsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteLogistics,
    metadata: {
      apiName: "crewDispatch",
      displayName: "crewDispatch",
      pluralDisplayName: "crewDispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteLogisticsHasIncident = defineLink({
  apiName: "siteLogisticsHasIncident",
  one: {
    object: objSiteLogistics,
    metadata: {
      apiName: "safetyIncidents",
      displayName: "safetyIncidents",
      pluralDisplayName: "safetyIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyIncident,
    metadata: {
      apiName: "siteLogistics",
      displayName: "siteLogistics",
      pluralDisplayName: "siteLogistics",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGovernsDispatch = defineLink({
  apiName: "governorPolicyGovernsDispatch",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedDispatches",
      displayName: "governedDispatches",
      pluralDisplayName: "governedDispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewDispatch,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryReferencesOrder = defineLink({
  apiName: "auditEntryReferencesOrder",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceOrder,
    metadata: {
      apiName: "referencedOrder",
      displayName: "referencedOrder",
      pluralDisplayName: "referencedOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeServiceOrder = defineCreateObjectAction({
  objectType: objServiceOrder,
  apiName: "intake-service-order",
  displayName: "Intake Service Order",
  description: "Creates a new service order record, validates scope boundary, and sets verification status to pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    requestedServiceType: reqStr(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchCrew = defineCreateObjectAction({
  objectType: objCrewDispatch,
  apiName: "dispatch-crew",
  displayName: "Dispatch Crew",
  description: "Creates a crew dispatch record linked to a service order, applying governor approval gates before confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSiteTransport = defineCreateObjectAction({
  objectType: objSiteLogistics,
  apiName: "log-site-transport",
  displayName: "Log Site Transport",
  description: "Records a logistics coordination event including transport mode, supply manifests, and hazmat flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteIdentifier: reqStr(),
    transportMode: reqStr(),
    supplyManifestCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "escalate-safety-incident",
  displayName: "Escalate Safety Incident",
  description: "Logs a safety incident and forces escalation to human review regardless of severity level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentCode: reqStr(),
    severityLevel: reqStr(),
    escalatedToHuman: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit ledger entry capturing actor identity, governor decision, and related entity reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Modifies an active governor policy record, updating hard-blocked actions list and approval thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyCategory: reqStr(),
    hardBlockedActions: reqStr(),
    governorApprovalThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
