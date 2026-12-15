export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9212" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-921-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.livestockfarmschedulinglogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9212" as const;
export const ONTOLOGY_DISPLAY_NAME = "Livestock Farm Scheduling & Logistics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 9212 (Livestock Farm Labourers) covering crew scheduling, supply coordination, and governor-gated decision records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/livestock-farm-scheduling-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrewMember": "entityId",
  "FarmTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "AdvisorRecommendation": "entityId",
  "PhysicalAiMeasurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "FarmTask",
    "primaryKey": "entityId"
  },
  "submit-governor-review": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "approve-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-physical-ai-measurement": {
    "objectType": "PhysicalAiMeasurement",
    "primaryKey": "entityId"
  },
  "escalate-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
