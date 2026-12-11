import type { components } from "./generated/api";

/**
 * Friendly names for the API schemas this app uses. The shapes are GENERATED from the API's OpenAPI document
 * (`npm run generate`); never hand-edit them — change the C# DTO and regenerate.
 *
 * This list also decides what is generated: `scripts/generate-contracts.mjs` keeps only the schemas named here
 * (and those they reference). To use another API type, add its alias here, then run `npm run generate`.
 */
type Schemas = components["schemas"];

// Auth
export type LoginRequest = Schemas["LoginRequest"];
export type RegisterRequest = Schemas["RegisterRequest"];
export type RegisterResponse = Schemas["RegisterResponse"];
/** Corporate or Individual: only how the sign-up name fields are labelled depends on it. */
export type CustomerType = Schemas["CustomerType"];
export type AuthSessionResponse = Schemas["AuthSessionResponse"];
export type HandoffResponse = Schemas["HandoffResponse"];
export type HandoffExchangeRequest = Schemas["HandoffExchangeRequest"];
/** The signed-in customer: its contact person, sign-in email and company (ADR-074). */
export type CurrentAccount = Schemas["CurrentAccountResponse"];
export type ChangePasswordRequest = Schemas["ChangePasswordRequest"];
export type UpdateProfileRequest = Schemas["UpdateProfileRequest"];

// Reference data
export type Country = Schemas["CountryResponse"];
export type Industry = Schemas["IndustryResponse"];
/** The published Book a Demo content (its left-hand side), its blocks and the media they use. */
export type BookDemoPage = Schemas["BookDemoPageResponse"];
/** A published FAQ of the landing page (ADR-126); the Arabic text is null where there is none. */
export type Faq = Schemas["FaqResponse"];
/** The packages offered on the public site (FM-005): active Trial and Standard ones, with their markets. */
export type SitePackages = Schemas["SitePackages"];
export type SitePackage = Schemas["SitePackage"];
export type SitePackageMarket = Schemas["SitePackageMarket"];
export type SitePackagePrice = Schemas["SitePackagePrice"];
export type BillingFrequency = Schemas["BillingFrequency"];
export type CustomerAgreements = Schemas["CustomerAgreements"];
export type CustomerAgreement = Schemas["CustomerAgreement"];
export type OnboardingPackageOptions = Schemas["OnboardingPackageOptions"];
export type EnterpriseRequestView = Schemas["EnterpriseRequestView"];
export type EnterpriseRequestStage = Schemas["EnterpriseRequestStage"];
export type EnterpriseQuoteRequest = Schemas["EnterpriseQuoteRequest"];
export type CheckoutQuote = Schemas["CheckoutQuote"];
export type CheckoutTax = Schemas["CheckoutTax"];
export type PackageOrderView = Schemas["PackageOrderView"];
export type PlacePackageOrderRequest = Schemas["PlacePackageOrderRequest"];
export type CustomerPackage = Schemas["CustomerPackage"];
export type SubscriptionView = Schemas["SubscriptionView"];

// Billing (FM-005): the customer's invoices and payments
export type InvoiceListItem = Schemas["InvoiceListItem"];
export type InvoiceDetails = Schemas["InvoiceDetails"];
export type PaymentView = Schemas["PaymentView"];
export type OrderListItem = Schemas["OrderListItem"];
export type OrderPaymentState = Schemas["OrderPaymentState"];
export type OrderStatus = Schemas["OrderStatus"];
export type BillingSummary = Schemas["BillingSummary"];
export type BillingCurrencyTotals = Schemas["BillingCurrencyTotals"];
export type InvoiceStatus = Schemas["InvoiceStatus"];
export type PaymentMethod = Schemas["PaymentMethod"];
export type PaymentKind = Schemas["PaymentKind"];
export type BookDemoBlock = Schemas["BookDemoBlock"];
export type BookDemoBlockItem = Schemas["BookDemoBlockItem"];
export type BookDemoIcon = Schemas["BookDemoIcon"];
export type SiteMedia = Schemas["SiteMediaResponse"];

// Book a Demo requests from the public site (BRD FM-003)
export type CreateBookADemoRequest = Schemas["CreateBookADemoRequest"];
export type BookADemoReceipt = Schemas["BookADemoReceipt"];
export type BookADemoReferralSource = Schemas["BookADemoReferralSource"];

// Customer-scoped
export type CurrentCustomerDetails = Schemas["CurrentCustomerDetailsResponse"];
export type PublicCustomer = Schemas["PublicCustomerResponse"];
export type UpdateCurrentCustomerRequest = Schemas["UpdateCurrentCustomerRequest"];

// Onboarding (ADR-067)
export type OnboardingStep = Schemas["OnboardingStep"];
export type OnboardingStepState = Schemas["OnboardingStepState"];
export type LegalEntityType = Schemas["LegalEntityType"];
export type Onboarding = Schemas["OnboardingResponse"];

// Review history and resubmission (ADR-082)
export type OnboardingDecision = Schemas["OnboardingDecision"];
export type OnboardingRejection = Schemas["OnboardingRejection"];
export type OnboardingSubmission = Schemas["OnboardingSubmissionResponse"];
export type OnboardingSubmissionChange = Schemas["OnboardingSubmissionChange"];

export type OrganisationProfile = Schemas["OrganisationProfileResponse"];

// Portal appearance (ADR-111): the signed-in customer's own look
export type Appearance = Schemas["AppearanceResponse"];
export type AppearanceFontSize = Schemas["AppearanceFontSize"];
export type SaveAppearanceRequest = Schemas["SaveAppearanceRequest"];
export type OrganisationDocument = Schemas["OrganisationDocument"];

export type SaveOnboardingIndustriesRequest = Schemas["SaveOnboardingIndustriesRequest"];
export type SaveOnboardingCompanyRequest = Schemas["SaveOnboardingCompanyRequest"];
// The authorized representative (the contact person) and their documents
export type RepresentativeDetails = Schemas["RepresentativeDetails"];
export type RepresentativeRelationship = Schemas["RepresentativeRelationship"];
export type UaeResidencyStatus = Schemas["UaeResidencyStatus"];
export type OnboardingRepresentative = Schemas["OnboardingRepresentative"];
export type RequiredDocument = Schemas["RequiredDocument"];
export type DocumentSubject = Schemas["DocumentSubject"];
export type DocumentSide = Schemas["DocumentSide"];
export type SaveOnboardingDeclarationsRequest = Schemas["SaveOnboardingDeclarationsRequest"];
export type VerifyEmailRequest = Schemas["VerifyEmailRequest"];
export type ResendVerificationCodeResponse = Schemas["ResendVerificationCodeResponse"];
export type OnboardingSignInResponse = Schemas["OnboardingSignInResponse"];

// A customer's own clients and their KYC/KYB (ADR-079), captured with the forms Bobton publishes (ADR-078)
export type ClientType = Schemas["ClientType"];
export type ClientStatus = Schemas["ClientStatus"];
export type ClientStep = Schemas["ClientStep"];
export type ClientDocumentReview = Schemas["ClientDocumentReview"];
export type ClientSummary = Schemas["ClientSummary"];
export type ClientIndustry = Schemas["ClientIndustry"];
export type ClientCounts = Schemas["ClientCounts"];
export type ClientDetails = Schemas["ClientDetails"];
export type ClientBeneficialOwner = Schemas["ClientBeneficialOwnerResponse"];
export type ClientDocument = Schemas["ClientDocumentResponse"];
export type ClientProgress = Schemas["ClientProgress"];
export type ClientGap = Schemas["ClientGap"];
export type ClientForms = Schemas["ClientForms"];
// A record's audit timeline (ADR-096); a client's carries the reasons from its own history (D3).
export type AuditEvent = Schemas["AuditEventResponse"];
export type AuditActorType = Schemas["AuditActorType"];
export type AuditOutcome = Schemas["AuditOutcome"];
export type CreateClientRequest = Schemas["CreateClientRequest"];
export type SaveClientDetailsRequest = Schemas["SaveClientDetailsRequest"];
export type SaveBeneficialOwnerRequest = Schemas["SaveBeneficialOwnerRequest"];
export type ClientStatusReasonRequest = Schemas["ClientStatusReasonRequest"];
export type ReviewClientDocumentRequest = Schemas["ReviewClientDocumentRequest"];
// AML screening (ADR-082) and Quick AML Screening (ADR-085)
export type ClientAmlStatus = Schemas["ClientAmlStatus"];
export type ClientAmlSummary = Schemas["ClientAmlSummary"];
export type QuickScreeningSetup = Schemas["QuickScreeningSetup"];
export type ScreeningConfiguration = Schemas["ScreeningConfiguration"];
export type ClientDuplicate = Schemas["ClientDuplicate"];
export type QuickAmlScreeningStatus = Schemas["QuickAmlScreeningStatus"];
export type QuickScreeningSummary = Schemas["QuickScreeningSummary"];
export type QuickScreeningCounts = Schemas["QuickScreeningCounts"];
export type QuickScreeningDetails = Schemas["QuickScreeningDetails"];
export type QuickScreeningConversionSetup = Schemas["QuickScreeningConversionSetup"];
export type QuickScreeningReference = Schemas["QuickScreeningReference"];
export type PossibleDuplicates = Schemas["PossibleDuplicates"];
export type QuickScreeningDuplicate = Schemas["QuickScreeningDuplicate"];
export type ClientScreeningOverview = Schemas["ClientScreeningOverview"];
export type ScreenedParty = Schemas["ScreenedPartyResponse"];
export type ScreenedPartyState = Schemas["ScreenedPartyState"];
export type ScreenedPartyType = Schemas["ScreenedPartyType"];
export type ClientScreening = Schemas["ClientScreeningResponse"];
export type ClientScreeningDetails = Schemas["ClientScreeningDetails"];
export type ScreeningProviderResponse = Schemas["ScreeningProviderResponse"];
export type ScreeningProviderRequest = Schemas["ScreeningProviderRequest"];
export type ScreeningMatch = Schemas["ScreeningMatchResponse"];
export type ScreeningCategory = Schemas["ScreeningCategory"];
export type ScreeningCategoryResult = Schemas["ScreeningCategoryResult"];
// DUMMY-AML-RESPONSE (temporary, Development only): remove with the dummy AML response feature.
/**
 * Development only: the dummy PreScreening.io response a screening run asks for (RunClientScreeningRequest.dev).
 * Hand-written until the API contracts are regenerated; the API refuses it outside Development.
 */
export type DevScreeningOptions = {
  categories: Extract<ScreeningCategory, "Sanctions" | "Pep" | "AdverseMedia" | "Watchlist">[];
  clear: boolean;
};
export type ScreeningOutcome = Schemas["ScreeningOutcome"];
export type ScreeningStatus = Schemas["ScreeningStatus"];
export type ScreeningLifecycle = Schemas["ScreeningLifecycle"];
export type ScreeningKind = Schemas["ScreeningKind"];
export type ScreeningSupersession = Schemas["ScreeningSupersession"];
export type ScreeningReviewDecision = Schemas["ScreeningReviewDecision"];
/** The customer's decision on one potential match (ADR-103 D5). */
export type ScreeningMatchDisposition = NonNullable<Schemas["ScreeningMatchDisposition"]>;
/** The kind of PEP a confirmed PEP match is (BR-RE-123). */
export type PepType = NonNullable<Schemas["PepType"]>;
export type ScreeningMatchReviewInput = Schemas["ScreeningMatchReviewInput"];
export type ScreeningCoverageItem = Schemas["ScreeningCoverageItem"];
export type ReviewClientScreeningRequest = Schemas["ReviewClientScreeningRequest"];

export type KycForm = Schemas["KycFormDetails"];
export type KycFormSection = Schemas["KycFormSectionDetails"];
export type KycFormField = Schemas["KycFormFieldDetails"];
export type KycFieldType = Schemas["KycFieldType"];
export type KycDocumentRequirement = Schemas["KycDocumentRequirementDetails"];

// Transactions (ADR-095): industry → type → client → the form Bobton configured.
export type TransactionIndustryOption = Schemas["TransactionIndustryOption"];
export type TransactionTypeOption = Schemas["TransactionTypeOption"];
export type TransactionForm = Schemas["TransactionForm"];
export type TransactionTypeField = Schemas["TransactionTypeFieldDetails"];
export type TransactionFieldOption = Schemas["TransactionFieldOptionDetails"];
export type TransactionStatus = Schemas["TransactionStatus"];
export type TransactionSummary = Schemas["TransactionSummary"];
export type TransactionCounts = Schemas["TransactionCounts"];
export type TransactionDetails = Schemas["TransactionDetails"];
export type TransactionFieldView = Schemas["TransactionFieldView"];
export type CreateTransactionRequest = Schemas["CreateTransactionRequest"];
export type PreviewTransactionRiskRequest = Schemas["PreviewTransactionRiskRequest"];
/** What the Risk step chose by the rating: an alert or EDD (Medium), EDD (High). */
export type TransactionComplianceAction = NonNullable<Schemas["TransactionComplianceAction"]>;
export type TransactionCaseRef = Schemas["TransactionCaseRef"];

// Forgot password (customers)
export type PasswordResetCodeResponse = Schemas["PasswordResetCodeResponse"];
export type VerifyPasswordResetCodeRequest = Schemas["VerifyPasswordResetCodeRequest"];
export type PasswordResetTokenResponse = Schemas["PasswordResetTokenResponse"];
export type ResetPasswordRequest = Schemas["ResetPasswordRequest"];

// Risk assessments (ADR-103)
export type RiskRating = NonNullable<Schemas["RiskRating"]>;
export type RiskBand = Schemas["RiskBand"];
export type ClientRiskOverview = Schemas["ClientRiskOverview"];
export type ChangeRiskRatingRequest = Schemas["ChangeRiskRatingRequest"];
export type ClientRiskSummary = Schemas["ClientRiskSummary"];
export type ClientRiskAttention = NonNullable<Schemas["ClientRiskAttention"]>;
export type RiskAssessmentDetails = Schemas["RiskAssessmentDetails"];
export type RiskAssessmentSummary = Schemas["RiskAssessmentSummary"];
export type RiskEvaluation = Schemas["RiskEvaluation"];
export type RiskFactorResult = Schemas["RiskFactorResult"];
export type RiskReviewerScore = Schemas["RiskReviewerScore"];
export type RiskValue = Schemas["RiskValue"];
export type ApproveClientRequest = Schemas["ApproveClientRequest"];
export type TransactionRisk = Schemas["TransactionRisk"];
export type TransactionRiskPreview = Schemas["TransactionRiskPreview"];
// A customer's own employees and the roles it gives them (ADR-103)
/** The customer's own account (every permission) or one of its employees. */
export type CustomerAccountKind = Schemas["CustomerAccountKind"];
export type EmployeeStatus = Schemas["EmployeeStatus"];
export type Employee = Schemas["CustomerEmployeeResponse"];
export type EmployeeRoleReference = Schemas["CustomerEmployeeRoleReference"];
export type CreateEmployeeRequest = Schemas["CreateCustomerEmployeeRequest"];
export type UpdateEmployeeRequest = Schemas["UpdateCustomerEmployeeRequest"];
export type EmployeeCredentials = Schemas["CustomerEmployeeCredentialsResponse"];
export type EmployeePasswordStatus = Schemas["CustomerEmployeePasswordStatusResponse"];
export type EmployeePasswordOrigin = Schemas["EmployeePasswordOrigin"];
export type SetEmployeePasswordRequest = Schemas["SetCustomerEmployeePasswordRequest"];
export type EmployeeRoleSummary = Schemas["CustomerEmployeeRoleSummary"];
export type EmployeeRoleDetails = Schemas["CustomerEmployeeRoleDetails"];
export type SaveEmployeeRoleRequest = Schemas["SaveCustomerEmployeeRoleRequest"];
/** Every permission a role can grant, by parent module and module: the layout of the role editor. */
export type PermissionCatalog = Schemas["PermissionCatalogResponse"];
export type PermissionKind = Schemas["PermissionKind"];

/** Alert Management (phase 1): alerts raised from clients' screening matches, routed to a queue. */
export type AlertSummary = Schemas["AlertSummary"];
export type AlertCounts = Schemas["AlertCounts"];
export type AlertQueue = NonNullable<Schemas["AlertQueue"]>;
export type AlertStatus = NonNullable<Schemas["AlertStatus"]>;
export type AlertDetails = Schemas["AlertDetails"];
/** A transaction monitoring alert's transaction, with its stored risk assessment (its findings). */
export type AlertTransaction = Schemas["AlertTransaction"];
export type AlertClientRisk = Schemas["AlertClientRisk"];
export type AlertFactorConclusion = Schemas["AlertFactorConclusion"];
export type AlertFactorAnswer = NonNullable<Schemas["AlertFactorAnswer"]>;
export type AlertTransactionRef = Schemas["AlertTransactionRef"];
export type AlertInvestigator = Schemas["AlertInvestigator"];
export type NextCheckerPreview = Schemas["NextCheckerPreview"];
export type AlertMatch = Schemas["AlertMatch"];
export type AlertItem = Schemas["AlertItemResponse"];
export type AlertHistoryEntry = Schemas["AlertHistoryEntry"];
export type AlertParty = Schemas["AlertParty"];
export type AlertRound = Schemas["AlertRound"];
export type AlertReport = Schemas["AlertReport"];
export type AlertReportRef = Schemas["AlertReportRef"];
export type AlertReferral = Schemas["AlertReferral"];
export type AlertReferralType = Schemas["AlertReferralType"];
export type AlertReferralTask = Schemas["AlertReferralTask"];
export type AlertReferralReason = Schemas["AlertReferralReason"];
export type AlertClientEddCase = Schemas["AlertClientEddCase"];
export type AlertClosedEddCase = Schemas["AlertClosedEddCase"];
export type AlertRequestChecklistItem = Schemas["AlertRequestChecklistItem"];
export type AlertContactMethod = NonNullable<Schemas["AlertContactMethod"]>;
export type AlertRequestCollector = NonNullable<Schemas["AlertRequestCollector"]>;
export type ClientContactConsent = Schemas["ClientContactConsentResponse"];
export type AlertReview = Schemas["AlertReview"];
export type AlertDraft = Schemas["AlertDraft"];
export type AlertRescreen = Schemas["AlertRescreen"];
export type AlertRescreenForm = Schemas["AlertRescreenForm"];
export type RescanEddClientRequest = Schemas["RescanEddClientRequest"];
export type ReuseEddFindingVerdictRequest = Schemas["ReuseEddFindingVerdictRequest"];
export type EddPreviousVerdict = Schemas["EddPreviousVerdict"];
export type EddPreviousFactorAnswer = Schemas["EddPreviousFactorAnswer"];
export type EddFindingRescreen = Schemas["EddFindingRescreen"];
export type AlertRescreenField = Schemas["AlertRescreenField"];
export type AlertRescreenReason = NonNullable<Schemas["AlertRescreenReason"]>;
export type AlertScreeningResult = Schemas["AlertScreeningResult"];
export type AlertFindingConclusion = NonNullable<Schemas["AlertFindingConclusion"]>;
export type AlertRecommendation = NonNullable<Schemas["AlertRecommendation"]>;
export type ClientAlertState = Schemas["ClientAlertState"];
export type AlertDecisionAction = NonNullable<Schemas["AlertDecisionAction"]>;
export type AlertView = NonNullable<Schemas["AlertView"]>;

/** Enhanced Due Diligence (FM-009, ADR-128–131): EDD cases opened from alerts and High risk ratings. */
export type EddCaseSummary = Schemas["EddCaseSummary"];
/** What a permanent delete takes with it (ADR-148). */
export type DeletionImpact = Schemas["DeletionImpact"];
export type BulkDeletionImpact = Schemas["BulkDeletionImpact"];
export type BulkDeletionResult = Schemas["BulkDeletionResult"];
export type EddCaseDetails = Schemas["EddCaseDetails"];
export type EddPreviousCase = Schemas["EddPreviousCase"];
export type EddCaseRef = Schemas["EddCaseRef"];
export type EddReferral = Schemas["EddReferral"];
export type EddReferralProgress = Schemas["EddReferralProgress"];

// Support tickets and their chat (ADR-145)
export type SupportTicketSummary = Schemas["SupportTicketSummary"];
export type SupportTicketDetails = Schemas["SupportTicketDetails"];
export type SupportMessage = Schemas["SupportMessageResponse"];
export type SupportAttachment = Schemas["SupportAttachmentResponse"];
export type SupportStatus = Schemas["SupportStatus"];
export type SupportSide = Schemas["SupportSide"];
export type SupportSocketTicket = Schemas["SupportSocketTicket"];
export type SupportCategoryOption = Schemas["SupportCategoryOption"];
export type EddCaseTrigger = Schemas["EddCaseTriggerResponse"];
export type EddTriggerTransactionRef = Schemas["EddTriggerTransactionRef"];
export type EddCounts = Schemas["EddCounts"];
export type EddInvestigator = Schemas["EddInvestigator"];
export type EddCaseStatus = NonNullable<Schemas["EddCaseStatus"]>;
export type EddQueue = NonNullable<Schemas["EddQueue"]>;
export type EddTrigger = NonNullable<Schemas["EddTrigger"]>;
export type EddView = NonNullable<Schemas["EddView"]>;
export type EddChecklistItem = Schemas["EddChecklistItemResponse"];
export type EddChecklistOutcome = NonNullable<Schemas["EddChecklistOutcome"]>;
export type EddFindingVerdict = NonNullable<Schemas["EddFindingVerdict"]>;
export type EddFactorAnswer = NonNullable<Schemas["EddFactorAnswer"]>;
export type EddRound = Schemas["EddRound"];
export type EddRoundFactor = Schemas["EddRoundFactor"];
export type EddRoundKind = NonNullable<Schemas["EddRoundKind"]>;
export type EddRiskResult = NonNullable<Schemas["EddRiskResult"]>;
export type EddRecommendation = NonNullable<Schemas["EddRecommendation"]>;
export type EddCaseItem = Schemas["EddCaseItemResponse"];
export type EddReview = Schemas["EddReview"];
export type EddDraft = Schemas["EddDraft"];

// STR/SAR reports (ADR-161)
export type StrReportSummary = Schemas["StrReportSummary"];
export type StrReportDetails = Schemas["StrReportDetails"];
export type StrAutofill = Schemas["StrAutofill"];
export type StrAwaitingCase = Schemas["StrAwaitingCase"];
export type StrReportData = Schemas["StrReportData"];
export type SaveStrReportRequest = Schemas["SaveStrReportRequest"];
export type StrReportStatus = NonNullable<Schemas["StrReportStatus"]>;
export type StrReportType = NonNullable<Schemas["StrReportType"]>;
export type StrSubject = Schemas["StrSubject"];
export type StrPerson = Schemas["StrPerson"];
export type StrEntity = Schemas["StrEntity"];
export type StrOwner = Schemas["StrOwner"];
export type StrParty = Schemas["StrParty"];
export type StrPartyKind = NonNullable<Schemas["StrPartyKind"]>;
export type StrAccount = Schemas["StrAccount"];
export type StrTransaction = Schemas["StrTransaction"];
export type StrActivity = Schemas["StrActivity"];
export type StrGoods = Schemas["StrGoods"];
export type StrDocumentRef = Schemas["StrDocumentRef"];
export type StrDocumentOption = Schemas["StrDocumentOption"];
export type StrSectionCheck = Schemas["StrSectionCheck"];
export type StrRedFlagOption = Schemas["StrRedFlagOption"];
export type StrDetail = Schemas["StrDetail"];
export type ReturnStrReportRequest = Schemas["ReturnStrReportRequest"];
