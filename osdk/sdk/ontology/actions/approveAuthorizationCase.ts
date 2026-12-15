import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveAuthorizationCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionDate: {
      displayName: 'DecisionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewingBody: {
      displayName: 'ReviewingBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Marks an authorization case as approved, triggering downstream obligations and enabling Registro Mercantil registration for the associated investment vehicle.
   */
  export interface Params {
    readonly caseId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewingBody: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an authorization case as approved, triggering downstream obligations and enabling Registro Mercantil registration for the associated investment vehicle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveAuthorizationCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveAuthorizationCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an authorization case as approved, triggering downstream obligations and enabling Registro Mercantil registration for the associated investment vehicle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} reviewingBody
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveAuthorizationCase extends ActionDefinition<approveAuthorizationCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveAuthorizationCase';
    description: 'Marks an authorization case as approved, triggering downstream obligations and enabling Registro Mercantil registration for the associated investment vehicle.';
    displayName: 'Approve Authorization Case';
    modifiedEntities: {
      JukyoKakunin: {
        created: true;
        modified: false;
      };
    };
    parameters: approveAuthorizationCase.ParamsDefinition;
    rid: 'ri.action.approve-authorization-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-authorization-case';

    signatures: approveAuthorizationCase.Signatures;
  };
  apiName: 'approveAuthorizationCase';
  type: 'action';
  unsanitizedApiName: 'approve-authorization-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveAuthorizationCase: approveAuthorizationCase = {
  apiName: 'approveAuthorizationCase',
  type: 'action',
  unsanitizedApiName: 'approve-authorization-case',
  osdkMetadata: $osdkMetadata,
};
