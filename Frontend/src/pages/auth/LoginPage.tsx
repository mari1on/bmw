import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Shield, User } from 'lucide-react';
import { useAuth } from '@/src/app/providers/AuthProvider';
import { Button } from '@/src/components/atoms/Button';
import { Input } from '@/src/components/atoms/Input';
import { FormField } from '@/src/components/molecules/FormField';
import { loginSchema, type LoginFormValues } from '@/src/schemas/authSchema';
import { isPreviewModeEnabled } from '@/src/services/api/gatewayConfig';
import { UserRole } from '@/src/types/auth';
import { extractApiErrorMessage } from '@/src/utils/apiError';

interface LocationState {
  from?: string;
}

export function LoginPage() {
  const { loginWithGateway, enterPreviewSession, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState | null;
  const previewAvailable = isPreviewModeEnabled();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const navigateAfterAuth = (role: UserRole) => {
    if (state?.from && state.from !== '/login') {
      navigate(state.from, { replace: true });
      return;
    }
    navigate(role === UserRole.ADMIN ? '/admin' : '/vehicles', { replace: true });
  };

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);
    try {
      const authenticatedUser = await loginWithGateway(values);
      toast.success(`Signed in as ${authenticatedUser.firstName} ${authenticatedUser.lastName}`);
      navigateAfterAuth(authenticatedUser.role);
    } catch (error) {
      const message = extractApiErrorMessage(error);
      setAuthError(
        previewAvailable
          ? `API Gateway unreachable (${message}). Use a Development Preview Session below to explore the interface.`
          : message
      );
    }
  };

  const handlePreviewRole = (role: UserRole) => {
    enterPreviewSession(role);
    toast.success(
      role === UserRole.ADMIN
        ? 'Entered Back Office Admin preview session'
        : 'Entered Customer Showroom preview session'
    );
    navigateAfterAuth(role);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Sign in to BMW Mobility
        </h1>
        <p className="text-sm text-muted-foreground">
          Sign in to manage customer reservations, your virtual garage, or fleet administration.
        </p>
      </div>

      {authError ? (
        <div
          role="alert"
          className="rounded-md border border-red-500/35 bg-red-500/15 px-4 py-3 text-xs text-red-300"
        >
          {authError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField id="login-email" label="Work or Client Email" required error={errors.email?.message}>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            {...register('email')}
          />
        </FormField>

        <FormField id="login-password" label="Password" required error={errors.password?.message}>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            {...register('password')}
          />
        </FormField>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          state={state}
          className="font-medium text-[#6EA8FE] transition-colors hover:underline"
        >
          Create a customer account
        </Link>
      </p>

      {previewAvailable ? (
        <div className="space-y-3 border-t border-border pt-6">
          <div className="space-y-1">
            <h2 className="text-xs font-semibold tracking-wide text-foreground">
              Development Preview Sessions
            </h2>
            <p className="text-xs text-muted-foreground">
              No live gateway detected. Choose a preview role to inspect protected customer or
              admin workflows without storing credentials in frontend code.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handlePreviewRole(UserRole.CUSTOMER)}
              className="justify-start"
            >
              <User className="h-4 w-4 text-[#6EA8FE]" aria-hidden="true" />
              <span>Customer Preview</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => handlePreviewRole(UserRole.ADMIN)}
              className="justify-start"
            >
              <Shield className="h-4 w-4 text-foreground" aria-hidden="true" />
              <span>Admin Back Office</span>
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
