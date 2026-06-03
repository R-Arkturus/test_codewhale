# Table of Contents
- [**Overview**](#generated-typescript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListPersons*](#listpersons)
  - [*GetPersonById*](#getpersonbyid)
- [**Mutations**](#mutations)
  - [*CreatePerson*](#createperson)
  - [*UpdatePerson*](#updateperson)
  - [*DeletePerson*](#deleteperson)

# Generated TypeScript README
This README will guide you through the process of using the generated TypeScript SDK package for the connector `default`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

You can use this generated SDK by importing from the package `@app/dataconnect` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `default`.

You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

```javascript
import { getDataConnect, DataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@app/dataconnect';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```javascript
import { connectDataConnectEmulator, getDataConnect, DataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@app/dataconnect';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `default` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListPersons
You can execute the `ListPersons` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```javascript
listPersons(): QueryPromise<ListPersonsData, undefined>;

listPersonsRef(): QueryRef<ListPersonsData, undefined>;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```javascript
listPersons(dc: DataConnect): QueryPromise<ListPersonsData, undefined>;

listPersonsRef(dc: DataConnect): QueryRef<ListPersonsData, undefined>;
```

### Variables
The `ListPersons` query has no variables.
### Return Type
Recall that executing the `ListPersons` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListPersonsData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```javascript
export interface ListPersonsData {
  people: ({
    id: string;
    nombre: string;
    email: string;
    telefono?: string | null;
    fechaNacimiento?: DateString | null;
    createdAt: DateString;
    updatedAt?: DateString | null;
  } & Person_Key)[];
}
```
### Using `ListPersons`'s action shortcut function

```javascript
import { getDataConnect, DataConnect } from 'firebase/data-connect';
import { connectorConfig, listPersons } from '@app/dataconnect';


// Call the `listPersons()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listPersons();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listPersons(dataConnect);

console.log(data.people);

// Or, you can use the `Promise` API.
listPersons().then((response) => {
  const data = response.data;
  console.log(data.people);
});
```

### Using `ListPersons`'s `QueryRef` function

```javascript
import { getDataConnect, DataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listPersonsRef } from '@app/dataconnect';


// Call the `listPersonsRef()` function to get a reference to the query.
const ref = listPersonsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listPersonsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.people);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.people);
});
```

## GetPersonById
You can execute the `GetPersonById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```javascript
getPersonById(vars: GetPersonByIdVariables): QueryPromise<GetPersonByIdData, GetPersonByIdVariables>;

getPersonByIdRef(vars: GetPersonByIdVariables): QueryRef<GetPersonByIdData, GetPersonByIdVariables>;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```javascript
getPersonById(dc: DataConnect, vars: GetPersonByIdVariables): QueryPromise<GetPersonByIdData, GetPersonByIdVariables>;

getPersonByIdRef(dc: DataConnect, vars: GetPersonByIdVariables): QueryRef<GetPersonByIdData, GetPersonByIdVariables>;
```

### Variables
The `GetPersonById` query requires an argument of type `GetPersonByIdVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```javascript
export interface GetPersonByIdVariables {
  id: string;
}
```
### Return Type
Recall that executing the `GetPersonById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPersonByIdData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```javascript
export interface GetPersonByIdData {
  person?: {
    id: string;
    nombre: string;
    email: string;
    telefono?: string | null;
    fechaNacimiento?: DateString | null;
    createdAt: DateString;
    updatedAt?: DateString | null;
  } & Person_Key;
}
```
### Using `GetPersonById`'s action shortcut function

```javascript
import { getDataConnect, DataConnect } from 'firebase/data-connect';
import { connectorConfig, getPersonById, GetPersonByIdVariables } from '@app/dataconnect';

// The `GetPersonById` query requires an argument of type `GetPersonByIdVariables`:
const getPersonByIdVars: GetPersonByIdVariables = {
  id: ..., 
};

// Call the `getPersonById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPersonById(getPersonByIdVars);
// Variables can be defined inline as well.
const { data } = await getPersonById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPersonById(dataConnect, getPersonByIdVars);

console.log(data.person);

// Or, you can use the `Promise` API.
getPersonById(getPersonByIdVars).then((response) => {
  const data = response.data;
  console.log(data.person);
});
```

### Using `GetPersonById`'s `QueryRef` function

```javascript
import { getDataConnect, DataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPersonByIdRef, GetPersonByIdVariables } from '@app/dataconnect';

// The `GetPersonById` query requires an argument of type `GetPersonByIdVariables`:
const getPersonByIdVars: GetPersonByIdVariables = {
  id: ..., 
};

// Call the `getPersonByIdRef()` function to get a reference to the query.
const ref = getPersonByIdRef(getPersonByIdVars);
// Variables can be defined inline as well.
const ref = getPersonByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPersonByIdRef(dataConnect, getPersonByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.person);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.person);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `default` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreatePerson
You can execute the `CreatePerson` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```javascript
createPerson(vars: CreatePersonVariables): MutationPromise<CreatePersonData, CreatePersonVariables>;

createPersonRef(vars: CreatePersonVariables): MutationRef<CreatePersonData, CreatePersonVariables>;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```javascript
createPerson(dc: DataConnect, vars: CreatePersonVariables): MutationPromise<CreatePersonData, CreatePersonVariables>;

createPersonRef(dc: DataConnect, vars: CreatePersonVariables): MutationRef<CreatePersonData, CreatePersonVariables>;
```

### Variables
The `CreatePerson` mutation requires an argument of type `CreatePersonVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```javascript
export interface CreatePersonVariables {
  nombre: string;
  email: string;
  telefono?: string | null;
  fechaNacimiento?: DateString | null;
}
```
### Return Type
Recall that executing the `CreatePerson` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreatePersonData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```javascript
export interface CreatePersonData {
  person_insert: Person_Key;
}
```
### Using `CreatePerson`'s action shortcut function

```javascript
import { getDataConnect, DataConnect } from 'firebase/data-connect';
import { connectorConfig, createPerson, CreatePersonVariables } from '@app/dataconnect';

// The `CreatePerson` mutation requires an argument of type `CreatePersonVariables`:
const createPersonVars: CreatePersonVariables = {
  nombre: ..., 
  email: ..., 
  telefono: ..., // optional
  fechaNacimiento: ..., // optional
};

// Call the `createPerson()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createPerson(createPersonVars);
// Variables can be defined inline as well.
const { data } = await createPerson({ nombre: ..., email: ..., telefono: ..., fechaNacimiento: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createPerson(dataConnect, createPersonVars);

console.log(data.person_insert);

// Or, you can use the `Promise` API.
createPerson(createPersonVars).then((response) => {
  const data = response.data;
  console.log(data.person_insert);
});
```

### Using `CreatePerson`'s `MutationRef` function

```javascript
import { getDataConnect, DataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createPersonRef, CreatePersonVariables } from '@app/dataconnect';

// The `CreatePerson` mutation requires an argument of type `CreatePersonVariables`:
const createPersonVars: CreatePersonVariables = {
  nombre: ..., 
  email: ..., 
  telefono: ..., // optional
  fechaNacimiento: ..., // optional
};

// Call the `createPersonRef()` function to get a reference to the mutation.
const ref = createPersonRef(createPersonVars);
// Variables can be defined inline as well.
const ref = createPersonRef({ nombre: ..., email: ..., telefono: ..., fechaNacimiento: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createPersonRef(dataConnect, createPersonVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.person_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.person_insert);
});
```

## UpdatePerson
You can execute the `UpdatePerson` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```javascript
updatePerson(vars: UpdatePersonVariables): MutationPromise<UpdatePersonData, UpdatePersonVariables>;

updatePersonRef(vars: UpdatePersonVariables): MutationRef<UpdatePersonData, UpdatePersonVariables>;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```javascript
updatePerson(dc: DataConnect, vars: UpdatePersonVariables): MutationPromise<UpdatePersonData, UpdatePersonVariables>;

updatePersonRef(dc: DataConnect, vars: UpdatePersonVariables): MutationRef<UpdatePersonData, UpdatePersonVariables>;
```

### Variables
The `UpdatePerson` mutation requires an argument of type `UpdatePersonVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```javascript
export interface UpdatePersonVariables {
  id: string;
  nombre?: string | null;
  email?: string | null;
  telefono?: string | null;
  fechaNacimiento?: DateString | null;
}
```
### Return Type
Recall that executing the `UpdatePerson` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdatePersonData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```javascript
export interface UpdatePersonData {
  person_update?: Person_Key | null;
}
```
### Using `UpdatePerson`'s action shortcut function

```javascript
import { getDataConnect, DataConnect } from 'firebase/data-connect';
import { connectorConfig, updatePerson, UpdatePersonVariables } from '@app/dataconnect';

// The `UpdatePerson` mutation requires an argument of type `UpdatePersonVariables`:
const updatePersonVars: UpdatePersonVariables = {
  id: ..., 
  nombre: ..., // optional
  email: ..., // optional
  telefono: ..., // optional
  fechaNacimiento: ..., // optional
};

// Call the `updatePerson()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updatePerson(updatePersonVars);
// Variables can be defined inline as well.
const { data } = await updatePerson({ id: ..., nombre: ..., email: ..., telefono: ..., fechaNacimiento: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updatePerson(dataConnect, updatePersonVars);

console.log(data.person_update);

// Or, you can use the `Promise` API.
updatePerson(updatePersonVars).then((response) => {
  const data = response.data;
  console.log(data.person_update);
});
```

### Using `UpdatePerson`'s `MutationRef` function

```javascript
import { getDataConnect, DataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updatePersonRef, UpdatePersonVariables } from '@app/dataconnect';

// The `UpdatePerson` mutation requires an argument of type `UpdatePersonVariables`:
const updatePersonVars: UpdatePersonVariables = {
  id: ..., 
  nombre: ..., // optional
  email: ..., // optional
  telefono: ..., // optional
  fechaNacimiento: ..., // optional
};

// Call the `updatePersonRef()` function to get a reference to the mutation.
const ref = updatePersonRef(updatePersonVars);
// Variables can be defined inline as well.
const ref = updatePersonRef({ id: ..., nombre: ..., email: ..., telefono: ..., fechaNacimiento: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updatePersonRef(dataConnect, updatePersonVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.person_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.person_update);
});
```

## DeletePerson
You can execute the `DeletePerson` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```javascript
deletePerson(vars: DeletePersonVariables): MutationPromise<DeletePersonData, DeletePersonVariables>;

deletePersonRef(vars: DeletePersonVariables): MutationRef<DeletePersonData, DeletePersonVariables>;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```javascript
deletePerson(dc: DataConnect, vars: DeletePersonVariables): MutationPromise<DeletePersonData, DeletePersonVariables>;

deletePersonRef(dc: DataConnect, vars: DeletePersonVariables): MutationRef<DeletePersonData, DeletePersonVariables>;
```

### Variables
The `DeletePerson` mutation requires an argument of type `DeletePersonVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```javascript
export interface DeletePersonVariables {
  id: string;
}
```
### Return Type
Recall that executing the `DeletePerson` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeletePersonData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```javascript
export interface DeletePersonData {
  person_delete?: Person_Key | null;
}
```
### Using `DeletePerson`'s action shortcut function

```javascript
import { getDataConnect, DataConnect } from 'firebase/data-connect';
import { connectorConfig, deletePerson, DeletePersonVariables } from '@app/dataconnect';

// The `DeletePerson` mutation requires an argument of type `DeletePersonVariables`:
const deletePersonVars: DeletePersonVariables = {
  id: ..., 
};

// Call the `deletePerson()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deletePerson(deletePersonVars);
// Variables can be defined inline as well.
const { data } = await deletePerson({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deletePerson(dataConnect, deletePersonVars);

console.log(data.person_delete);

// Or, you can use the `Promise` API.
deletePerson(deletePersonVars).then((response) => {
  const data = response.data;
  console.log(data.person_delete);
});
```

### Using `DeletePerson`'s `MutationRef` function

```javascript
import { getDataConnect, DataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deletePersonRef, DeletePersonVariables } from '@app/dataconnect';

// The `DeletePerson` mutation requires an argument of type `DeletePersonVariables`:
const deletePersonVars: DeletePersonVariables = {
  id: ..., 
};

// Call the `deletePersonRef()` function to get a reference to the mutation.
const ref = deletePersonRef(deletePersonVars);
// Variables can be defined inline as well.
const ref = deletePersonRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deletePersonRef(dataConnect, deletePersonVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.person_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.person_delete);
});
```

