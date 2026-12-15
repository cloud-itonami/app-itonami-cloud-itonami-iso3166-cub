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

export namespace ZeimuTouroku {
  export type PropertyKeys =
    | 'annualRevenue'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'nitId'
    | 'registrationDate'
    | 'taxCategory'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly investmentVehicle: $SingleLinkAccessor<IngaKikaku>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnnualRevenue'
     */
    readonly annualRevenue: $PropType['double'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NitId'
     */
    readonly nitId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxCategory'
     */
    readonly taxCategory: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ZeimuTouroku, ZeimuTouroku.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ZeimuTouroku.Props = keyof ZeimuTouroku.Props,
  > = $Osdk.Instance<ZeimuTouroku, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ZeimuTouroku.Props = keyof ZeimuTouroku.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ZeimuTouroku extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ZeimuTouroku';
  primaryKeyApiName: 'nitId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ZeimuTouroku.ObjectSet;
    props: ZeimuTouroku.Props;
    linksType: ZeimuTouroku.Links;
    strictProps: ZeimuTouroku.StrictProps;
    requiredProps: 'nitId';
    apiName: 'ZeimuTouroku';
    description: 'A tax registration record filed with ONAT (Oficina Nacional de Administración Tributaria) for a foreign-investment vehicle under Cuban tax law.';
    displayName: 'ONAT Tax Registration';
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
    primaryKeyApiName: 'nitId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnnualRevenue'
       */
      annualRevenue: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NitId'
       */
      nitId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxCategory'
       */
      taxCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ZeimuTouroku';
    status: 'ACTIVE';
    titleProperty: 'nitId';
    type: 'object';
    visibility: undefined;
  };
}

export const ZeimuTouroku = {
  type: 'object',
  apiName: 'ZeimuTouroku',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'nitId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ZeimuTouroku',
  },
} satisfies ZeimuTouroku & { internalDoNotUseMetadata: { rid: string } } as ZeimuTouroku;
