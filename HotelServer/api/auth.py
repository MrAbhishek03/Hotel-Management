from django.dispatch import receiver
from django.db.models.signals import post_save
from rest_framework_simplejwt.tokens import RefreshToken
from django.conf import settings

from .models import UserToken, User  # make sure to use relative import if inside same app


@receiver(post_save, sender=User)
def create_jwt_token(sender, instance=None, created=False, **kwargs):
    """
    Automatically create JWT access and refresh tokens when a new user is created.
    """
    if created:
        refresh = RefreshToken.for_user(instance)
        UserToken.objects.create(
            user=instance,
            access=str(refresh.access_token),
            refresh=str(refresh)
        )
