import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export interface CreatePersonData {
  person_insert: Person_Key;
}

export interface CreatePersonVariables {
  nombre: string;
  email: string;
  telefono?: string | null;
  fechaNacimiento?: DateString | null;
}

export interface DeletePersonData {
  person_delete?: Person_Key | null;
}

export interface DeletePersonVariables {
  id: string;
}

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

export interface GetPersonByIdVariables {
  id: string;
}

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

export interface Person_Key {
  id: string;
  __typename?: 'Person_Key';
}

export interface UpdatePersonData {
  person_update?: Person_Key | null;
}

export interface UpdatePersonVariables {
  id: string;
  nombre?: string | null;
  email?: string | null;
  telefono?: string | null;
  fechaNacimiento?: DateString | null;
}

export interface User_Key {
  id: string;
  __typename?: 'User_Key';
}

/* Allow users to create refs without passing in DataConnect */
export function createPersonRef(vars: CreatePersonVariables): MutationRef<CreatePersonData, CreatePersonVariables>;
/* Allow users to pass in custom DataConnect instances */
export function createPersonRef(dc: DataConnect, vars: CreatePersonVariables): MutationRef<CreatePersonData, CreatePersonVariables>;

export function createPerson(vars: CreatePersonVariables): MutationPromise<CreatePersonData, CreatePersonVariables>;
export function createPerson(dc: DataConnect, vars: CreatePersonVariables): MutationPromise<CreatePersonData, CreatePersonVariables>;

/* Allow users to create refs without passing in DataConnect */
export function updatePersonRef(vars: UpdatePersonVariables): MutationRef<UpdatePersonData, UpdatePersonVariables>;
/* Allow users to pass in custom DataConnect instances */
export function updatePersonRef(dc: DataConnect, vars: UpdatePersonVariables): MutationRef<UpdatePersonData, UpdatePersonVariables>;

export function updatePerson(vars: UpdatePersonVariables): MutationPromise<UpdatePersonData, UpdatePersonVariables>;
export function updatePerson(dc: DataConnect, vars: UpdatePersonVariables): MutationPromise<UpdatePersonData, UpdatePersonVariables>;

/* Allow users to create refs without passing in DataConnect */
export function deletePersonRef(vars: DeletePersonVariables): MutationRef<DeletePersonData, DeletePersonVariables>;
/* Allow users to pass in custom DataConnect instances */
export function deletePersonRef(dc: DataConnect, vars: DeletePersonVariables): MutationRef<DeletePersonData, DeletePersonVariables>;

export function deletePerson(vars: DeletePersonVariables): MutationPromise<DeletePersonData, DeletePersonVariables>;
export function deletePerson(dc: DataConnect, vars: DeletePersonVariables): MutationPromise<DeletePersonData, DeletePersonVariables>;

/* Allow users to create refs without passing in DataConnect */
export function listPersonsRef(): QueryRef<ListPersonsData, undefined>;
/* Allow users to pass in custom DataConnect instances */
export function listPersonsRef(dc: DataConnect): QueryRef<ListPersonsData, undefined>;

export function listPersons(): QueryPromise<ListPersonsData, undefined>;
export function listPersons(dc: DataConnect): QueryPromise<ListPersonsData, undefined>;

/* Allow users to create refs without passing in DataConnect */
export function getPersonByIdRef(vars: GetPersonByIdVariables): QueryRef<GetPersonByIdData, GetPersonByIdVariables>;
/* Allow users to pass in custom DataConnect instances */
export function getPersonByIdRef(dc: DataConnect, vars: GetPersonByIdVariables): QueryRef<GetPersonByIdData, GetPersonByIdVariables>;

export function getPersonById(vars: GetPersonByIdVariables): QueryPromise<GetPersonByIdData, GetPersonByIdVariables>;
export function getPersonById(dc: DataConnect, vars: GetPersonByIdVariables): QueryPromise<GetPersonByIdData, GetPersonByIdVariables>;

