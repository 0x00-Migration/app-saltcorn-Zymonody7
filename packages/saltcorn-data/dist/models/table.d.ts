import Model from "./model.js";
import type { Where, SelectOptions, Row, PrimaryKeyValue, JoinOptions, Value } from "@saltcorn/db-common/internal";
import Field from "./field.js";
import type { AbstractTable, TableCfg, TablePack } from "@saltcorn/types/model-abstracts/abstract_table";
import type { ForUserRequest, AbstractUser } from "@saltcorn/types/model-abstracts/abstract_user";
import type { ResultMessage, Type } from "@saltcorn/types/common_types";
import type TableConstraint from "./table_constraints.js";
import { Readable } from "stream";
import type { AbstractTag } from "@saltcorn/types/model-abstracts/abstract_tag";
import type { FieldLike, JoinFieldOption, RelationOption, SlugStepType } from "@saltcorn/types/base_types";
import { GenObj } from "@saltcorn/db-common/types";
/**
 * A class representing database tables and their properties.
 *
 * Use this to create or delete tables and their properties, or to query
 * or change table rows.
 *
 * To query, update, insert or delete rows in an existing table, first you
 * should find the table object with {@link Table.findOne}.
 *
 * @example
 * ```
 * Table.findOne({name: "Customers"}) // find the table with name "Customers"
 * Table.findOne("Customers") // find the table with name "Customers" (shortcut)
 * Table.findOne({ id: 5 }) // find the table with id=5
 * Table.findOne(5) // find the table with id=5 (shortcut)
 * ```
 *
 * Table.findOne is synchronous (no need to await), But the functions that
 * query and manipulate (such as {@link Table.insertRow}, {@link Table.getRows},
 * {@link Table.updateRow}, {@link Table.deleteRows}) rows are mostly asyncronous,
 * so you can put the await in front of the
 * whole expression
 *
 * @example
 * To count the number of rows in the customer table
 * ```
 * const nrows = await Table.findOne("Customers").countRows()
 * ```
 *
 * For further examples, see the [Table test suite](https://github.com/saltcorn/saltcorn/blob/master/packages/saltcorn-data/tests/table.test.ts)
 *
 * ## Querying table rows
 *
 * There are several methods you can use to retrieve rows in the database:
 *
 * * {@link Table.countRows} To count the number of rows, optionally matching a criterion
 * * {@link Table.getRows} To retrieve multiple rows matching a criterion
 * * {@link Table.getRow} To retrieve a single row matching a criterion
 * * {@link Table.getJoinedRows} To retrieve rows together with joinfields and aggregations
 *
 * These functions all take `Where` expressions which are JavaScript objects describing
 * the criterion to match to. Some examples:
 *
 * * `{}`: Match all rows
 * * `{ name: "Jim" }`: Match all rows with name="Jim"
 * * `{ name: { ilike: "im"} }`: Match all rows where name contains "im" (case insensitive)
 * * `{ name: /im/ }`: Match all rows with name matching regular expression "im"
 * * `{ age: { lt: 18 } }`: Match all rows with age<18
 * * `{ age: { lt: 18, equal: true } }`: Match all rows with age<=18
 * * `{ age: { gt: 18, lt: 65} }`: Match all rows with 18<age<65
 * * `{ name: { or: ["Harry", "Sally"] } }`: Match all rows with name="Harry" or "Sally"
 * * `{ or: [{ name: "Joe"}, { age: 37 }] }`: Match all rows with name="Joe" or age=37
 * * `{ not: { id: 5 } }`: All rows except id=5
 * * `{ id: { in: [1, 2, 3] } }`: Rows with id 1, 2, or 3
 * * `{ id: { not: { in: [1, 2, 3] } } }`: Rows with id any value except 1, 2, or 3
 *
 * For further examples, see the [mkWhere test suite](https://github.com/saltcorn/saltcorn/blob/master/packages/db-common/internal.test.js)
 *
 * ## Updating a Row
 *
 * There are two nearly identical functions for updating rows depending on how you want
 * failures treated
 *
 * * {@link Table.updateRow} Update a row, throws an exception if update is invalid
 * * {@link Table.tryUpdateRow} Update a row, return an error message if update is invalid
 *
 * ## Inserting a new Row
 *
 * There are two nearly identical functions for inserting a new row depending on how you want
 * failures treated
 *
 * * {@link Table.insertRow} insert a row, throws an exception if it is invalid
 * * {@link Table.tryInsertRow} insert a row, return an error message if it is invalid
 *
 * ## Deleting rows
 *
 * Use {@link Table.deleteRows} to delete any number (zero, one or many) of rows matching a criterion. It uses
 * the same `where` expression as the functions for querying rows
 *
 *
 * @category saltcorn-data
 */
declare class Table implements AbstractTable {
    static fixed_user: AbstractUser | undefined;
    static read_only: boolean;
    /** The table name */
    name: string;
    /** The table ID */
    id?: number;
    /** Minimum role to read */
    min_role_read: number;
    /** Minimum role to write */
    min_role_write: number;
    /** The ID of the ownership field*/
    ownership_field_id?: number | null;
    /** A formula to denote ownership. This is a JavaScript expression which
     * must evaluate to true if the user is the owner*/
    ownership_formula?: string;
    /** Version history enabled for this table */
    versioned: boolean;
    /** Whether sync info for mobile apps is enabled for this table */
    has_sync_info: boolean;
    /** If true this is an external table (not a database table) */
    external: boolean;
    /** A description of the purpose of the table */
    description?: string;
    /** An array of {@link Field}s in this table */
    fields: Field[];
    /** An array of {@link TableConstraint}s for this table */
    constraints: TableConstraint[];
    /** Is this a user group? If yes it will appear as options in the ownership dropdown */
    is_user_group: boolean;
    /** Whether PostgreSQL Row Level Security is enabled for this table */
    rls_enabled: boolean;
    /** Rows are part of the application definition and included in snapshots */
    system_rows: boolean;
    /** Name of the table provider for this table (not a database table) */
    provider_name?: string;
    /** Configuration for the table provider for this table */
    provider_cfg?: Row;
    /** Time of the last update of the table definition (not rows) */
    updated_at?: Date;
    /**
     * Table constructor
     * @param {object} o
     */
    constructor(o: TableCfg);
    static subClass({ user, read_only, }?: {
        user?: AbstractUser;
        read_only?: boolean;
    }): typeof Table;
    get to_json(): {
        name: string;
        id: number | undefined;
        min_role_read: number;
        min_role_write: number;
        provider_name: string | undefined;
        ownership_formula: string | undefined;
        ownership_field_id: number | null | undefined;
        provider_cfg: Row | undefined;
        external: boolean;
        versioned: boolean;
        fields: any[];
    };
    to_provided_table(): import("@saltcorn/types/common_types").GenObj | this;
    /**
     *
     * Find one Table
     *
     * @param where - where condition
     * @returns {*|Table|null} table or null
     */
    static findOne(where: Where | Table | number | string): Table | null;
    static get allTableNames(): string[];
    /**
     * Find Tables
     * @param where - where condition
     * @param selectopts - options
     * @returns {Promise<Table[]>} table list
     */
    static find(where?: Where, selectopts?: SelectOptions): Promise<Table[]>;
    /**
     * Find Tables including external tables
     * @param where0
     * @param selectopts
     * @returns {Promise<object[]>}
     */
    static find_with_external(where0?: Where, selectopts?: SelectOptions): Promise<Table[]>;
    /**
     * Get Models
     * tbd why this function in this file - needs to models
     * @param opts
     */
    get_models(where?: Where | string): Promise<Model[]>;
    /**
     * Get owner column name
     * @param fields - fields list
     * @returns {null|*} null or owner column name
     */
    owner_fieldname_from_fields(fields?: Field[] | null): string | null;
    /**
     * Get owner column name
     * @returns {Promise<string|null|*>}
     */
    owner_fieldname(): string | null;
    /**
     * Returns the USING/WITH CHECK expression for the owner policy, or null if the
     * current ownership configuration cannot be expressed as a PG policy.
     */
    private rlsOwnerUsing;
    /**
     * Create RLS policies based on ownership_field_id or a parseable ownership_formula.
     * Idempotent — drops existing policies before recreating them.
     * Falls back to disableOwnershipRLS() when the formula cannot be mapped to SQL.
     * No-op on SQLite.
     */
    enableOwnershipRLS(): Promise<void>;
    /**
     * Drop RLS policies and disable RLS for this table.
     * No-op on SQLite.
     */
    disableOwnershipRLS(): Promise<void>;
    /** True only when RLS can actually be enforced: flag set, PG, and inside a runWithTenant ALS context. */
    private canEnforceRls;
    /**
     * Run `fn` with GUCs set for `user` so RLS policies evaluate the right identity.
     * Uses SET LOCAL inside an existing transaction or exisitng client, or creates a dedicated client.
     * @param user - the user whose id and role_id are applied as GUCs; no-op if undefined
     * @param fn - the database operation to execute under the user's RLS context
     */
    private withRlsUser;
    /**
     * Check if user is owner of row
     * @param user - user
     * @param row - table row
     * @returns {boolean}
     */
    is_owner(user: AbstractUser | undefined, row: Row): boolean;
    /**
     * get Ownership options
     * user interface...
     */
    ownership_options(): Promise<{
        label: string;
        value: string;
    }[]>;
    /**
     * get sanitized name of table
     */
    get santized_name(): string;
    /**
     * extract primary key type name from fields
     * @param fields
     */
    private static pkSqlType;
    /**
     * Create table
     * @param name - table name
     * @param options - table fields
     * @param id - optional id, if set, no '_sc_tables' entry is inserted
     * @returns {Promise<Table>} table
     */
    static create(name: string, options?: SelectOptions | TablePack, //TODO not selectoptions
    id?: number): Promise<Table>;
    /**
     * Create the table structure
     * generates a CREATE TABLE cmd with all field and runs it
     * TODO field defaults for pg
     * @param table
     */
    static createInDb(table: Table): Promise<void>;
    /**
     * Drop current table
     * @param only_forget boolean - if true that only
     * @returns {Promise<void>}
     */
    delete(only_forget?: boolean): Promise<void>;
    /***
     * Get Table SQL Name
     * @type {string}
     */
    get sql_name(): string;
    /**
     * Reset Sequence
     */
    resetSequence(): Promise<void>;
    /**
     * update Where with Ownership
     * @param where
     * @param fields
     * @param user
     * @param forRead
     */
    updateWhereWithOwnership(where: Where, user?: AbstractUser, forRead?: boolean): {
        notAuthorized?: boolean;
    } | undefined;
    private addDeleteSyncInfo;
    /**
     * Delete rows from table. The first argument is a where expression indicating the conditions for the rows to be deleted
     *
     * @example
     * ```
     * // delete all books where author = "Friedrich Nietzsche"
     * await Table.findOne({name: "books"}).deleteRows({author: "Friedrich Nietzsche"})
     * ```
     *
     * @param where - condition
     * @param user - optional user, if null then no authorization will be checked
     * @returns
     */
    deleteRows(where: Where, user?: AbstractUser, noTrigger?: boolean, resultCollector?: any): Promise<void>;
    /**
     * Returns row with only fields that can be read from db (readFromDB flag)
     * @param row
     * @returns {*}
     */
    private readFromDB;
    /**
     * Get one row from the table in the database. The matching row will be returned in a promise - use await to read the value.
     * If no matching rule can be found, null will be returned. If more than one row matches, the first found row
     * will be returned.
     *
     * The first argument to get row is a where-expression With the conditions the returned row should match.
     *
     * The second document is optional and is an object that can modify the search. This is mainly useful
     * in case there is more than one matching row for the where-expression in the first argument and you
     * want to give an explicit order. For example, use `{orderBy: "name"}` as the second argument to pick
     * the first row by the name field, ordered ascending. `{orderBy: "name", orderDesc: true}` to order by name,
     * descending
     *
     * This is however rare and usually getRow is run with a single argument of a
     * Where expression that uniquely determines the row to return, if it exisits.
     *
     * @example
     * ```
     * const bookTable = Table.findOne({name: "books"})
     *
     *
     * // get the row in the book table with id = 5
     * const myBook = await bookTable.getRow({id: 5})
     *
     * // get the row for the last book published by Leo Tolstoy
     * const myBook = await bookTable.getRow({author: "Leo Tolstoy"}, {orderBy: "published", orderDesc: true})
     * ```
     *
     * @param where
     * @param selopts
     * @returns {Promise<null|*>}
     */
    /**
     * A relation filter (inSelectWithLevels, from a view embedded or linked
     * through a relation) is an SQL subquery along the relation path. SQL can't
     * run it when an external or provided table is on the path, or is the table
     * being queried (forProvidedTable). Then look the path up step by step and
     * replace the filter with the key values it selects. Changes where in place.
     * @param where filter to resolve
     * @param forProvidedTable the filter is for an external or provided table:
     *   always resolve, and give one value as a plain value, which every provider
     *   understands
     * @returns true if a resolved filter selects nothing, so there are no rows
     */
    static resolveRelationFilters(where: Where | undefined, forProvidedTable?: boolean): Promise<boolean>;
    getRow(where?: Where, selopts?: SelectOptions & ForUserRequest): Promise<Row | null>;
    /**
     * Get all matching rows from the table in the database.
     *
     * The arguments are the same as for getRow. The first argument is where-expression with the conditions to match,
     * and the second argument is an optional object and allows you to set ordering and limit options. Keywords that
     * can be used in the second argument are orderBy, orderDesc, limit and offset.
     *
     * getRows will return an array of rows matching the where-expression in the first argument, wrapped in a Promise
     * (use await to read the array).
     *
     * @example
     * ```
     * const bookTable = Table.findOne({name: "books"})
     *
     * // get the rows in the book table with author = "Henrik Pontoppidan"
     * const myBooks = await bookTable.getRows({author: "Henrik Pontoppidan"})
     *
     * // get the 3 most recent books written by "Henrik Pontoppidan" with more than 500 pages
     * const myBooks = await bookTable.getRows({author: "Henrik Pontoppidan", pages: {gt: 500}}, {orderBy: "published", orderDesc: true})
     * ```
     *
     * @param where
     * @param selopts
     * @returns {Promise<void>}
     */
    getRows(where?: Where, selopts?: SelectOptions & ForUserRequest): Promise<Row[]>;
    processSelectOptions(selopts?: SelectOptions & ForUserRequest): SelectOptions & ForUserRequest;
    /**
     * Count the number of rows in db table. The argument is a where-expression with conditions the
     * counted rows should match. countRows returns the number of matching rows wrapped in a promise.
     *
     * @example
     * ```
     * const bookTable = Table.findOne({name: "books"})
     *
     * // Count the total number of rows in the books table
     * const totalNumberOfBooks = await bookTable.countRows({})
     *
     * // Count the number of books where the cover_color field has the value is "Red"
     * const numberOfRedBooks = await bookTable.countRows({cover_color: "Red"})
     *
     * // Count number of books with more than 500 pages
     * const numberOfLongBooks = await bookTable.countRows({pages: {gt: 500}})
     * ```
     * @param where
     * @returns {Promise<number>}
     */
    countRows(where?: Where, opts?: SelectOptions & ForUserRequest): Promise<number>;
    /**
     * Return distinct Values for column in table
     * ????
     * @param fieldnm
     * @returns {Promise<Object[]>}
     */
    distinctValues(fieldnm: string, whereObj?: Where, user?: AbstractUser): Promise<any[]>;
    /**
     *
     */
    private storedExpressionJoinFields;
    /**
     * Update a single row in the table database.
     *
     * The first two arguments are mandatory. The first is an object with the new values to set in the row.
     * The second argument is the value of the primary key of the row to update. Typically this is the id
     * field of an existing row object
     *
     * @example
     * ```
     * const bookTable = Table.findOne({name: "books"})
     *
     * // get the row in the book table for Moby Dick
     * const moby_dick = await bookTable.getRow({title: "Moby Dick"})
     *
     * // Update the read field to true and the rating field to 5
     * await bookTable.updateRow({read: true, rating: 5}, moby_dick.id)
     *
     * // if you want to update more than one row, you must first retrieve all the rows and
     * // then update them individually
     *
     * const allBooks = await bookTable.getRows()
     * for(const book of allBooks) {
     *   await bookTable.updateRow({price: book.price*0.8}, book.id)
     * }
     * ```
     * @param v_in - columns with values to update
     * @param id - id value
     * @param user - user
     * @param noTrigger
     * @param resultCollector
     * @param restore_of_version
     * @param syncTimestamp
     * @param additionalTriggerValues
     * @param autoRecalcIterations
     * @param extraArgs
     * @returns
     */
    updateRow(v_in: Row, id_in: PrimaryKeyValue | Row, user?: AbstractUser, noTrigger?: boolean | {
        noTrigger?: boolean;
        resultCollector?: object;
        restore_of_version?: number;
        syncTimestamp?: Date;
        additionalTriggerValues?: Row;
        autoRecalcIterations?: number;
        extraArgs?: any;
    }, resultCollector?: object, restore_of_version?: number, syncTimestamp?: Date, additionalTriggerValues?: Row, autoRecalcIterations?: number, extraArgs?: any): Promise<string | void>;
    static analyze_all_indexed_tables(): Promise<void>;
    insert_history_row(v0: Row, retry?: number): Promise<void>;
    latestSyncInfo(id: PrimaryKeyValue): Promise<Row | null>;
    latestSyncInfos(ids: PrimaryKeyValue[]): Promise<Row[] | null>;
    private insertSyncInfo;
    private updateSyncInfo;
    /**
     * Try to Update row
     * @param v
     * @param id
     * @param _userid
     * @param resultCollector
     * @returns {Promise<{error}|{success: boolean}>}
     */
    tryUpdateRow(v: Row, id: PrimaryKeyValue, user?: AbstractUser, resultCollector?: object, extraArgs?: any): Promise<ResultMessage>;
    /**
     * ????
     * @param id
     * @param field_name
     * @returns {Promise<void>}
     */
    toggleBool(id: PrimaryKeyValue, field_name: string, user?: AbstractUser): Promise<void>;
    delete_url(row: Row, moreQuery?: string): string;
    get composite_pk_names(): string[] | null;
    /**
     * Get primary key field name
     * @type {string}
     */
    get pk_name(): string;
    get pk_type(): Type;
    /**
     * Check table constraints against a row object. Will return a string With an error message if the
     * table constraints are violated, `undefined` if the row does not violate any constraints
     *
     * @param row
     */
    check_table_constraints(row0: Row): string | undefined;
    /**
     *
     * @param row
     * @param user
     */
    private check_field_write_role;
    private strip_non_stored_calculated;
    private normalise_fkey_values;
    run_trigger(trigger_name: string, row: Row, user?: AbstractUser, extraArgs?: GenObj): Promise<any>;
    /**
     * Insert row into the table. By passing in the user as
     * the second argument, it will check write rights. If a user object is not
     * supplied, the insert goes ahead without checking write permissions.
     *
     * Returns the primary key value of the inserted row.
     *
     * This will throw an exception if the row
     * does not conform to the table constraints. If you would like to insert a row
     * with a function that can return an error message, use {@link Table.tryInsertRow} instead.
     *
     * @example
     * ```
     * await Table.findOne("People").insertRow({ name: "Jim", age: 35 })
     * ```
     *
     * @param v_in
     * @param user
     * @param resultCollector
     * @param noTrigger
     * @param syncTimestamp
     * @returns
     */
    insertRow(v_in0: Row, user?: AbstractUser, resultCollector?: object, noTrigger?: boolean, syncTimestamp?: Date): Promise<any>;
    private auto_update_calc_aggregations;
    /**
     * Try to Insert row
     * @param v
     * @param _userid
     * @param resultCollector
     * @returns {Promise<{error}|{success: *}>}
     */
    tryInsertRow(v: Row, user?: AbstractUser, resultCollector?: object): Promise<{
        error: string;
        errorObj?: Error;
    } | {
        success: PrimaryKeyValue;
    }>;
    /**
     *
     * @param msg
     */
    normalise_error_message(msg: string): string;
    /**
     * Get Fields list for table
     * @returns {Promise<Field[]>}
     */
    getFields(): Field[];
    /**
     * get foreign keys, without the 'File' type
     * @returns array of FK Fields
     */
    getForeignKeys(): Field[];
    /**
     * Get a field, possibly by relation
     * @returns {Promise<Field | undefined>}
     */
    getField(path: string): Field | undefined;
    /**
     * Create history table
     * @returns {Promise<void>}
     */
    private create_history_table;
    private create_sync_info_table;
    private drop_sync_table;
    /**
     * Restore Row Version
     * @param id
     * @param version
     * @param user
     */
    restore_row_version(id: PrimaryKeyValue, version: number, user?: AbstractUser): Promise<void>;
    /**
     * Undo row chnages
     * @param id
     * @param user
     */
    undo_row_changes(id: PrimaryKeyValue, user?: AbstractUser): Promise<void>;
    /**
     * Redo row changes
     * @param id
     * @param user
     */
    redo_row_changes(id: PrimaryKeyValue, user?: AbstractUser): Promise<void>;
    /**
     * Compress history by minimal interval and/or deleting unchanged rows. Can be called
     * with options object, or just minimal interval for legacy code
     */
    compress_history(options: {
        interval_secs?: number;
        delete_unchanged?: boolean;
    } | number): Promise<void>;
    /**
     * Drop history table
     * @returns {Promise<void>}
     */
    private drop_history_table;
    /**
     * Rename table
     * @param new_name
     * @returns {Promise<void>}
     */
    rename(new_name: string): Promise<void>;
    /**
     * Update Table description in _sc_table
     * Also creates / drops history table for table
     * @param new_table_rec
     * @returns {Promise<void>}
     */
    update(new_table_rec: Partial<Table>, opts?: {
        skipRls?: boolean;
    }): Promise<string | void>;
    static state_refresh(noSignal?: boolean): Promise<void>;
    /**
     * Get table history data
     * @param id
     * @returns {Promise<*>}
     */
    get_history(id?: PrimaryKeyValue): Promise<Row[]>;
    /**
     * Enable constraints
     * @returns {Promise<void>}
     */
    enable_fkey_constraints(): Promise<void>;
    /**
     * Table Create from CSV
     * @param name
     * @param filePath
     * @returns {Promise<{error: string}|{error: string}|{error: string}|{error: string}|{error: string}|{success: string}|{error: (string|string|*)}>}
     */
    static create_from_csv(name: string, filePath: string): Promise<ResultMessage>;
    /**
     * Create a table from rows read by a file importer, inferring field types
     * from the first rows, then import all the rows into it.
     * @param name table name
     * @param rows rows keyed by column name
     * @param options.fields field definitions overriding the inferred ones
     * @param options.columns column order; defaults to the keys of the rows
     */
    static create_from_rows(name: string, rows: Row[], options?: {
        fields?: FieldLike[];
        columns?: string[];
    }): Promise<ResultMessage>;
    /**
     * Create a new table's fields by inferring their types from sample rows.
     * Values may be strings (as read from CSV) or typed values from an importer.
     * Deletes the table and returns an error if a column cannot be created.
     * @param table newly created table
     * @param rows sample rows
     * @param opts.overrides field definitions that replace the inferred ones, matched by name
     * @param opts.columns column order; defaults to the keys of the rows
     * @param opts.objects_as_json infer JSON for object values (not for CSV,
     *   where csvtojson nests dotted headers into objects)
     */
    private static create_fields_from_sample;
    /**
     *
     * @param state
     */
    read_state_strict(state: Row): Row | string;
    dump_to_json(filePath: string): Promise<void>;
    dump_history_to_json(filePath: string): Promise<void>;
    /**
     * The table contents as a stream of JSON. Used by backups, which put the
     * contents straight into the zip file: neither the caller nor the backup
     * ever holds a whole table in memory.
     */
    dump_to_json_stream(): Readable;
    /**
     * The table history as a stream of JSON
     */
    dump_history_to_json_stream(): Readable;
    /** The table contents as a JSON array, in memory */
    dump_to_json_buffer(): Promise<Buffer>;
    /**
     * Import CSV file to existing table
     * @param filePath
     * @param recalc_stored
     * @param skip_first_data_row
     * @returns {Promise<{error: string}|{success: string}>}
     */
    import_csv_file(filePath: string, options?: {
        recalc_stored?: boolean;
        skip_first_data_row?: boolean;
        no_table_write?: boolean;
        no_transaction?: boolean;
        extra_row_values?: Row;
        overwrite_csv_fields?: boolean;
        method?: "Auto" | "copy" | "row-by-row";
        delimiter?: string;
    }): Promise<ResultMessage>;
    /**
     * Import rows read by a file importer into this table. Columns are matched
     * to fields as in CSV import (by name or label, `field.key` for JSON
     * fields). Values may be strings or typed values. With `no_table_write`,
     * nothing is written and the processed rows are returned for a preview.
     * @param rows rows keyed by column name
     * @param options.columns column names; defaults to the keys of the rows
     */
    import_rows(rows: Row[], options?: {
        recalc_stored?: boolean;
        no_table_write?: boolean;
        no_transaction?: boolean;
        extra_row_values?: Row;
        overwrite_csv_fields?: boolean;
        columns?: string[];
    }): Promise<ResultMessage>;
    /**
     * Prepare a row from a file importer for import_one_row, so it looks like a
     * row read by csvtojson: keep only matched columns, nest `field.key`
     * columns into JSON fields, use "" for missing values and convert typed
     * values for String fields to strings.
     */
    private normalise_import_row;
    /**
     * Match import column headers to this table's fields, by name, label or
     * label converted to a name. Headers `field.key` map to keys of JSON fields.
     * @param headers column headers in the imported file
     */
    private map_import_headers;
    /**
     * Import one row: rename columns, fill extra values, convert JSON subfields,
     * look up foreign keys by summary field, validate, then insert or update
     * (or collect it when `no_table_write`). Rejected rows are counted in
     * `ctx.stats`; throws on errors that abort the import.
     */
    private import_one_row;
    /**
     * Commit an import transaction, then reset the id sequence and recalculate
     * stored fields, and report how many rows were imported or rejected.
     */
    private finish_import;
    private prepare_row_for_writing;
    private parse_json_fields;
    import_json_history_file(filePath: string): Promise<void>;
    /**
     * Import JSON table description
     * @param filePath
     * @param skip_first_data_row
     * @returns {Promise<{error: string}|{success: string}>}
     */
    import_json_file(filePath: string, skip_first_data_row?: boolean): Promise<ResultMessage>;
    /**
     * get join-field-options joined from a field in this table
     * @param allow_double
     * @param allow_triple
     * @returns
     */
    get_join_field_options(allow_double?: boolean, allow_triple?: boolean): Promise<JoinFieldOption[]>;
    /**
     * get relation-options joined from a field of another table
     * @returns
     */
    get_relation_options(): Promise<RelationOption[]>;
    /**
     * get relation-data joined from a field of another table
     * @returns
     */
    get_relation_data(unique?: boolean): Promise<RelationData[]>;
    /**
     * Get parent relations for table
     * @param allow_double
     * @param allow_triple
     * @returns {Promise<{parent_relations: object[], parent_field_list: object[]}>}
     */
    get_parent_relations(allow_double?: boolean, allow_triple?: boolean): Promise<ParentRelations>;
    field_options(nrecurse?: number, fieldWhere?: (f: Field) => boolean, prefix?: string): Promise<string[]>;
    /**
     * Get child relations for table
     * @returns {Promise<{child_relations: object[], child_field_list: object[]}>}
     */
    get_child_relations(allow_join_aggregations?: boolean): Promise<ChildRelations>;
    /**
     * Returns aggregations for this table, possibly on a subset by where-expression
     */
    aggregationQuery(aggregations: {
        [nm: string]: {
            field?: string;
            valueFormula?: string;
            aggregate: string;
        };
    }, options?: {
        where?: Where;
        groupBy?: string[] | string;
    } & ForUserRequest): Promise<Row>;
    ownership_formula_where(user: AbstractUser): Where;
    /**
     *
     * @param opts
     * @returns {Promise<{values, sql: string}>}
     */
    getJoinedQuery(opts?: JoinOptions & ForUserRequest & {
        ignoreExternal?: boolean;
    }): Promise<Partial<JoinOptions> & {
        sql?: string;
        values?: Value[];
        notAuthorized?: boolean;
    }>;
    /**
     * @param {object} [opts = {}]
     * @returns {Promise<object[]>}
     */
    getJoinedRow(opts?: (JoinOptions & ForUserRequest) | any): Promise<Row | null>;
    /**
     * Get rows along with joined and aggregated fields. The argument to `getJoinedRows` is an object
     * with several different possible fields, all of which are optional
     *
     * * `where`: A Where expression indicating the criterion to match
     * * `joinFields`: An object with the joinfields to retrieve
     * * `aggregations`: An object with the aggregations to retrieve
     * * `orderBy`: A string with the name of the field to order by
     * * `orderDesc`: If true, descending order
     * * `limit`: A number with the maximum number of rows to retrieve
     * * `offset`: The number of rows to skip in the result before returning rows
     *
     * @example
     * ```
     * const patients = Table.findOne({ name: "patients" });
     * const patients_rows = await patients.getJoinedRows({
     *      where: { age: { gt: 65 } },
     *      orderBy: "id",
     *      aggregations: {
     *        avg_temp: {
     *          table: "readings",
     *          ref: "patient_id",
     *          field: "temperature",
     *          aggregate: "avg",
     *       },
     *      },
     *      joinFields: {
     *        pages: { ref: "favbook", target: "pages" },
     *        author: { ref: "favbook", target: "author" },
     *      },
     * });
     * ```
     *
     * @param {object} [opts = {}]
     * @returns {Promise<object[]>}
     */
    getJoinedRows(opts?: JoinOptions & ForUserRequest & {
        ignoreExternal?: boolean;
    }): Promise<Array<Row>>;
    /**
     *
     */
    slug_options(): Promise<Array<{
        label: string;
        steps: Array<SlugStepType>;
    }>>;
    /**
     *
     */
    static allSlugOptions(): Promise<{
        [nm: string]: Array<{
            label: string;
            steps: Array<SlugStepType>;
        }>;
    }>;
    /**
     *
     */
    getTags(): Promise<Array<AbstractTag>>;
    /**
     *
     */
    getForeignTables(): Promise<Array<AbstractTable>>;
    getFormulaExamples(typename: string): string[];
    repairCompositePrimary(): Promise<void>;
    move_include_fts_to_search_context(): Promise<void>;
}
declare namespace Table {
    type ParentRelations = {
        parent_relations: {
            key_field: Field;
            table?: Table;
            ontable?: Table;
        }[];
        parent_field_list: string[];
    };
    type ChildRelations = {
        child_relations: {
            key_field: Field;
            table: Table;
        }[];
        child_field_list: string[];
    };
    type RelationData = {
        relationTable: Table;
        relationField: Field;
    };
}
type ParentRelations = Table.ParentRelations;
type ChildRelations = Table.ChildRelations;
type RelationData = Table.RelationData;
export default Table;
//# sourceMappingURL=table.d.ts.map