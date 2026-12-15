import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCrew {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewId: {
      displayName: 'CrewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    crewSize: {
      displayName: 'CrewSize';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    dispatchStatus: {
      displayName: 'DispatchStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
      nullable: false;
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
    governorApprovalRequired: {
      displayName: 'GovernorApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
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
   * Creates a crew dispatch record linked to a service order, applying governor approval gates before confirmation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewId: ActionParam.PrimitiveType<'string'>;

    readonly crewSize?: ActionParam.PrimitiveType<'integer'> | null;

    readonly dispatchStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a crew dispatch record linked to a service order, applying governor approval gates before confirmation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCrew.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCrew.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a crew dispatch record linked to a service order, applying governor approval gates before confirmation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewId
 * @param {ActionParam.PrimitiveType<"integer">} [crewSize]
 * @param {ActionParam.PrimitiveType<"string">} [dispatchStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApprovalRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCrew extends ActionDefinition<dispatchCrew.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCrew';
    description: 'Creates a crew dispatch record linked to a service order, applying governor approval gates before confirmation.';
    displayName: 'Dispatch Crew';
    modifiedEntities: {
      CrewDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCrew.ParamsDefinition;
    rid: 'ri.action.dispatch-crew';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-crew';

    signatures: dispatchCrew.Signatures;
  };
  apiName: 'dispatchCrew';
  type: 'action';
  unsanitizedApiName: 'dispatch-crew';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCrew: dispatchCrew = {
  apiName: 'dispatchCrew',
  type: 'action',
  unsanitizedApiName: 'dispatch-crew',
  osdkMetadata: $osdkMetadata,
};
