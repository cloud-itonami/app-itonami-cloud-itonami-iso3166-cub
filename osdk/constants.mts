export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-cub" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cubmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Cub" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cuba Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Cuba's foreign-investment authorization pipeline under MINCEX and Registro Mercantil, covering investment vehicles, authorization cases, statutory obligations, and tax registrati" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cub-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IngaKikaku": "entityId",
  "JukyoKakunin": "caseId",
  "HoukiGyomu": "obligationId",
  "ZeimuTouroku": "nitId",
  "BunsekiKiroku": "analysisId",
  "SoumuKiroku": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-authorization-case": {
    "objectType": "JukyoKakunin",
    "primaryKey": "caseId"
  },
  "approve-authorization-case": {
    "objectType": "JukyoKakunin",
    "primaryKey": "caseId"
  },
  "register-tax-vehicle": {
    "objectType": "ZeimuTouroku",
    "primaryKey": "nitId"
  },
  "flag-compliance-gap": {
    "objectType": "HoukiGyomu",
    "primaryKey": "obligationId"
  },
  "generate-compliance-analysis": {
    "objectType": "BunsekiKiroku",
    "primaryKey": "analysisId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
