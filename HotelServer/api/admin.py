from django.contrib import admin
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, UserToken, Room, Booking, Payment


# --------------------------
# Custom User Admin
# --------------------------
class UserAdmin(BaseUserAdmin):
    list_display = ("email", "name", "adhar", "role", "is_active", "is_staff", "is_superuser")
    list_filter = ("role", "is_active", "is_staff", "is_superuser")
    search_fields = ("email", "name", "adhar")
    ordering = ("email",)

    fieldsets = (
        ("Login Info", {"fields": ("email", "password")}),
        ("Personal Info", {"fields": ("name", "adhar", "role")}),
        ("Permissions", {"fields": ("is_active", "is_staff", "is_superuser", "groups", "user_permissions")}),
    )

    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": ("email", "name", "adhar", "role", "password1", "password2", "is_active", "is_staff", "is_superuser"),
            },
        ),
    )


# --------------------------
# UserToken Admin
# --------------------------
class UserTokenAdmin(admin.ModelAdmin):
    list_display = ("user", "created_at")
    search_fields = ("user__email", "user__name")
    list_filter = ("created_at",)


# --------------------------
# Room Admin
# --------------------------
class RoomAdmin(admin.ModelAdmin):
    list_display = ("room_number", "room_type", "capacity", "price_per_night", "is_available")
    list_filter = ("room_type", "is_available")
    search_fields = ("room_number",)


# --------------------------
# Booking Admin
# --------------------------
class BookingAdmin(admin.ModelAdmin):
    list_display = ("user", "room", "check_in", "check_out", "number_of_guests", "status", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("user__email", "room__room_number")
    date_hierarchy = "check_in"


# --------------------------
# Payment Admin
# --------------------------
class PaymentAdmin(admin.ModelAdmin):
    list_display = ("booking", "amount", "method", "status", "transaction_date")
    list_filter = ("method", "status")
    search_fields = ("booking__user__email", "booking__room__room_number")
    date_hierarchy = "transaction_date"


# --------------------------
# Register all models
# --------------------------
admin.site.register(User, UserAdmin)
admin.site.register(UserToken, UserTokenAdmin)
admin.site.register(Room, RoomAdmin)
admin.site.register(Booking, BookingAdmin)
admin.site.register(Payment, PaymentAdmin)


