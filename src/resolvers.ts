/**
 * resolvers.ts — GraphQL Resolver Implementations
 *
 * Contains the runtime logic that backs every Query and Mutation declared in schema.ts.
 * Data is stored in a plain in-memory array (`cars`), so it resets on every server
 *
 * The array is pre-seeded with three sample cars so the API is usable immediately
 * without running any mutations first.
 *
 * Note: The first argument of every resolver is the parent object (unused here, typed
 * as `any` and named `_` by convention).
 */
let cars :{ id: string; make: string; model: string; year: number }[] = [
  { id: '1', make: 'Toyota', model: 'Camry', year: 2020 },
  { id: '2', make: 'Honda', model: 'Civic', year: 2019 },
  { id: '3', make: 'Ford', model: 'Mustang', year: 2021 },
];

const resolvers = {

    Query: {
        getCars: () => cars,
        car: (_: any, {id}: {id: string}) => cars.find(car => car.id === id)
        },



    Mutation: {

        addCar(_: any, { make, model, year }: { make: string; model: string; year: number }) {
            const newCar = { id: String(cars.length + 1), make, model, year };
            cars.push(newCar);
            return newCar;
        },

        deleteCar(_: any, { id }: { id: string }) {
            const index = cars.findIndex(car => car.id === id);
            if (index === -1) return false;
            cars.splice(index, 1);
            return true;
        },  

        updateCar(_: any, { id, make, model, year }: { id: string; make?: string; model?: string; year?: number }) {
            const car = cars.find(car => car.id === id);
            if (!car) return null;
            if (make) car.make = make;
            if (model) car.model = model;
            if (year) car.year = year;
            return car;
        }

    },
    

};

export default resolvers;   