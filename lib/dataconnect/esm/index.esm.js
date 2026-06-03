import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'default',
  service: 'test_codewhale',
  location: 'us-central1'
};

export function createPersonRef(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreatePerson', inputVars);
}

export function createPerson(dcOrVars, vars) {
  return executeMutation(createPersonRef(dcOrVars, vars));
}

export function updatePersonRef(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdatePerson', inputVars);
}

export function updatePerson(dcOrVars, vars) {
  return executeMutation(updatePersonRef(dcOrVars, vars));
}

export function deletePersonRef(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeletePerson', inputVars);
}

export function deletePerson(dcOrVars, vars) {
  return executeMutation(deletePersonRef(dcOrVars, vars));
}

export function listPersonsRef(dc) {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListPersons');
}

export function listPersons(dc) {
  return executeQuery(listPersonsRef(dc));
}

export function getPersonByIdRef(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPersonById', inputVars);
}

export function getPersonById(dcOrVars, vars) {
  return executeQuery(getPersonByIdRef(dcOrVars, vars));
}

