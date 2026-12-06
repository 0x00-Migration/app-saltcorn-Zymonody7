import { GenObj } from "@saltcorn/types/common_types";
declare const fileviews: {
    "Download link": {
        configFields: {
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: {
                    name: string;
                    label: string;
                }[];
            };
        }[];
        description: string;
        run: (filePath: string, file_name: string, cfg?: GenObj) => string;
    };
    Link: {
        configFields: {
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: {
                    name: string;
                    label: string;
                }[];
            };
        }[];
        description: string;
        run: (filePath: string, file_name: string, cfg?: GenObj) => string;
    };
    "Link (new tab)": {
        description: string;
        configFields: {
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: {
                    name: string;
                    label: string;
                }[];
            };
        }[];
        run: (filePath: string, file_name: string, cfg?: GenObj) => string;
    };
    "Show Image": {
        description: string;
        configFields: {
            name: string;
            label: string;
            type: string;
            sublabel: string;
        }[];
        run: (filePath: string, file_name: string, cfg?: GenObj) => string;
    };
    upload: {
        description: string;
        isEdit: boolean;
        multipartFormData: boolean;
        valueIsFilename: boolean;
        configFields: () => Promise<({
            name: string;
            label: string;
            type: string;
            attributes: {
                options: string[];
            };
            required?: undefined;
            default?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            attributes: {
                options: {
                    name: string;
                    label: string;
                }[];
            };
            required: boolean;
            default: string;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            showIf: {
                button_style: string[];
            };
            attributes?: undefined;
            required?: undefined;
            default?: undefined;
        })[]>;
        run: (nm: string, file_name: string, attrs: GenObj, cls: string, reqd: boolean, field: GenObj) => string;
    };
    select: {
        isEdit: boolean;
        setsFileId: boolean;
        description: string;
        fill_options: (field: GenObj) => Promise<void>;
        configFields: () => Promise<({
            name: string;
            label: string;
            type: string;
            attributes: {
                options: string[];
            };
            sublabel?: undefined;
            default?: undefined;
            showIf?: undefined;
            subfolder?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            default: boolean;
            attributes?: undefined;
            showIf?: undefined;
            subfolder?: undefined;
        } | {
            name: string;
            type: string;
            label: string;
            sublabel: string;
            showIf: {
                use_picker: boolean;
            };
            default: boolean;
            attributes?: undefined;
            subfolder?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            subfolder: string;
            attributes?: undefined;
            sublabel?: undefined;
            default?: undefined;
            showIf?: undefined;
        })[]>;
        run: (nm: string, file_id: string, attrs: GenObj, cls: string, reqd: boolean, field: GenObj) => string;
    };
    Capture: {
        isEdit: boolean;
        multipartFormData: boolean;
        valueIsFilename: boolean;
        description: string;
        configFields: () => Promise<({
            name: string;
            label: string;
            type: string;
            attributes: {
                options: string[];
            };
            required?: undefined;
            default?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
            };
            default?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            attributes: {
                options: {
                    name: string;
                    label: string;
                }[];
            };
            default: string;
            required?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            showIf: {
                button_style: string[];
            };
            attributes?: undefined;
            required?: undefined;
            default?: undefined;
        })[]>;
        run: (nm: string, file_name: string, attrs: GenObj, cls: string, reqd: boolean, field: GenObj) => string;
    };
    Thumbnail: {
        configFields: () => ({
            name: string;
            type: string;
            required: boolean;
            label: string;
        } | {
            name: string;
            type: string;
            label: string;
            required?: undefined;
        })[];
        description: string;
        run: (filePath: string, file_name: string, cfg?: GenObj) => string;
    };
    Audio: {
        description: string;
        run: (filePath: string, file_name: string, cfg?: GenObj) => string;
    };
    Video: {
        description: string;
        configFields: {
            name: string;
            type: string;
            label: string;
        }[];
        run: (filePath: string, file_name: string, cfg?: GenObj) => string;
    };
    TextEditor: {
        isEdit: boolean;
        multipartFormData: boolean;
        editContent: boolean;
        description: string;
        configFields: () => Promise<{
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
            };
        }[]>;
        run: (nm: string, file_name: string, attrs: GenObj, cls: string, reqd: boolean, field: GenObj, row?: GenObj) => string;
    };
};
export default fileviews;
//# sourceMappingURL=fileviews.d.ts.map