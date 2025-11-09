from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('services/', views.services, name='services'),
    path('fleet/', views.fleet, name='fleet'),
    path('contact/', views.contact, name='contact'),
    path('leadership/', views.leadership, name='leadership'),
    path('careers/', views.careers, name='careers'),
]
