import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerTaxVehicle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualRevenue: {
      displayName: 'AnnualRevenue';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nitId: {
      displayName: 'NitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taxCategory: {
      displayName: 'TaxCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Initiates ONAT tax registration for a foreign-investment vehicle, assigning a NIT and establishing the tax category under Cuban tax law.
   */
  export interface Params {
    readonly annualRevenue: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nitId: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly taxCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates ONAT tax registration for a foreign-investment vehicle, assigning a NIT and establishing the tax category under Cuban tax law.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerTaxVehicle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerTaxVehicle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates ONAT tax registration for a foreign-investment vehicle, assigning a NIT and establishing the tax category under Cuban tax law.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} annualRevenue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} nitId
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} taxCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerTaxVehicle extends ActionDefinition<registerTaxVehicle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerTaxVehicle';
    description: 'Initiates ONAT tax registration for a foreign-investment vehicle, assigning a NIT and establishing the tax category under Cuban tax law.';
    displayName: 'Register Tax Vehicle';
    modifiedEntities: {
      ZeimuTouroku: {
        created: true;
        modified: false;
      };
    };
    parameters: registerTaxVehicle.ParamsDefinition;
    rid: 'ri.action.register-tax-vehicle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-tax-vehicle';

    signatures: registerTaxVehicle.Signatures;
  };
  apiName: 'registerTaxVehicle';
  type: 'action';
  unsanitizedApiName: 'register-tax-vehicle';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerTaxVehicle: registerTaxVehicle = {
  apiName: 'registerTaxVehicle',
  type: 'action',
  unsanitizedApiName: 'register-tax-vehicle',
  osdkMetadata: $osdkMetadata,
};
