export type CatalogEntity = { id: string | number };
export type CatalogEntityId<T extends CatalogEntity> = Pick<T, "id">;
export type CatalogEntityUpdate<T extends CatalogEntity> = Partial<Omit<T, "id">>;
export class DataCatalogManager<T extends { id: string | number }> {

    private readonly elementos = new Map<T["id"], T>();

    constructor(elementosIniciales: readonly T[] = []) {

        this.reemplazarTodos(elementosIniciales);
    }

    obtenerTodos(): T[] {

        return Array.from(this.elementos.values());
    }

    buscarPorId(id: T["id"]): T | undefined {

        return this.elementos.get(id);
    }

    buscarPorIdentificador(identificador: CatalogEntityId<T>): T | undefined {

        return this.buscarPorId(identificador.id);
    }

    agregar(...elementos: readonly T[]): T[] {

        const idsNuevos = new Set<T["id"]>();

        elementos.forEach((elemento) => {

            if(this.elementos.has(elemento.id) || idsNuevos.has(elemento.id)){

                throw new Error(`Ya existe un elemento con id ${String(elemento.id)}`);

            }

            idsNuevos.add(elemento.id);

        });

        elementos.forEach((elemento) => this.elementos.set(elemento.id, elemento));

        return [...elementos];

    }


    actualizar(id: T["id"], cambios: CatalogEntityUpdate<T>): T | undefined {

        const elementoActual = this.elementos.get(id);

        if(!elementoActual){

            return undefined;

        }

        const elementoActualizado: T = { ...elementoActual, ...cambios };

        this.elementos.set(id, elementoActualizado);

        return elementoActualizado;

    }


    eliminar(id: T["id"]): boolean {

        return this.elementos.delete(id);

    }


    filtrar(predicado: (elemento: Readonly<T>, indice: number) => boolean): T[] {

        return this.obtenerTodos().filter(predicado);

    }


    reemplazarTodos(elementos: readonly T[]): T[] {

        this.elementos.clear();

        elementos.forEach((elemento) => this.elementos.set(elemento.id, elemento));

        return this.obtenerTodos();

    }

}
