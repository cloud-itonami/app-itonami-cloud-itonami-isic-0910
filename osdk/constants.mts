export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0910" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-091-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.petroleumservicescoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0910" as const;
export const ONTOLOGY_DISPLAY_NAME = "Petroleum Services Contractor Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for contractor-side service order intake, crew dispatch scheduling, site logistics coordination, and safety incident logging under a governor-gated actor for ISIC-08 0910 support activities." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/petroleum-services-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceOrder": "entityId",
  "CrewDispatch": "entityId",
  "SiteLogistics": "entityId",
  "SafetyIncident": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-service-order": {
    "objectType": "ServiceOrder",
    "primaryKey": "entityId"
  },
  "dispatch-crew": {
    "objectType": "CrewDispatch",
    "primaryKey": "entityId"
  },
  "log-site-transport": {
    "objectType": "SiteLogistics",
    "primaryKey": "entityId"
  },
  "escalate-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
