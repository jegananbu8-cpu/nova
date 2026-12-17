export const APP_NAME = 'NOVA BANK';
export const APP_SHORT = 'ZANA';

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer_not_to_say', label: 'Prefer not to say' },
];

export const MARITAL_STATUS_OPTIONS = [
  { value: 'single', label: 'Single' },
  { value: 'married', label: 'Married' },
  { value: 'divorced', label: 'Divorced' },
  { value: 'widowed', label: 'Widowed' },
];

export const NATIONALITY_OPTIONS = [
  { value: 'indian', label: 'Indian' },
  { value: 'other', label: 'Other' },
];

export const OCCUPATION_OPTIONS = [
  { value: 'salaried', label: 'Salaried Employee' },
  { value: 'self_employed', label: 'Self-Employed' },
  { value: 'business', label: 'Business Owner' },
  { value: 'student', label: 'Student' },
  { value: 'retired', label: 'Retired' },
  { value: 'unemployed', label: 'Unemployed' },
  { value: 'other', label: 'Other' },
];

export const INDIAN_STATES = [
  { value: 'andhra_pradesh', label: 'Andhra Pradesh' },
  { value: 'arunachal_pradesh', label: 'Arunachal Pradesh' },
  { value: 'assam', label: 'Assam' },
  { value: 'bihar', label: 'Bihar' },
  { value: 'chhattisgarh', label: 'Chhattisgarh' },
  { value: 'goa', label: 'Goa' },
  { value: 'gujarat', label: 'Gujarat' },
  { value: 'haryana', label: 'Haryana' },
  { value: 'himachal_pradesh', label: 'Himachal Pradesh' },
  { value: 'jharkhand', label: 'Jharkhand' },
  { value: 'karnataka', label: 'Karnataka' },
  { value: 'kerala', label: 'Kerala' },
  { value: 'madhya_pradesh', label: 'Madhya Pradesh' },
  { value: 'maharashtra', label: 'Maharashtra' },
  { value: 'manipur', label: 'Manipur' },
  { value: 'meghalaya', label: 'Meghalaya' },
  { value: 'mizoram', label: 'Mizoram' },
  { value: 'nagaland', label: 'Nagaland' },
  { value: 'odisha', label: 'Odisha' },
  { value: 'punjab', label: 'Punjab' },
  { value: 'rajasthan', label: 'Rajasthan' },
  { value: 'sikkim', label: 'Sikkim' },
  { value: 'tamil_nadu', label: 'Tamil Nadu' },
  { value: 'telangana', label: 'Telangana' },
  { value: 'tripura', label: 'Tripura' },
  { value: 'uttar_pradesh', label: 'Uttar Pradesh' },
  { value: 'uttarakhand', label: 'Uttarakhand' },
  { value: 'west_bengal', label: 'West Bengal' },
  { value: 'delhi', label: 'Delhi (NCT)' },
  { value: 'jammu_kashmir', label: 'Jammu & Kashmir' },
  { value: 'ladakh', label: 'Ladakh' },
  { value: 'puducherry', label: 'Puducherry' },
  { value: 'andaman_nicobar', label: 'Andaman & Nicobar' },
  { value: 'chandigarh', label: 'Chandigarh' },
  { value: 'dadra_nagar_haveli', label: 'Dadra & Nagar Haveli' },
  { value: 'daman_diu', label: 'Daman & Diu' },
  { value: 'lakshadweep', label: 'Lakshadweep' },
];

export const ACCOUNT_TYPE_OPTIONS = [
  { value: 'savings', label: 'Savings Account' },
  { value: 'current', label: 'Current Account' },
  { value: 'salary', label: 'Salary Account' },
];

export const ACCOUNT_HOLDER_TYPE_OPTIONS = [
  { value: 'individual', label: 'Individual Account' },
  { value: 'joint', label: 'Joint Account' },
];

export const CURRENCY_OPTIONS = [
  { value: 'INR', label: 'Indian Rupee (₹)' },
  { value: 'USD', label: 'US Dollar ($)' },
  { value: 'EUR', label: 'Euro (€)' },
  { value: 'GBP', label: 'British Pound (£)' },
];

export const BRANCH_OPTIONS = [
  { value: 'mumbai_fort', label: 'Mumbai - Fort Branch' },
  { value: 'delhi_connaught', label: 'Delhi - Connaught Place' },
  { value: 'bangalore_mg_road', label: 'Bangalore - MG Road' },
  { value: 'chennai_t_nagar', label: 'Chennai - T. Nagar' },
  { value: 'kolkata_park_street', label: 'Kolkata - Park Street' },
  { value: 'hyderabad_banjara', label: 'Hyderabad - Banjara Hills' },
  { value: 'pune_camp', label: 'Pune - Camp' },
  { value: 'ahmedabad_cg_road', label: 'Ahmedabad - C.G. Road' },
];

export const IDENTITY_PROOF_OPTIONS = [
  { value: 'pan', label: 'PAN Card' },
  { value: 'passport', label: 'Passport' },
  { value: 'voter_id', label: 'Voter ID Card' },
  { value: 'driving_license', label: 'Driving License' },
];

export const ADDRESS_PROOF_OPTIONS = [
  { value: 'aadhaar', label: 'Aadhaar Card (Masked)' },
  { value: 'passport', label: 'Passport' },
  { value: 'voter_id', label: 'Voter ID Card' },
  { value: 'driving_license', label: 'Driving License' },
  { value: 'utility_bill', label: 'Utility Bill' },
  { value: 'rent_agreement', label: 'Rent Agreement' },
];

export const RELATIONSHIP_OPTIONS = [
  { value: 'spouse', label: 'Spouse' },
  { value: 'father', label: 'Father' },
  { value: 'mother', label: 'Mother' },
  { value: 'son', label: 'Son' },
  { value: 'daughter', label: 'Daughter' },
  { value: 'brother', label: 'Brother' },
  { value: 'sister', label: 'Sister' },
  { value: 'guardian', label: 'Guardian' },
  { value: 'other', label: 'Other' },
];

export const ADDITIONAL_SERVICES_OPTIONS = [
  { value: 'debit_card', label: 'Debit Card', icon: 'CreditCard' },
  { value: 'internet_banking', label: 'Internet Banking', icon: 'Monitor' },
  { value: 'mobile_banking', label: 'Mobile Banking', icon: 'Smartphone' },
  { value: 'sms_alerts', label: 'SMS Alerts', icon: 'MessageCircle' },
  { value: 'cheque_book', label: 'Cheque Book', icon: 'FileText' },
  { value: 'upi_services', label: 'UPI Services', icon: 'Send' },
];

export const APPLICATION_STATUS_OPTIONS = [
  { value: 'Pending', label: 'Pending', color: 'badge-pending' },
  { value: 'Under Review', label: 'Under Review', color: 'badge-under-review' },
  { value: 'Approved', label: 'Approved', color: 'badge-approved' },
  { value: 'Rejected', label: 'Rejected', color: 'badge-rejected' },
];

export const FORM_STEPS = [
  { step: 1, title: 'Personal Information', desc: 'Your basic details' },
  { step: 2, title: 'Contact Information', desc: 'Address and contact details' },
  { step: 3, title: 'Identity Information', desc: 'ID and address proof' },
  { step: 4, title: 'Account Information', desc: 'Account type and preferences' },
  { step: 5, title: 'Nominee Information', desc: 'Nominee details' },
  { step: 6, title: 'Additional Services', desc: 'Banking services' },
  { step: 7, title: 'Review and Submit', desc: 'Review and submit application' },
];

export const MAX_INITIAL_DEPOSIT = 1000000;
export const MIN_INITIAL_DEPOSIT = 1000;
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB