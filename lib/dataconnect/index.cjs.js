const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'default',
  service: 'test_codewhale',
  location: 'us-central1'
};
exports.connectorConfig = connectorConfig;

exports.createPersonRef = function createPersonRef(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreatePerson', inputVars);
}
exports.createPerson = function createPerson(dcOrVars, vars) {
  return executeMutation(createPersonRef(dcOrVars, vars));
};
exports.updatePersonRef = function updatePersonRef(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdatePerson', inputVars);
}
exports.updatePerson = function updatePerson(dcOrVars, vars) {
  return executeMutation(updatePersonRef(dcOrVars, vars));
};
exports.deletePersonRef = function deletePersonRef(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeletePerson', inputVars);
}
exports.deletePerson = function deletePerson(dcOrVars, vars) {
  return executeMutation(deletePersonRef(dcOrVars, vars));
};
exports.listPersonsRef = function listPersonsRef(dc) {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListPersons');
}
exports.listPersons = function listPersons(dc) {
  return executeQuery(listPersonsRef(dc));
};
exports.getPersonByIdRef = function getPersonByIdRef(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPersonById', inputVars);
}
exports.getPersonById = function getPersonById(dcOrVars, vars) {
  return executeQuery(getPersonByIdRef(dcOrVars, vars));
};
