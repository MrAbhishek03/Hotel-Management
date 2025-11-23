from django.db import models
from django.contrib.auth.models import AbstractBaseUser,BaseUserManager,PermissionsMixin
from django.db.models import Q
from django.conf import settings


ROLE_CHOICE = [
    ('superuser', 'superuser'),
    ('admin', 'admin'),
    ('user', 'user'),
]


class UserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("User must have a valid email address")
        
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_active", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("role", "superuser")

        if extra_fields.get("is_staff") is not True:
            raise ValueError("Superuser must have is_staff=True")
        if extra_fields.get("is_active") is not True:
            raise ValueError("Superuser must have is_active=True")
        if extra_fields.get("is_superuser") is not True:
            raise ValueError("Superuser must have is_superuser=True")

        return self.create_user(email, password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin):
    email = models.EmailField(max_length=150, unique=True)
    name = models.CharField(max_length=100)
    adhar = models.CharField(max_length=12, unique=True)
    role = models.CharField(max_length=50, choices=ROLE_CHOICE, default='user')

    is_superuser = models.BooleanField(default=False)
    is_active = models.BooleanField(default=False)
    is_staff = models.BooleanField(default=False)

    USERNAME_FIELD = "email"
    #REQUIRED_FIELDS = []  # you can add ['name', 'adhar'] if you want them required

    objects = UserManager()

    def __str__(self):
        return self.email

    def has_perm(self, perm, obj=None):
        return self.is_superuser

    def has_module_perms(self, app_label):
        return self.is_superuser

 
 
class UserToken(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    access = models.TextField()
    refresh = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Token for {self.user.name}"


ROOM_TYPES = [
    ('single', 'single'),
    ('double', 'double'),
    ('suite', 'suite'),
]


class Room(models.Model):
    room_number = models.CharField(max_length=5, unique=True)
    room_type = models.CharField(max_length=20, choices=ROOM_TYPES)
    capacity = models.IntegerField(default=1)
    price_per_night = models.DecimalField(max_digits=8, decimal_places=2)
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return f"Room {self.room_number}"

    def is_available_between(self, check_in, check_out):
        conflicts = Booking.objects.filter(
            room=self,
            check_in__lt=check_out,
            check_out__gt=check_in,
            status__in=['pending', 'confirmed', 'checked_in']
        )
        return not conflicts.exists()





class Booking(models.Model):
    STATUS_CHOICES = [
    ('pending', 'pending'),
    ('confirmed', 'confirmed'),
    ('checked_in', 'checked_in'),
    ('checked_out', 'checked_out'),
    ('cancelled', 'cancelled'),
    ]
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="booking"
    )
    room = models.ForeignKey(Room, on_delete=models.CASCADE)
    check_in = models.DateField()
    check_out = models.DateField()
    number_of_guests = models.IntegerField(default=2)
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default="pending")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Booking by {self.user.email} for Room {self.room.room_number}"







class Payment(models.Model):
    PAYMENT_METHOD = [
        ("upi", "UPI"),
        ("card", "Card"),
        ("net_banking", "Net Banking"),
        ("cash", "Cash"),
        ]
    PAYMENT_STATUS = [
    ("pending", "Pending"),
    ("success", "Success"),
    ("failed", "Failed"),
    ("refunded", "Refunded"),
    ]
    booking = models.OneToOneField(
        Booking,
        on_delete=models.CASCADE,
        related_name="payment"
    )
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    method = models.CharField(max_length=20, choices=PAYMENT_METHOD)
    status = models.CharField(max_length=20, choices=PAYMENT_STATUS, default="pending")
    transaction_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Payment {self.id} for Booking {self.booking.id}"


# Utility function for checking availability
def is_room_available(room_id, check_in, check_out):
    conflicts = Booking.objects.filter(
        room_id=room_id,
        status__in=['pending', 'confirmed', 'checked_in'],
    ).filter(
        Q(check_in__lt=check_out) & Q(check_out__gt=check_in)
    )
    return not conflicts.exists()




