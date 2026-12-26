export type Person = {
  id: string;
  name: string;
};

export const PEOPLE: Person[] = Array.from({ length: 25 }, (_, index) => ({
  id: `dir-${String(index).padStart(3, "0")}`,
  name: `Person ${index}`,
}));

export function findPerson(personId: string): Person {
  for (const person of PEOPLE) {
    if (person.id === personId) {
      return person;
    }
  }
  throw new Error(`unknown person: ${personId}`);
}
