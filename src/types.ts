export interface Tender {
  id: string;
  ministry: string;
  division: string;
  organization: string;
  procuringEntity: string;
  procuringDistrict: string;
  procurementNature: string;
  procurementType: string;
  eventType: string;
  invitationRefNo: string;
  appId: string;
  procurementMethod: string;
  budgetType: string;
  sourceOfFunds: string;
  projectCode: string;
  projectName: string;
  packageNo: string;
  packageDescription: string;
  category: string;
  publicationDate: string;
  documentLastSellingDate: string;
  eligibility: string;
  briefDescription: string;
  officialInviter: string;
  officialDesignation: string;
  officialAddress: string;
  documentPrice: number;
  securityAmount: number;
  estimatedCost: string;
  tenderLink: string;
}

export interface FilterState {
  searchQuery: string;
  nature: string;
  method: string;
  district: string;
  organization: string;
  procuringEntity: string;
  tab: 'active' | 'archived' | 'all';
}
