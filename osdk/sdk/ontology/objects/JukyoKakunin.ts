import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IngaKikaku } from './IngaKikaku.js';
import type { BunsekiKiroku } from './BunsekiKiroku.js';
import type { SoumuKiroku } from './SoumuKiroku.js';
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

export namespace JukyoKakunin {
  export type PropertyKeys =
    | 'caseId'
    | 'createdAt'
    | 'decisionDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isApproved'
    | 'reviewingBody'
    | 'status'
    | 'submissionDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly analysisRecords: BunsekiKiroku.ObjectSet;
    readonly investmentVehicle: $SingleLinkAccessor<IngaKikaku>;
    readonly ledgerEntries: SoumuKiroku.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionDate'
     */
    readonly decisionDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewingBody'
     */
    readonly reviewingBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDate'
     */
    readonly submissionDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<JukyoKakunin, JukyoKakunin.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JukyoKakunin.Props = keyof JukyoKakunin.Props,
  > = $Osdk.Instance<JukyoKakunin, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JukyoKakunin.Props = keyof JukyoKakunin.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JukyoKakunin extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JukyoKakunin';
  primaryKeyApiName: 'caseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JukyoKakunin.ObjectSet;
    props: JukyoKakunin.Props;
    linksType: JukyoKakunin.Links;
    strictProps: JukyoKakunin.StrictProps;
    requiredProps: 'caseId';
    apiName: 'JukyoKakunin';
    description: 'A case-by-case foreign-investment authorization proceeding under Article 21 of Ley No. 118, routed through Consejo de Estado, Consejo de Ministros, or a delegated jefe de organismo';
    displayName: 'Authorization Case';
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
      analysisRecords: $ObjectMetadata.Link<BunsekiKiroku, true>;
      investmentVehicle: $ObjectMetadata.Link<IngaKikaku, false>;
      ledgerEntries: $ObjectMetadata.Link<SoumuKiroku, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'caseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionDate'
       */
      decisionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewingBody'
       */
      reviewingBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDate'
       */
      submissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.JukyoKakunin';
    status: 'ACTIVE';
    titleProperty: 'caseId';
    type: 'object';
    visibility: undefined;
  };
}

export const JukyoKakunin = {
  type: 'object',
  apiName: 'JukyoKakunin',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'caseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JukyoKakunin',
  },
} satisfies JukyoKakunin & { internalDoNotUseMetadata: { rid: string } } as JukyoKakunin;
