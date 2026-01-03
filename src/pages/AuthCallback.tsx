import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { apiService } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  useEffect(() => {
    const accessToken = searchParams.get('accessToken');
    const refreshToken = searchParams.get('refreshToken');
    const subscriptionType = searchParams.get('subscriptionType');
    const error = searchParams.get('error');
    const message = searchParams.get('message');

    if (error || message) {
      // Handle error case
      console.error('Auth error:', error || message);
      setTimeout(() => {
        navigate('/auth?error=' + encodeURIComponent(message || error || 'authentication_failed'));
      }, 2000);
      return;
    }

    if (accessToken && refreshToken) {
      // Store tokens
      apiService.setTokens(accessToken, refreshToken);
      
      // Refresh user data
      refreshUser().then(() => {
        // Redirect based on subscription type or default to dashboard
        if (subscriptionType === 'FREE') {
          navigate('/plans');
        } else {
          navigate('/plans');
        }
      });
    } else {
      // Missing tokens - redirect to login
      navigate('/auth?error=missing_tokens');
    }
  }, [searchParams, navigate, refreshUser]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
            <p className="text-muted-foreground">Completing authentication...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthCallback;

