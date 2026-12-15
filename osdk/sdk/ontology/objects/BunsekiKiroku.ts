import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { JukyoKakunin } from './JukyoKakunin.js';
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

export namespace BunsekiKiroku {
  export type PropertyKeys =
    | 'analysisId'
    | 'analysisType'
    | 'caseId'
    | 'confidenceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'requiresHumanReview'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizationCase: $SingleLinkAccessor<JukyoKakunin>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnalysisId'
     */
    readonly analysisId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AnalysisType'
     */
    readonly analysisType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresHumanReview'
     */
    readonly requiresHumanReview: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BunsekiKiroku, BunsekiKiroku.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BunsekiKiroku.Props = keyof BunsekiKiroku.Props,
  > = $Osdk.Instance<BunsekiKiroku, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BunsekiKiroku.Props = keyof BunsekiKiroku.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BunsekiKiroku extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BunsekiKiroku';
  primaryKeyApiName: 'analysisId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BunsekiKiroku.ObjectSet;
    props: BunsekiKiroku.Props;
    linksType: BunsekiKiroku.Links;
    strictProps: BunsekiKiroku.StrictProps;
    requiredProps: 'analysisId';
    apiName: 'BunsekiKiroku';
    description: 'An analytical record produced by the market-entry governor or LLM pipeline, documenting findings, risk assessments, and recommended actions for a given authorization case or invest';
    displayName: 'Compliance Analysis Record';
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
      authorizationCase: $ObjectMetadata.Link<JukyoKakunin, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'analysisId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnalysisId'
       */
      analysisId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnalysisType'
       */
      analysisType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresHumanReview'
       */
      requiresHumanReview: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.BunsekiKiroku';
    status: 'ACTIVE';
    titleProperty: 'analysisId';
    type: 'object';
    visibility: undefined;
  };
}

export const BunsekiKiroku = {
  type: 'object',
  apiName: 'BunsekiKiroku',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'analysisId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BunsekiKiroku',
  },
} satisfies BunsekiKiroku & { internalDoNotUseMetadata: { rid: string } } as BunsekiKiroku;
