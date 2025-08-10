from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    CompanySettingsViewSet,
    OfficeLocationViewSet,
    BankAccountViewSet,
    TaxSettingViewSet,
    NotificationTemplateViewSet,
    NotificationSettingsViewSet,
    SecuritySettingsViewSet,
    IntegrationSettingsViewSet,
    APICredentialViewSet,
    AuditLogViewSet,
    InvoiceSettingViewSet,
    PaymentSettingViewSet
)

router = DefaultRouter()
router.register(r'company-settings', CompanySettingsViewSet, basename='company-settings')
router.register(r'office-locations', OfficeLocationViewSet, basename='office-locations')
router.register(r'bank-accounts', BankAccountViewSet, basename='bank-accounts')
router.register(r'tax-settings', TaxSettingViewSet, basename='tax-settings')
router.register(r'notification-templates', NotificationTemplateViewSet, basename='notification-templates')
router.register(r'notification-settings', NotificationSettingsViewSet, basename='notification-settings')
router.register(r'security-settings', SecuritySettingsViewSet, basename='security-settings')
router.register(r'integration-settings', IntegrationSettingsViewSet, basename='integration-settings')
router.register(r'api-credentials', APICredentialViewSet, basename='api-credentials')
router.register(r'audit-logs', AuditLogViewSet, basename='audit-logs')
router.register(r'invoice-settings', InvoiceSettingViewSet, basename='invoice-settings')
router.register(r'payment-settings', PaymentSettingViewSet, basename='payment-settings')

urlpatterns = [
    path('', include(router.urls)),
] 