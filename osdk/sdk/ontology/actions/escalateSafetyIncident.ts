import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateSafetyIncident {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedPersonnelCount: {
      displayName: 'AffectedPersonnelCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
      nullable: false;
      type: 'string';
    };
    escalatedToHuman: {
      displayName: 'EscalatedToHuman';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentCode: {
      displayName: 'IncidentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentDescription: {
      displayName: 'IncidentDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    incidentTimestamp: {
      displayName: 'IncidentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Logs a safety incident and forces escalation to human review regardless of severity level.
   */
  export interface Params {
    readonly affectedPersonnelCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalatedToHuman: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentCode: ActionParam.PrimitiveType<'string'>;

    readonly incidentDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly incidentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a safety incident and forces escalation to human review regardless of severity level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateSafetyIncident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateSafetyIncident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a safety incident and forces escalation to human review regardless of severity level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [affectedPersonnelCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} escalatedToHuman
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} incidentCode
 * @param {ActionParam.PrimitiveType<"string">} [incidentDescription]
 * @param {ActionParam.PrimitiveType<"timestamp">} [incidentTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateSafetyIncident extends ActionDefinition<escalateSafetyIncident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateSafetyIncident';
    description: 'Logs a safety incident and forces escalation to human review regardless of severity level.';
    displayName: 'Escalate Safety Incident';
    modifiedEntities: {
      SafetyIncident: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateSafetyIncident.ParamsDefinition;
    rid: 'ri.action.escalate-safety-incident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-safety-incident';

    signatures: escalateSafetyIncident.Signatures;
  };
  apiName: 'escalateSafetyIncident';
  type: 'action';
  unsanitizedApiName: 'escalate-safety-incident';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateSafetyIncident: escalateSafetyIncident = {
  apiName: 'escalateSafetyIncident',
  type: 'action',
  unsanitizedApiName: 'escalate-safety-incident',
  osdkMetadata: $osdkMetadata,
};
