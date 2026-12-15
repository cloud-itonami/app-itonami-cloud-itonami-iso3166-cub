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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-cub under ADR-2608130100 and ADR-0093.",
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

export const objIngaKikaku = defineObject({
  apiName: "IngaKikaku",
  displayName: "Foreign-Investment Vehicle",
  pluralDisplayName: "Foreign-Investment Vehicles",
  description: "A foreign-investment entity registered in Cuba under Ley No. 118 (Ley de la Inversión Extranjera, 2014), representing a joint venture, wholly-owned subsidiary, or other permitted f",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalForm: str(),
    countryOfOrigin: str(),
    registeredCapital: dbl(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJukyoKakunin = defineObject({
  apiName: "JukyoKakunin",
  displayName: "Authorization Case",
  pluralDisplayName: "Authorization Cases",
  description: "A case-by-case foreign-investment authorization proceeding under Article 21 of Ley No. 118, routed through Consejo de Estado, Consejo de Ministros, or a delegated jefe de organismo",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "caseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    status: str(),
    reviewingBody: str(),
    submissionDate: ts(),
    decisionDate: ts(),
    isApproved: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoukiGyomu = defineObject({
  apiName: "HoukiGyomu",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A legal obligation imposed on foreign-investment vehicles under Cuban statute, including Decreto-Ley 226/2001 (Registro Mercantil) and Ley No. 118 compliance requirements.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    statuteReference: str(),
    complianceDeadline: ts(),
    isFulfilled: bool(),
    penaltyDescription: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZeimuTouroku = defineObject({
  apiName: "ZeimuTouroku",
  displayName: "ONAT Tax Registration",
  pluralDisplayName: "ONAT Tax Registrations",
  description: "A tax registration record filed with ONAT (Oficina Nacional de Administración Tributaria) for a foreign-investment vehicle under Cuban tax law.",
  primaryKeyPropertyApiName: "nitId",
  titlePropertyApiName: "nitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nitId: str(),
    registrationDate: ts(),
    taxCategory: str(),
    annualRevenue: dbl(),
    isActive: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBunsekiKiroku = defineObject({
  apiName: "BunsekiKiroku",
  displayName: "Compliance Analysis Record",
  pluralDisplayName: "Compliance Analysis Records",
  description: "An analytical record produced by the market-entry governor or LLM pipeline, documenting findings, risk assessments, and recommended actions for a given authorization case or invest",
  primaryKeyPropertyApiName: "analysisId",
  titlePropertyApiName: "analysisId",
  implementsInterfaces: interfaceMapping,
  properties: {
    analysisId: str(),
    analysisType: str(),
    confidenceScore: dbl(),
    generatedAt: ts(),
    requiresHumanReview: bool(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoumuKiroku = defineObject({
  apiName: "SoumuKiroku",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording state transitions, decisions, and actions taken within the market-entry compliance pipeline for accountability and transparency.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasAuthorizationCase = defineLink({
  apiName: "hasAuthorizationCase",
  one: {
    object: objIngaKikaku,
    metadata: {
      apiName: "authorizationCases",
      displayName: "authorizationCases",
      pluralDisplayName: "authorizationCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJukyoKakunin,
    metadata: {
      apiName: "investmentVehicle",
      displayName: "investmentVehicle",
      pluralDisplayName: "investmentVehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCarriesObligation = defineLink({
  apiName: "carriesObligation",
  one: {
    object: objIngaKikaku,
    metadata: {
      apiName: "statutoryObligations",
      displayName: "statutoryObligations",
      pluralDisplayName: "statutoryObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoukiGyomu,
    metadata: {
      apiName: "investmentVehicle",
      displayName: "investmentVehicle",
      pluralDisplayName: "investmentVehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasTaxRegistration = defineLink({
  apiName: "hasTaxRegistration",
  one: {
    object: objIngaKikaku,
    metadata: {
      apiName: "taxRegistrations",
      displayName: "taxRegistrations",
      pluralDisplayName: "taxRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZeimuTouroku,
    metadata: {
      apiName: "investmentVehicle",
      displayName: "investmentVehicle",
      pluralDisplayName: "investmentVehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnalyzedByRecord = defineLink({
  apiName: "analyzedByRecord",
  one: {
    object: objJukyoKakunin,
    metadata: {
      apiName: "analysisRecords",
      displayName: "analysisRecords",
      pluralDisplayName: "analysisRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBunsekiKiroku,
    metadata: {
      apiName: "authorizationCase",
      displayName: "authorizationCase",
      pluralDisplayName: "authorizationCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkLoggedInLedger = defineLink({
  apiName: "loggedInLedger",
  one: {
    object: objJukyoKakunin,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoumuKiroku,
    metadata: {
      apiName: "authorizationCase",
      displayName: "authorizationCase",
      pluralDisplayName: "authorizationCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const actionSubmitAuthorizationCase = defineCreateObjectAction({
  objectType: objJukyoKakunin,
  apiName: "submit-authorization-case",
  displayName: "Submit Authorization Case",
  description: "Creates a new foreign-investment authorization case under Article 21 of Ley No. 118 and routes it to the appropriate reviewing body (Consejo de Estado, Consejo de Ministros, or del",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    status: reqStr(),
    reviewingBody: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveAuthorizationCase = defineCreateObjectAction({
  objectType: objJukyoKakunin,
  apiName: "approve-authorization-case",
  displayName: "Approve Authorization Case",
  description: "Marks an authorization case as approved, triggering downstream obligations and enabling Registro Mercantil registration for the associated investment vehicle.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    status: reqStr(),
    reviewingBody: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterTaxVehicle = defineCreateObjectAction({
  objectType: objZeimuTouroku,
  apiName: "register-tax-vehicle",
  displayName: "Register Tax Vehicle",
  description: "Initiates ONAT tax registration for a foreign-investment vehicle, assigning a NIT and establishing the tax category under Cuban tax law.",
  status: "active",
  parameterConfiguration: {
    nitId: reqStr(),
    registrationDate: reqTs(),
    taxCategory: reqStr(),
    annualRevenue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComplianceGap = defineCreateObjectAction({
  objectType: objHoukiGyomu,
  apiName: "flag-compliance-gap",
  displayName: "Flag Compliance Gap",
  description: "Marks a statutory obligation as unfulfilled and generates a compliance alert, recording the gap in the audit ledger for transparency and follow-up.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    statuteReference: reqStr(),
    complianceDeadline: reqTs(),
    isFulfilled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateComplianceAnalysis = defineCreateObjectAction({
  objectType: objBunsekiKiroku,
  apiName: "generate-compliance-analysis",
  displayName: "Generate Compliance Analysis",
  description: "Triggers the market-entry governor or LLM pipeline to produce a risk assessment or statutory review for a given authorization case, with optional human-review flagging.",
  status: "active",
  parameterConfiguration: {
    analysisId: reqStr(),
    analysisType: reqStr(),
    confidenceScore: reqDbl(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
