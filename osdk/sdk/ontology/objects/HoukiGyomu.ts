import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IngaKikaku } from './IngaKikaku.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HoukiGyomu {
  export type PropertyKeys =
    | 'complianceDeadline'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFulfilled'
    | 'obligationId'
    | 'penaltyDescription'
    | 'statuteReference'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly investmentVehicle: $SingleLinkAccessor<IngaKikaku>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceDeadline'
     */
    readonly complianceDeadline: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFulfilled'
     */
    readonly isFulfilled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObligationId'
     */
    readonly obligationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PenaltyDescription'
     */
    readonly penaltyDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteReference'
     */
    readonly statuteReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HoukiGyomu, HoukiGyomu.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoukiGyomu.Props = keyof HoukiGyomu.Props,
  > = $Osdk.Instance<HoukiGyomu, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoukiGyomu.Props = keyof HoukiGyomu.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HoukiGyomu extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HoukiGyomu';
  primaryKeyApiName: 'obligationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HoukiGyomu.ObjectSet;
    props: HoukiGyomu.Props;
    linksType: HoukiGyomu.Links;
    strictProps: HoukiGyomu.StrictProps;
    requiredProps: 'obligationId';
    apiName: 'HoukiGyomu';
    description: 'A legal obligation imposed on foreign-investment vehicles under Cuban statute, including Decreto-Ley 226/2001 (Registro Mercantil) and Ley No. 118 compliance requirements.';
    displayName: 'Statutory Obligation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      investmentVehicle: $ObjectMetadata.Link<IngaKikaku, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'obligationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceDeadline'
       */
      complianceDeadline: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFulfilled'
       */
      isFulfilled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObligationId'
       */
      obligationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PenaltyDescription'
       */
      penaltyDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteReference'
       */
      statuteReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HoukiGyomu';
    status: 'ACTIVE';
    titleProperty: 'obligationId';
    type: 'object';
    visibility: undefined;
  };
}

export const HoukiGyomu = {
  type: 'object',
  apiName: 'HoukiGyomu',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'obligationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HoukiGyomu',
  },
} satisfies HoukiGyomu & { internalDoNotUseMetadata: { rid: string } } as HoukiGyomu;
