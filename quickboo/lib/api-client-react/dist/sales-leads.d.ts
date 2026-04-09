export interface SalesLead {
    id: number;
    firstName: string;
    lastName: string;
    email?: string | null;
    mobile?: string | null;
    createdAt: string;
    updatedAt: string;
}
export interface CreateSalesLeadBody {
    firstName: string;
    lastName: string;
    email?: string | null;
    mobile?: string | null;
}
export declare const getListSalesLeadsQueryKey: () => readonly ["/api/sales-leads"];
export declare function useListSalesLeads(): import("@tanstack/react-query").UseQueryResult<SalesLead[], Error>;
export declare function useCreateSalesLead(): import("@tanstack/react-query").UseMutationResult<SalesLead, Error, CreateSalesLeadBody, unknown>;
export declare function useUpdateSalesLead(): import("@tanstack/react-query").UseMutationResult<SalesLead, Error, {
    id: number;
    data: Partial<CreateSalesLeadBody>;
}, unknown>;
export declare function useDeleteSalesLead(): import("@tanstack/react-query").UseMutationResult<void, Error, number, unknown>;
//# sourceMappingURL=sales-leads.d.ts.map