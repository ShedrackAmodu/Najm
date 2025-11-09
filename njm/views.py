from django.shortcuts import render

def home(request):
    """Homepage view"""
    return render(request, 'index.html')

def about(request):
    """About Us page view"""
    return render(request, 'about.html')

def services(request):
    """Services page view"""
    return render(request, 'services.html')

def fleet(request):
    """Fleet information page view"""
    return render(request, 'fleet.html')

def contact(request):
    """Contact page view"""
    return render(request, 'contact.html')

def leadership(request):
    """Leadership page view"""
    return render(request, 'leadership.html')

def careers(request):
    """Careers page view"""
    return render(request, 'careers.html')
