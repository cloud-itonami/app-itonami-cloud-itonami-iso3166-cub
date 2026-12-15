import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateComplianceAnalysis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    analysisId: {
      displayName: 'AnalysisId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    analysisType: {
      displayName: 'AnalysisType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanReview: {
      displayName: 'RequiresHumanReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers the market-entry governor or LLM pipeline to produce a risk assessment or statutory review for a given authorization case, with optional human-review flagging.
   */
  export interface Params {
    readonly analysisId: ActionParam.PrimitiveType<'string'>;

    readonly analysisType: ActionParam.PrimitiveType<'string'>;

    readonly caseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the market-entry governor or LLM pipeline to produce a risk assessment or statutory review for a given authorization case, with optional human-review flagging.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateComplianceAnalysis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateComplianceAnalysis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the market-entry governor or LLM pipeline to produce a risk assessment or statutory review for a given authorization case, with optional human-review flagging.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} analysisId
 * @param {ActionParam.PrimitiveType<"string">} analysisType
 * @param {ActionParam.PrimitiveType<"string">} [caseId]
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanReview]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateComplianceAnalysis extends ActionDefinition<generateComplianceAnalysis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateComplianceAnalysis';
    description: 'Triggers the market-entry governor or LLM pipeline to produce a risk assessment or statutory review for a given authorization case, with optional human-review flagging.';
    displayName: 'Generate Compliance Analysis';
    modifiedEntities: {
      BunsekiKiroku: {
        created: true;
        modified: false;
      };
    };
    parameters: generateComplianceAnalysis.ParamsDefinition;
    rid: 'ri.action.generate-compliance-analysis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-compliance-analysis';

    signatures: generateComplianceAnalysis.Signatures;
  };
  apiName: 'generateComplianceAnalysis';
  type: 'action';
  unsanitizedApiName: 'generate-compliance-analysis';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateComplianceAnalysis: generateComplianceAnalysis = {
  apiName: 'generateComplianceAnalysis',
  type: 'action',
  unsanitizedApiName: 'generate-compliance-analysis',
  osdkMetadata: $osdkMetadata,
};
